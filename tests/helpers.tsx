import { fireEvent, screen, within } from "@testing-library/react";
import type { Customer } from "../src/customers/types";
import type { Order, OrderStatus } from "../src/orders/types";

const STATUS_CYCLE: OrderStatus[] = ["pending", "shipped", "delivered", "shipped", "cancelled"];
const BUYERS = ["Northfield Dental", "Harbour Books", "Kestrel Cycles", "Lindqvist & Sons"];
const COMPANIES = [
  "Acme Ltd",
  "Birch & Co",
  "Cobalt GmbH",
  "Delta Freight",
  "Elm Street Bakery",
  "Fenwick Optics",
  "Granite Works",
  "Hollis Print",
  "Ironbridge Tools",
  "Juniper Textiles",
  "Kilbride Foods",
  "Lakeside Marine",
  "Marlow Studio",
  "Nettle & Rye",
  "Orchard Supply",
];

/** `count` orders in listing order: ORD-0001 upwards, one a day, statuses in turn. */
export function makeOrders(count: number): Order[] {
  return Array.from({ length: count }, (_, i) => {
    const k = i + 1;
    const day = new Date(Date.UTC(2026, 0, 1 + k));
    return {
      number: `ORD-${String(k).padStart(4, "0")}`,
      customer: BUYERS[i % BUYERS.length] as string,
      status: STATUS_CYCLE[i % STATUS_CYCLE.length] as OrderStatus,
      placedOn: day.toISOString().slice(0, 10),
      totalCents: 1250 * k,
    };
  });
}

/** `count` customers: C-001 upwards. */
export function makeCustomers(count: number): Customer[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `C-${String(i + 1).padStart(3, "0")}`,
    name: COMPANIES[i % COMPANIES.length] as string,
  }));
}

function firstCells(table: HTMLElement): string[] {
  return within(table)
    .getAllByRole("row")
    .slice(1)
    .map((row) => row.querySelector("td")?.textContent ?? "");
}

/** The order numbers on the screen, top to bottom. */
export function shownOrders(): string[] {
  return firstCells(screen.getByRole("table", { name: "Orders" }));
}

/** The customer ids on the screen, top to bottom. */
export function shownCustomers(): string[] {
  return firstCells(screen.getByRole("table", { name: "Customers" }));
}

export function pickStatus(value: string): void {
  fireEvent.change(screen.getByLabelText("Filter by status"), { target: { value } });
}

export function clickNext(): void {
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
}

export function clickPrevious(): void {
  fireEvent.click(screen.getByRole("button", { name: "Previous" }));
}

export function pagerText(): string {
  return screen.getByText(/^Page \d+ of \d+$/).textContent ?? "";
}
