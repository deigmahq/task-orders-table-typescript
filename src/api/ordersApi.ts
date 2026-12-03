import { ORDERS_API_TOKEN, ORDERS_API_URL } from "../config/app";

export interface OrdersRequest {
  method: "GET";
  url: string;
  headers: Record<string, string>;
}

/**
 * The request that loads the orders placed on or after `since` (YYYY-MM-DD).
 *
 * Only describes it; the shell that hosts the screens sends it.
 */
export function ordersRequest(since?: string): OrdersRequest {
  const query = since ? `?since=${encodeURIComponent(since)}` : "";
  return {
    method: "GET",
    url: `${ORDERS_API_URL}/orders${query}`,
    headers: {
      Authorization: `Bearer ${ORDERS_API_TOKEN}`,
      Accept: "application/json",
    },
  };
}
