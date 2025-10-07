import React, { useEffect, useRef, useState } from "react";
import type { Budget } from "../types/Budget";
import { Toast } from "primereact/toast";
import { Calendar } from "primereact/calendar";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Button } from "primereact/button";

interface BudgetFormProps {
  onSave: (budget: Budget) => void;
  onCancel: () => void;
  editBudget?: Budget | null;
}

const categories = [
  "Food",
  "Rent",
  "Transport",
  "Uti lities",
  "Entertainment",
  "Others",
];

const BudgetForm = ({ onSave, editBudget }: BudgetFormProps) => {
  const toastRef = useRef<Toast>(null);
  const [month, setMonth] = useState<Date | null>(null);
  const [amount, setAmount] = useState<number>(0);
  const [category, setCategory] = useState<string | undefined>();
  const [errors, setErrors] = useState<{ [key: string]: string }>();

  useEffect(() => {
    if (editBudget) {
      setMonth(new Date(editBudget.month + "01"));
      setAmount(editBudget.totalAmount);
      setCategory(editBudget.category);
    }
  }, [editBudget]);

  const validate = () => {
    const err: any = {};
    if (!month) err.month = "Month is required";
    if (!amount || amount <= 0) err.amount = "Amount must be greater than 0";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const budget: Budget = {
      id: editBudget?.id ?? crypto.randomUUID(),
      month: month?.toISOString().slice(0, 7) ?? "",
      totalAmount: amount,
      category: category?.trim() || undefined,
    };

    onSave(budget);
  };

  return (
    <>
      <Toast ref={toastRef} position="top-right" />
      <form onSubmit={handleSubmit} className="p-fluid">
        <div className="field mb-3">
          <label>Month</label>
          <Calendar
            view="month"
            dateFormat="yy-mm"
            value={month}
            onChange={(e) => setMonth(e.value as Date)}
            showIcon
            className={errors?.month ? "p-invalid" : ""}
          />
          {errors?.month && <small className="p-error">{errors.month}</small>}
        </div>

        <div className="field mb-3">
          <label>Amount</label>
          <InputText
            keyfilter="int"
            value={amount.toString()}
            onChange={(e) => setAmount(Number(e.target.value))}
            className={errors?.amount ? "p-invalid" : ""}
          />
          {errors?.amount && <small className="p-error">{errors.amount}</small>}
        </div>

        <div className="field mb-3">
          <label>Category (optional)</label>
          <Dropdown
            value={category}
            options={categories.map((c) => ({ label: c, value: c }))}
            onChange={(e) => setCategory(e.value)}
            placeholder="Select a category"
            showClear
          />
        </div>

        <div className="flex justify-end gap-2 mt-3">
          {/* <Button
            label="Cancel"
            icon="pi pi-times"
            className="p-button-text"
            onClick={onCancel}
            type="button"
          /> */}
          {/* <Button
            label="Save"
            className="p-button-success"
            type="submit"
          /> */}
          <Button type="submit" label="Save" className="p-button-success mt-2" />
        </div>
      </form>
    </>
  );
};

export default BudgetForm;
