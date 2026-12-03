import { describe, expect, it } from "vitest";
import { ordersRequest } from "../src/api/ordersApi";
import { ORDERS_API_TOKEN, ORDERS_API_URL } from "../src/config/app";

describe("ordersRequest", () => {
  it("asks the orders service for the orders, signed with the service token", () => {
    expect(ordersRequest()).toEqual({
      method: "GET",
      url: `${ORDERS_API_URL}/orders`,
      headers: { Authorization: `Bearer ${ORDERS_API_TOKEN}`, Accept: "application/json" },
    });
  });

  it("can ask for the orders placed since a day", () => {
    expect(ordersRequest("2026-03-01").url).toBe(`${ORDERS_API_URL}/orders?since=2026-03-01`);
  });
});
