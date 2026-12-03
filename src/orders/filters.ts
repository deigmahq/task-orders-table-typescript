import type { Order, StatusFilter } from "./types";

export const STATUS_FILTERS: ReadonlyArray<{ value: StatusFilter; label: string }> = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "shipped", label: "Shipped" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
];

export function matchesStatus(order: Order, filter: StatusFilter): boolean {
  return filter === "all" || order.status === filter;
}
