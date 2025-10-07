import { useEffect, useState } from "react";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import type { Transaction } from "../types/Transaction";
import { saveTransactions, loadTransactions } from "../services/storageService";

const Transactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [showDialog, setShowDialog] = useState(false);
  const [editItem, setEditItem] = useState<Transaction | null>(null);

  useEffect(() => {
    setTransactions(loadTransactions());
  }, []);

  const persist = (data: Transaction[]) => {
    setTransactions(data);
    saveTransactions(data);
  };

  // const handleAddTransaction = (transaction: Transaction) => {
  //   setTransactions((prev) => [transaction, ...prev]);
  //   setShowDialog(false);
  // };

  const handleAddOrUpdate = (tx: Transaction) => {
    const updated = editItem
      ? transactions.map((t) => (t.id === tx.id ? tx : t))
      : [tx, ...transactions];
    persist(updated);
    setShowDialog(false);
    setEditItem(null);
  };

  const handleEdit = (tx: Transaction) => {
    setEditItem(tx);
    setShowDialog(true);
  };

  const handleDelete = (id: string) => {
    const filtered = transactions.filter((t) => t.id !== id);
    persist(filtered);
  };

  return (

      // <div className="flex justify-content-end align-items-center mb-4">


    // <div className="card">
    //   <div className="flex justify-content-end align-items-center mb-4">
    //     <Button
    //       label="Add Transaction"
    //       icon="pi pi-plus"
    //       onClick={() => setShowDialog(true)}
    //     />
    //   </div>
    //   <TransactionList transactions={transactions} />
    //   <Dialog
    //     header="Add Transaction"
    //     visible={showDialog}
    //     style={{ width: "50vw" }}
    //     onHide={() => {
    //       if (!showDialog) return;
    //       setShowDialog(false);
    //     }}
    //   >
    //     <TransactionForm onAdd={handleAddTransaction} />
    //   </Dialog>
    // </div>

     <div className="card">
      <div className="flex justify-content-end align-items-center mb-4">
        <Button
          label="Add Transaction"
          icon="pi pi-plus"
          className="p-button-success"
          onClick={() => {
            setEditItem(null);
            setShowDialog(true);
          }}
        />
      </div>

      <TransactionList
        transactions={transactions}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <Dialog
        header={editItem ? 'Edit Transaction' : 'Add Transaction'}
        visible={showDialog}
        style={{ width: '45vw' }}
        onHide={() => {
          setShowDialog(false);
          setEditItem(null);
        }}
        modal
      >
        <TransactionForm onAdd={handleAddOrUpdate} editItem={editItem} existingTransactions={transactions} />
      </Dialog>
    </div>
  );
};

export default Transactions;
