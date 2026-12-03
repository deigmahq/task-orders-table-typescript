import { CUSTOMERS_PAGE_SIZE } from "../config/app";
import { usePaging } from "../hooks/usePaging";
import { Pager } from "../ui/Pager";
import type { Customer } from "./types";

export interface CustomersListProps {
  customers: readonly Customer[];
  pageSize?: number;
  /** Called when the reader archives a customer; the host removes it from `customers`. */
  onArchive?(id: string): void;
}

export function CustomersList({
  customers,
  pageSize = CUSTOMERS_PAGE_SIZE,
  onArchive,
}: CustomersListProps) {
  const paging = usePaging(customers, pageSize);

  return (
    <section>
      <p>
        {customers.length} {customers.length === 1 ? "customer" : "customers"}
      </p>
      <table aria-label="Customers">
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>
              <span hidden>Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {paging.rows.map((customer) => (
            <tr key={customer.id}>
              <td>{customer.id}</td>
              <td>{customer.name}</td>
              <td>
                {onArchive && (
                  <button
                    type="button"
                    aria-label={`Archive ${customer.id}`}
                    onClick={() => onArchive(customer.id)}
                  >
                    Archive
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Pager
        page={paging.page}
        pageCount={paging.pageCount}
        onPrevious={paging.previous}
        onNext={paging.next}
      />
    </section>
  );
}
