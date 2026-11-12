import React from "react";
import type { IncomeDraft } from "../types";

const NUMBER_DRAFT = /^(?:-)?(?:\d+\.?\d*|\.\d*)?$/;

interface TaxCalculatorFormProps {
  formData: IncomeDraft;
  onSubmit: (e: React.FormEvent) => void;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onReset: () => void;
  errors: Partial<Record<keyof IncomeDraft, string>>;
}

export function TaxCalculatorForm({
  formData,
  onSubmit,
  onChange,
  onReset,
  errors,
}: TaxCalculatorFormProps) {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!NUMBER_DRAFT.test(e.target.value)) return;
    onChange(e);
  };

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-6 sm:mt-10 sm:space-y-8">
      <StatementField
        label="Savings interest"
        name="savingsInterest"
        value={formData.savingsInterest}
        error={errors.savingsInterest}
        hint="Interest from all savings accounts this tax year."
        onChange={handleInputChange}
      />
      <StatementField
        label="Other income"
        name="otherIncome"
        value={formData.otherIncome}
        error={errors.otherIncome}
        hint="Salary, pension, and anything that is not savings interest."
        onChange={handleInputChange}
      />
      <div className="no-print flex items-baseline justify-between gap-4 pt-2">
        <button
          type="submit"
          className="border-b-2 border-stone-900 pb-0.5 text-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Calculate
        </button>
        <button
          type="button"
          onClick={onReset}
          className="text-sm text-stone-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Reset
        </button>
      </div>
    </form>
  );
}

function StatementField({
  label,
  name,
  value,
  error,
  hint,
  onChange,
}: {
  label: string;
  name: string;
  value: string;
  error: string | undefined;
  hint: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  const id = `income-${name}`;
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-stone-600">
        {label}
      </label>
      <div
        className={`mt-1 flex items-baseline gap-3 border-b focus-within:border-stone-900 ${
          error ? "border-red-700" : "border-stone-400"
        }`}
      >
        <span className="text-stone-400">£</span>
        <input
          id={id}
          type="text"
          inputMode="decimal"
          name={name}
          value={value}
          onChange={onChange}
          className="screen-only w-full bg-transparent py-2 text-right text-2xl outline-none"
        />
        <span className="print-only min-w-0 flex-1 py-2 text-right text-2xl tabular-nums">
          {value === "" ? "—" : value}
        </span>
      </div>
      {error ? (
        <p className="mt-2 text-sm text-red-700">{error}</p>
      ) : (
        <p className="mt-2 text-xs leading-relaxed text-stone-500">{hint}</p>
      )}
    </div>
  );
}
