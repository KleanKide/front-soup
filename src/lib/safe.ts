export type ImageSource =
  | { kind: 'local'; src: string }
  | { kind: 'remote'; url: string };

export function imageSource(value: string | undefined): ImageSource | undefined {
  if (!value) return undefined;
  const v = value.trim();

  const url = safeUrl(v);
  if (url) return url.startsWith('mailto:') ? undefined : { kind: 'remote', url };

  const hasScheme = /^[a-z][a-z0-9+.-]*:/i.test(v);
  const climbs = v.split(/[\\/]/).includes('..');
  if (hasScheme || v.startsWith('//') || climbs) return undefined;
  return { kind: 'local', src: './' + v.replace(/^\.?[\\/]+/, '') };
}

export function safeUrl(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const v = value.trim();
  try {
    const u = new URL(v);
    return ['http:', 'https:', 'mailto:'].includes(u.protocol) ? v : undefined;
  } catch {
    return undefined;
  }
}
