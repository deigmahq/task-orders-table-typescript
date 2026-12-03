# Orders Table

The orders screen of the shop back office: a filterable, paged table of orders, and the customers
list beside it. Both page through the same hook, `usePaging`.

## Filtering the orders loses rows

Support ticket #5307. A shop with 60 orders opens the table at 10 per page and filters by status
Shipped. The count line says "24 orders" and the pager offers 3 pages, but the three pages hold four
orders each, twelve in all: ORD-0032 and the eleven shipped orders after it are on no page. Applied
while standing on page 4, the filter leaves the pager reading "Page 4 of 3". Other shops with more
than a page of orders see the same kind of gap.

Expected: once a filter is applied the table lists the matching orders only, starting from its first
page, and every matching order is on exactly one page.

## What to send back

About 30-45 minutes. Open a pull request on your copy of this repository, as you would at work, with
a short description of what you changed and anything you noticed along the way.

## Running it

Node 20.19 or newer (22 is what CI uses).

```
npm ci
npm test
npm run typecheck
```

The table is `src/orders/OrdersTable.tsx`; the customers list is `src/customers/CustomersList.tsx`.
