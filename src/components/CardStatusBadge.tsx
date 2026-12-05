import type { Card } from '../cards';

export function CardStatusBadge({ status }: { status: Card['status'] }) {
  return <p className="status" data-state={status}>{status}</p>;
}
