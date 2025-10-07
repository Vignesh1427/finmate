import { useState } from "react";
import type { Budget } from "../types/Budget";
import type { Transaction } from "../types/Transaction";

import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";

import BudgetForm from "../components/BudgetForm";

import getBudgetUsageStatus from "../utils/getBudgetUsageStatus";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import BudgetUsageRings from "../components/BudgetUsageRings";
import { Calendar } from "primereact/calendar";

// Define budget status type
type BudgetStatus = "On Track" | "Near Limit" | "Exceeded";

// Define status color mapping
const statusColors: Record<BudgetStatus, string> = {
  "On Track": "#22c55e",
  "Near Limit": "#facc15",
  Exceeded: "#ef4444",
};

const Budgets = () => {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [showDialog, setShowDialog] = useState(false);
  const [editItem, setEditItem] = useState<Budget | null>(null);
  const [selectedBudget, setSelectedBudget] = useState<Budget | null>(null);
  const [showUsageDialog, setShowUsageDialog] = useState(false);
  const [showAllUsageDialog, setShowAllUsageDialog] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState<Date | null>(null);

  const transactions: Transaction[] = [
    {
      id: "1",
      type: "expense",
      amount: 3000,
      category: "Food",
      note: "",
      date: "2025-07-01",
    },
    {
      id: "2",
      type: "expense",
      amount: 2000,
      category: "Rent",
      note: "",
      date: "2025-07-02",
    },
    {
      id: "3",
      type: "income",
      amount: 15000,
      category: "Salary",
      note: "",
      date: "2025-07-01",
    },
  ];

  const handleSave = (budget: Budget) => {
    setBudgets((prev) => {
      const exists = prev.find((b) => b.id === budget.id);
      return exists
        ? prev.map((b) => (b.id === budget.id ? budget : b))
        : [...prev, budget];
    });
    setShowDialog(false);
    setEditItem(null);
  };

  const handleEdit = (budget: Budget) => {
    setEditItem(budget);
    setShowDialog(true);
  };

  const handleDelete = (budgetId: string) => {
    setBudgets((prev) => prev.filter((b) => b.id !== budgetId));
  };

  const actionTemplate = (rowData: Budget) => (
    <div className="flex gap-2">
      <Button
        icon="pi pi-eye"
        className="p-button-rounded p-button-text"
        onClick={() => {
          setSelectedBudget(rowData);
          setShowUsageDialog(true);
        }}
        tooltip="View Usage"
        tooltipOptions={{ position: "top" }}
      />
      <Button
        icon="pi pi-pencil"
        className="p-button-rounded p-button-text"
        onClick={() => handleEdit(rowData)}
        tooltip="Edit"
      />
      <Button
        icon="pi pi-trash"
        className="p-button-rounded p-button-text p-button-danger"
        onClick={() => handleDelete(rowData.id)}
        tooltip="Delete"
      />
    </div>
  );

  const filteredUsage =
    selectedBudget != null
      ? getBudgetUsageStatus(budgets, transactions)?.filter(
          (u) =>
            u.category === selectedBudget.category &&
            u.month === selectedBudget.month
        )
      : [];

  return (
    <>
      <div className="card px-4">
        <div className="flex justify-content-end align-items-center mb-4">
          <div className="flex gap-2">
            <Calendar
              view="month"
              dateFormat="yy-mm"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.value ? e.value : null)}
              showIcon
              placeholder="Filter by Month"
            />

            <Button
              label="View All Usage"
              icon="pi pi-chart-pie"
              onClick={() => setShowAllUsageDialog(true)}
            />
            <Button
              label="Add Budget"
              icon="pi pi-plus"
              onClick={() => setShowDialog(true)}
            />
          </div>
        </div>

        {budgets.length === 0 ? (
          <p className="text-center text-gray-500">
            No budgets to show progress.
          </p>
        ) : (
          <>
            <DataTable
              value={budgets}
              responsiveLayout="scroll"
              className="p-datatable-sm"
            >
              <Column field="month" header="Month" />
              <Column
                field="totalAmount"
                header="Amount"
                body={(row) => `₹${row.totalAmount}`}
              />
              <Column
                field="category"
                header="Category"
                body={(row) => row.category ?? "All"}
              />
              <Column
                header="Actions"
                body={actionTemplate}
                style={{ width: "10rem" }}
              />
            </DataTable>
          </>
        )}

        {/* Add/Edit Budget Dialog */}
        <Dialog
          header={editItem ? "Edit Budget" : "Add Budget"}
          visible={showDialog}
          style={{ width: "45vw" }}
          onHide={() => {
            setShowDialog(false);
            setEditItem(null);
          }}
          dismissableMask
        >
          <BudgetForm
            editBudget={editItem}
            onSave={handleSave}
            onCancel={() => {
              setShowDialog(false);
              setEditItem(null);
            }}
          />
        </Dialog>

        {/* View Usage Dialog */}
        <Dialog
          header={`Usage for ${selectedBudget?.category} – ${selectedBudget?.month}`}
          visible={showUsageDialog}
          style={{ width: "35vw" }}
          onHide={() => {
            setShowUsageDialog(false);
            setSelectedBudget(null);
          }}
          dismissableMask
        >
          {filteredUsage?.length === 0 ? (
            <p className="text-center">No usage data found.</p>
          ) : (
            (() => {
              const usage = (filteredUsage ?? [])[0];
              const color = statusColors[usage.status as BudgetStatus];

              return (
                <div className="flex align-items-center justify-content-around">
                  <div className="w-8rem h-8rem">
                    <CircularProgressbar
                      value={usage.percentUsed}
                      text={`${usage.percentUsed}%`}
                      styles={buildStyles({
                        textSize: "16px",
                        pathColor: color,
                        textColor: "#111",
                        trailColor: "#eee",
                      })}
                    />
                  </div>
                  <div className="ml-4">
                    <p>Spent: ₹{usage.totalSpent}</p>
                    <p>Budget: ₹{usage.totalBudget}</p>
                    <p>
                      Status: <strong>{usage.status}</strong>
                    </p>
                  </div>
                </div>
              );
            })()
          )}
        </Dialog>

        <Dialog
          header="Budget Usage Overview"
          visible={showAllUsageDialog}
          style={{ width: "35vw" }}
          onHide={() => setShowAllUsageDialog(false)}
          dismissableMask
        >
          <div className="flex flex-wrap justify-content-center align-items-center gap-4">
            <BudgetUsageRings
              budgets={budgets}
              transactions={transactions}
              monthFilter={selectedMonth}
            />
          </div>
        </Dialog>
      </div>
    </>
  );
};

export default Budgets;
