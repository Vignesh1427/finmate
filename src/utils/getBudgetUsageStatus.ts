import type { Budget } from "../types/Budget";
import type { Transaction } from "../types/Transaction";

export interface BudgetUsage {
  category: string | null;
  month: string;
  totalBudget: number;
  totalSpent: number;
  remaining: number;
  status: "On Track" | "Near Limit" | "Exceeded";
  percentUsed: number;
}

function getBudgetUsageStatus(
  budgets: Budget[],
  transactions: Transaction[],
  monthFilter?: Date // Optional: "2025-07"
): BudgetUsage[] {
  const usageMap = new Map<string, BudgetUsage>();

  // 1. Group budgets
  for (const budget of budgets) {
    if (monthFilter && budget.month !== monthFilter.toISOString().slice(0, 7)) continue;

    const key = `${budget.category ?? "all"}_${budget.month}`;
    const existing = usageMap.get(key);

    if (existing) {
      existing.totalBudget += budget.totalAmount;
    } else {
      usageMap.set(key, {
        category: budget.category ?? null,
        month: budget.month,
        totalBudget: budget.totalAmount,
        totalSpent: 0,
        remaining: 0,
        status: "On Track",
        percentUsed: 0,
      });
    }
  }

  // 2. Match transactions to budgets
  for (const txn of transactions) {
    if (txn.type !== "expense") continue;

    const txnMonth = txn.date.substring(0, 7);
    if (monthFilter && txnMonth !== monthFilter.toISOString().slice(0, 7)) continue;

    for (const usage of usageMap.values()) {
      const matchCategory =
        !usage.category || usage.category === txn.category;
      const matchMonth = usage.month === txnMonth;

      if (matchCategory && matchMonth) {
        usage.totalSpent += txn.amount;
      }
    }
  }

  // 3. Calculate final values
  for (const usage of usageMap.values()) {
    usage.remaining = usage.totalBudget - usage.totalSpent;
    usage.percentUsed = Math.min(
      100,
      Math.round((usage.totalSpent / usage.totalBudget) * 100)
    );

    if (usage.percentUsed < 70) {
      usage.status = "On Track";
    } else if (usage.percentUsed < 100) {
      usage.status = "Near Limit";
    } else {
      usage.status = "Exceeded";
    }
  }

  return Array.from(usageMap.values());
}

export default getBudgetUsageStatus;
