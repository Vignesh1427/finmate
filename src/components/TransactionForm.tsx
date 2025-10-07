import { useEffect, useRef, useState } from "react";
import type { Transaction } from "../types/Transaction";
import { v4 as uuidv4 } from "uuid";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Calendar } from "primereact/calendar";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";

interface props {
  onAdd: (transaction: Transaction) => void;
  editItem?: Transaction | null;
  existingTransactions?: Transaction[];
}

const TransactionForm = ({
  onAdd,
  editItem,
  existingTransactions = [],
}: props) => {
  const toastRef = useRef<Toast>(null);
  const [type, setType] = useState<"income" | "expense">("expense");
  const [amount, setAmount] = useState<number | null>(null);
  const [category, setCategory] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState<Date | null>(null);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [duplicateWarning, setDuplicateWarning] = useState("");

  useEffect(() => {
    if (editItem) {
      setType(editItem.type);
      setAmount(editItem.amount);
      setCategory(editItem.category);
      setNote(editItem.note ? editItem.note : "");
      setDate(new Date(editItem.date));
    } else {
      setType("expense");
      setAmount(null);
      setCategory("");
      setNote("");
      setDate(null);
    }
    setErrors({});
    setDuplicateWarning("");
  }, [editItem]);

  const validateField = (fieldName: string, value: any) => {
    const newErrors = { ...errors };

    switch (fieldName) {
      case "amount":
        if (!value || value <= 0) {
          newErrors.amount = "Amount must be greater than 0";
        } else {
          delete newErrors.amount;
        }
        break;

      case "category":
        if (!value.trim()) {
          newErrors.category = "Category is required";
        } else {
          delete newErrors.category;
        }
        break;

      case "note":
        if (!value.trim()) {
          newErrors.note = "Note is required";
        } else {
          delete newErrors.note;
        }
        break;

      case "date":
        if (!value) {
          newErrors.date = "Date is required";
        } else {
          delete newErrors.date;
        }
        break;
    }

    setErrors(newErrors);
  };

  const isDuplicate = (tx: Transaction) => {
    return existingTransactions.some(
      (t) =>
        t.id !== tx.id &&
        t.type === tx.type &&
        t.amount === tx.amount &&
        t.category.trim().toLowerCase() === tx.category.trim().toLowerCase() &&
        t.date === tx.date
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // if (!validateField()) return;
    if (!amount || !category || !date) return;
    const newTransaction: Transaction = {
      id: uuidv4(),
      type,
      amount,
      category,
      note,
      date: date.toISOString().split("T")[0],
    };

    const duplicate = isDuplicate(newTransaction);

    if (duplicate) {
      toastRef.current?.show({
        severity: "warn",
        summary: "Duplicate Transaction",
        detail: "This transaction looks similar to an existing one.",
        life: 3000,
      });
      return;
    }

    setDuplicateWarning("");

    onAdd(newTransaction);
    toastRef.current?.show({
      severity: "success",
      summary: "Transaction Saved",
      detail: "Your transaction was added successfully.",
      life: 3000,
    });

    setType("expense");
    setAmount(null);
    setCategory("");
    setNote("");
    setDate(null);
  };

  return (
    <>
      <Toast ref={toastRef} position="top-right" />
      <form onSubmit={handleSubmit} className="p-fluid">
        {duplicateWarning && (
          <div className="p-message p-message-warn mb-3">
            {duplicateWarning}
          </div>
        )}
        <div className="field mb-3">
          <label htmlFor="type">Type</label>
          <Dropdown
            value={type}
            options={[
              { label: "Income", value: "income" },
              { label: "Expense", value: "expense" },
            ]}
            onChange={(e) => {
              setType(e.value);
              validateField("type", e.value);
            }}
            className={errors.type ? "p-invalid" : ""}
          />
          {errors.type && <small className="p-error">{errors.type}</small>}
        </div>

        <div className="field mb-3">
          <label>Amount</label>
          <InputText
            keyfilter="int"
            value={amount?.toString() ?? ""}
            onChange={(e) => {
              setAmount(Number(e.target.value));
              validateField("amount", e.target.value);
            }}
            className={errors.amount ? "p-invalid" : ""}
          />
          {errors.amount && <small className="p-error">{errors.amount}</small>}
        </div>

        <div className="field mb-3">
          <label>Category</label>
          <InputText
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              validateField("category", e.target.value);
            }}
            className={errors.category ? "p-invalid" : ""}
          />
          {errors.category && (
            <small className="p-error">{errors.category}</small>
          )}
        </div>

        <div className="field mb-3">
          <label>Note</label>
          <InputText
            value={note}
            onChange={(e) => {
              setNote(e.target.value);
              validateField("note", e.target.value);
            }}
            className={errors.note ? "p-invalid" : ""}
          />
          {errors.note && <small className="p-error">{errors.note}</small>}
        </div>

        <div className="field mb-3">
          <label>Date</label>
          <Calendar
            value={date}
            onChange={(e) => {
              setDate(e.value as any);
              validateField("date", e.value);
            }}
            dateFormat="yy-mm-dd"
            showIcon
            className={errors.date ? "p-invalid" : ""}
          />
          {errors.date && <small className="p-error">{errors.date}</small>}
        </div>

        <Button type="submit" label="Save" className="p-button-success mt-2" />
      </form>
    </>
  );
};

export default TransactionForm;
