
export type Tone = 'live' | 'beta' | 'dev' | 'archived' | 'other';

type StatusInfo = { label: string; tone: Tone };

const KNOWN = new Map<string, StatusInfo>([
  ['released', { label: 'Ready to use', tone: 'live' }],
  ['beta', { label: 'Beta', tone: 'beta' }],
  ['in_development', { label: 'In development', tone: 'dev' }],
  ['archived', { label: 'Archived', tone: 'archived' }],
]);

export function statusInfo(status: string): StatusInfo {
  return KNOWN.get(status) ?? { label: status, tone: 'other' };
}

export const STATUS_GROUPS: { tone: Tone; title: string; hint: string }[] = [
  { tone: 'live', title: 'Ready to use', hint: 'You can use these today.' },
  { tone: 'beta', title: 'Beta', hint: 'You can try these, but they are still changing.' },
  { tone: 'dev', title: 'In development', hint: 'Not ready to use yet.' },
  { tone: 'archived', title: 'Archived', hint: 'No longer developed.' },
  { tone: 'other', title: 'Other', hint: '' },
];
