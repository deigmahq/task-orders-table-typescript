import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { OrdersTable } from "../src/orders/OrdersTable";
import { clickNext, makeOrders, pagerText, pickStatus, shownOrders } from "./helpers";

const numbers = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => `ORD-${String(from + i).padStart(4, "0")}`);

describe("OrdersTable", () => {
  it("lists the first page of orders", () => {
    render(<OrdersTable orders={makeOrders(60)} pageSize={10} />);
    expect(shownOrders()).toEqual(numbers(1, 10));
    expect(screen.getByText("60 orders")).toBeTruthy();
    expect(pagerText()).toBe("Page 1 of 6");
  });

  it("moves to the next page", () => {
    render(<OrdersTable orders={makeOrders(60)} pageSize={10} />);
    clickNext();
    expect(shownOrders()).toEqual(numbers(11, 20));
    expect(pagerText()).toBe("Page 2 of 6");
  });

  it("shows only shipped orders when filtering by Shipped", () => {
    render(<OrdersTable orders={makeOrders(60)} pageSize={10} />);
    pickStatus("shipped");
    const shown = shownOrders();
    const shipped = new Set(
      makeOrders(60)
        .filter((order) => order.status === "shipped")
        .map((order) => order.number),
    );
    expect(shown.length).toBeGreaterThan(0);
    expect(shown.every((number) => shipped.has(number))).toBe(true);
    expect(shown[0]).toBe("ORD-0002");
    expect(screen.getByText("24 orders")).toBeTruthy();
  });

  it("says so when no order matches", () => {
    render(<OrdersTable orders={makeOrders(3)} pageSize={10} />);
    pickStatus("cancelled");
    expect(shownOrders()).toEqual([]);
    expect(screen.getByText("0 orders")).toBeTruthy();
    expect(screen.getByText("No orders to show.")).toBeTruthy();
  });

  it("shows a short list on one page", () => {
    render(<OrdersTable orders={makeOrders(8)} pageSize={10} />);
    expect(shownOrders()).toEqual(numbers(1, 8));
    expect(pagerText()).toBe("Page 1 of 1");
  });
});
