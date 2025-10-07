import { ProgressBar } from "primereact/progressbar";
import type { Budget } from "../types/Budget";
import type { Transaction } from "../types/Transaction";


interface Props {
  budget: Budget;
  transactions: Transaction[];
}

const BudgetProgress = ({ budget, transactions }:Props) => {
  const filteredTx = transactions.filter((tx) => {
    const txMonth = tx.date.slice(0, 7);
    const matchesMonth = txMonth === budget.month;
    const matchesCategory = budget.category ? tx.category === budget.category : true;
    const isExpense = tx.type === 'expense';
    return matchesMonth && matchesCategory && isExpense;
  });

  const totalSpent = filteredTx.reduce((sum, tx) => sum + tx.amount, 0);
  const percentUsed = Math.min((totalSpent / budget.totalAmount) * 100, 100);

  return (
    <div className="mb-3">
      <div className="flex justify-between">
        <strong>{budget.category ?? 'All Categories'}</strong>
        <span>
          ₹{totalSpent} / ₹{budget.totalAmount}
        </span>
      </div>
      <ProgressBar
        value={percentUsed}
        showValue={false}
        className={percentUsed >= 100 ? 'p-progressbar-danger' : ''}
      />
      {percentUsed >= 100 && (
        <small className="p-error">You’ve exceeded this budget!</small>
      )}
    </div>
  );
}

export default BudgetProgress