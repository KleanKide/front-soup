import { statusInfo } from '../lib/status';

export default function StatusBadge({ status }: { status: string }) {
  const { label, tone } = statusInfo(status);
  return <span className={`badge badge-${tone}`}>{label}</span>;
}
