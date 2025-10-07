import { buildStyles, CircularProgressbar } from "react-circular-progressbar";
import type { Budget } from "../types/Budget";
import type { Transaction } from "../types/Transaction";
import getBudgetUsageStatus from "../utils/getBudgetUsageStatus";
import { Badge } from "primereact/badge";

interface Props {
  budgets: Budget[];
  transactions: Transaction[];
  monthFilter?: Date | null;
}

const statusColors = {
  "On Track": "#22c55e",
  "Near Limit": "#facc15",
  Exceeded: "#ef4444",
};

const BudgetUsageRings = ({ budgets, transactions, monthFilter }: Props) => {
  const usageStats = getBudgetUsageStatus(budgets, transactions, monthFilter || undefined);

  return (
    <>
      <div className="flex flex-wrap gap-4 justify-content-start mt-4">
        {usageStats?.map((usage) => (
          <div
            key={`${usage.category}_${usage.month}`}
            className="flex flex-column align-items-center w-20rem shadow-2 p-3 border-round bg-white"
          >
            <div className="w-8rem h-8rem">
              <CircularProgressbar
                value={Math.min(usage.percentUsed, 150)}
                text={`${usage.percentUsed}%`}
                styles={buildStyles({
                  textSize: "16px",
                  pathColor: statusColors[usage.status],
                  textColor: "#111",
                  trailColor: "#e5e7eb",
                })}
              />
            </div>

            <div className="mt-3 text-center">
              <h4 className="m-0">{usage.category}</h4>
              <p className="m-0 text-sm text-gray-500">{usage.month}</p>
              <p className="m-0">
                ₹{usage.totalSpent} / ₹{usage.totalBudget}
              </p>
              <Badge
                value={usage.status}
                severity={
                  usage.status === "On Track"
                    ? "success"
                    : usage.status === "Near Limit"
                    ? "warning"
                    : "danger"
                }
                className="mt-2"
              />
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default BudgetUsageRings;
