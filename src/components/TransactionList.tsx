import type { Transaction } from "../types/Transaction";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";

interface Props {
  transactions: Transaction[];
  onEdit: (tx: Transaction) => void;
  onDelete: (id: string) => void;
}

const TransactionList = ({ transactions, onEdit, onDelete }: Props) => {
  if (!transactions.length) return <p>No transactions yet.</p>;

  return (
    <DataTable value={transactions} responsiveLayout="scroll" stripedRows>
      <Column
        field="type"
        header="Type"
        body={(row) => (
          <span
            className={
              row.type === "income" ? "text-green-600" : "text-red-600"
            }
          >
            {row.type.charAt(0).toUpperCase() + row.type.slice(1)}
          </span>
        )}
      />
      <Column field="amount" header="Amount" body={(row) => `₹${row.amount}`} />
      <Column field="category" header="Category" />
      <Column field="note" header="Note" />
      <Column field="date" header="Date" />
      <Column
        header="Actions"
        body={(row) => (
          <>
            <Button
              icon="pi pi-pencil"
              className="p-button-text p-button-sm"
              onClick={() => onEdit(row)}
            />
            <Button
              icon="pi pi-trash"
              className="p-button-text p-button-danger p-button-sm ml-2"
              onClick={() => onDelete(row.id)}
            />
          </>
        )}
      />
    </DataTable>
  );
};

export default TransactionList;
