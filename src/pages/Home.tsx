import { useState } from "react";
import type { Transaction } from "../types/Transaction";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";

const Home = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const handleAddTransaction = (transaction: Transaction) => {
    setTransactions((prev) => [transaction, ...prev]);
  };

  return (
    <div className="p-4">
      <h1>🪙 FinMate</h1>
      <TransactionForm onAdd={handleAddTransaction} />
      <TransactionList transactions={transactions} />
    </div>
  );
}

export default Home