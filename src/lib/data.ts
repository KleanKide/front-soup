import { safeUrl } from "./safe";
import type {
  Company,
  Feature,
  Highlight,
  LinkItem,
  Project,
  Site,
} from "./types";


type Raw = Record<string, unknown>;

const isObj = (v: unknown): v is Raw =>
  typeof v === "object" && v !== null && !Array.isArray(v);

function str(v: unknown): string | undefined {
  if (typeof v === "number" && Number.isFinite(v)) return String(v);
  if (typeof v !== "string") return undefined;
  const t = v.trim();
  return t === "" ? undefined : t;
}

function paragraphs(v: unknown): string[] | undefined {
  const s = str(v);
  if (!s) return undefined;
  const parts = s
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  return parts.length ? parts : undefined;
}

function list(v: unknown): unknown[] {
  return Array.isArray(v) ? v : [];
}

function links(v: unknown): LinkItem[] {
  const out: LinkItem[] = [];
  for (const l of list(v)) {
    if (!isObj(l)) continue;
    const url = safeUrl(l.url);
    if (!url) continue;
    out.push({ kind: str(l.kind) ?? "link", label: str(l.label) ?? url, url });
  }
  return out;
}

function highlights(v: unknown): Highlight[] {
  const out: Highlight[] = [];
  for (const h of list(v)) {
    if (!isObj(h)) continue;
    const value = str(h.value);
    if (!value) continue;
    out.push({ value, label: str(h.label) });
  }
  return out;
}

function features(v: unknown): Feature[] {
  const out: Feature[] = [];
  for (const f of list(v)) {
    if (!isObj(f)) continue;
    const title = str(f.title);
    const text = str(f.text);
    if (!title && !text) continue;
    out.push({ title, text });
  }
  return out;
}

function tags(v: unknown): string[] {
  const seen = new Set<string>();
  for (const t of list(v)) {
    const s = str(t);
    if (s) seen.add(s);
  }
  return [...seen];
}


function normCompany(raw: unknown): Company {
  const c = isObj(raw) ? raw : {};
  const contact = isObj(c.contact) ? c.contact : {};
  return {
    name: str(c.name) ?? "",
    tagline: str(c.tagline),
    about: paragraphs(c.about),
    email: str(contact.email),
    links: links(c.links),
  };
}

function normProject(raw: Raw): Project | null {
  const id = str(raw.id);
  const name = str(raw.name);
  if (!id || !name) return null;
  return {
    id,
    name,
    status: str(raw.status) ?? "unknown",
    tagline: str(raw.tagline),
    summary: str(raw.summary),
    description: paragraphs(raw.description),
    audience: str(raw.audience),
    statusNote: str(raw.status_note),
    category: str(raw.category),
    tags: tags(raw.tags),
    license: str(raw.license),
    install: str(raw.install),
    links: links(raw.links),
    highlights: highlights(raw.highlights),
    features: features(raw.features),
    image: str(raw.image),
    parent: str(raw.parent),
    featured: raw.featured === true,
    updated: str(raw.updated),
  };
}


export async function loadSite(): Promise<Site> {
  const res = await fetch("./site.json", { cache: "no-store" });
  if (!res.ok) throw new Error(`site.json: ${res.status}`);
  const raw: unknown = await res.json();
  const root = isObj(raw) ? raw : {};

  const seen = new Set<string>();
  const projects: Project[] = [];
  for (const p of list(root.projects)) {
    if (!isObj(p)) continue;
    const proj = normProject(p);
    if (!proj || seen.has(proj.id)) continue;
    seen.add(proj.id);
    projects.push(proj);
  }

  for (const p of projects) {
    if (p.parent && (p.parent === p.id || !seen.has(p.parent)))
      p.parent = undefined;
  }

  return { company: normCompany(root.company), projects };
}
