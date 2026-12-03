import { useState } from "react";
import { ORDERS_PAGE_SIZE } from "../config/app";
import { usePaging } from "../hooks/usePaging";
import { pageCountFor } from "../lib/pageMath";
import { formatDate, formatTotal } from "../lib/rowsmith";
import { Pager } from "../ui/Pager";
import { STATUS_FILTERS, matchesStatus } from "./filters";
import type { Order, StatusFilter } from "./types";

export interface OrdersTableProps {
  /** In the order they are listed. */
  orders: readonly Order[];
  pageSize?: number;
}

export function OrdersTable({ orders, pageSize = ORDERS_PAGE_SIZE }: OrdersTableProps) {
  const [status, setStatus] = useState<StatusFilter>("all");
  const paging = usePaging(orders, pageSize);

  const matching = orders.filter((order) => matchesStatus(order, status));
  const rows = paging.rows.filter((order) => matchesStatus(order, status));
  const pageCount = pageCountFor(matching.length, pageSize);

  return (
    <section>
      <label>
        Filter by status{" "}
        <select value={status} onChange={(event) => setStatus(event.target.value as StatusFilter)}>
          {STATUS_FILTERS.map((filter) => (
            <option key={filter.value} value={filter.value}>
              {filter.label}
            </option>
          ))}
        </select>
      </label>
      <p>
        {matching.length} {matching.length === 1 ? "order" : "orders"}
      </p>
      <table aria-label="Orders">
        <thead>
          <tr>
            <th>Order</th>
            <th>Customer</th>
            <th>Status</th>
            <th>Placed</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((order) => (
            <tr key={order.number}>
              <td>{order.number}</td>
              <td>{order.customer}</td>
              <td>{order.status}</td>
              <td>{formatDate(order.placedOn)}</td>
              <td>{formatTotal(order.totalCents)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && <p>No orders to show.</p>}
      <Pager
        page={paging.page}
        pageCount={pageCount}
        onPrevious={paging.previous}
        onNext={paging.next}
      />
    </section>
  );
}
