export type OrderStatus = "pending" | "shipped" | "delivered" | "cancelled";

export type StatusFilter = OrderStatus | "all";

export interface Order {
  number: string;
  customer: string;
  status: OrderStatus;
  /** YYYY-MM-DD */
  placedOn: string;
  totalCents: number;
}
