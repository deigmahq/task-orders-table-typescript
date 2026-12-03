import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { usePaging } from "../src/hooks/usePaging";

const items = Array.from({ length: 25 }, (_, i) => i + 1);

describe("usePaging", () => {
  it("starts on the first page", () => {
    const { result } = renderHook(() => usePaging(items, 10));
    expect(result.current.page).toBe(1);
    expect(result.current.pageCount).toBe(3);
    expect(result.current.rows).toEqual(items.slice(0, 10));
  });

  it("has one page when the list is empty", () => {
    const { result } = renderHook(() => usePaging([], 10));
    expect(result.current.page).toBe(1);
    expect(result.current.pageCount).toBe(1);
    expect(result.current.rows).toEqual([]);
  });

  it("goes to a page and never past either end", () => {
    const { result } = renderHook(() => usePaging(items, 10));
    act(() => result.current.goTo(3));
    expect(result.current.rows).toEqual([21, 22, 23, 24, 25]);
    act(() => result.current.goTo(9));
    expect(result.current.page).toBe(3);
    act(() => result.current.goTo(0));
    expect(result.current.page).toBe(1);
  });
});
