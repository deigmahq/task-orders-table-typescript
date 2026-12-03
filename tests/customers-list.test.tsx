import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { CustomersList } from "../src/customers/CustomersList";
import { clickNext, makeCustomers, pagerText, shownCustomers } from "./helpers";

const ids = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => `C-${String(from + i).padStart(3, "0")}`);

function Screen({ count }: { count: number }) {
  const [customers, setCustomers] = useState(() => makeCustomers(count));
  return (
    <CustomersList
      customers={customers}
      pageSize={5}
      onArchive={(id) => setCustomers((current) => current.filter((c) => c.id !== id))}
    />
  );
}

function archive(id: string) {
  fireEvent.click(screen.getByRole("button", { name: `Archive ${id}` }));
}

describe("CustomersList", () => {
  it("lists the first page of customers", () => {
    render(<Screen count={12} />);
    expect(shownCustomers()).toEqual(ids(1, 5));
    expect(screen.getByText("12 customers")).toBeTruthy();
    expect(pagerText()).toBe("Page 1 of 3");
  });

  it("moves to the next page", () => {
    render(<Screen count={12} />);
    clickNext();
    expect(shownCustomers()).toEqual(ids(6, 10));
    expect(pagerText()).toBe("Page 2 of 3");
  });

  it("stays on the same page when a customer is archived", () => {
    render(<Screen count={12} />);
    clickNext();
    archive("C-007");
    expect(pagerText()).toBe("Page 2 of 3");
    expect(shownCustomers()).toEqual(["C-006", "C-008", "C-009", "C-010", "C-011"]);
  });

  it("moves to the last page when the list gets too short for the current one", () => {
    render(<Screen count={11} />);
    clickNext();
    clickNext();
    expect(shownCustomers()).toEqual(["C-011"]);
    archive("C-011");
    expect(pagerText()).toBe("Page 2 of 2");
    expect(shownCustomers()).toEqual(ids(6, 10));
  });
});
