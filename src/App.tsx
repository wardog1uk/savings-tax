import React, { useState } from "react";
import { TaxCalculatorForm } from "./components/TaxCalculatorForm";
import { TaxResults } from "./components/TaxResults";
import { calculateTax } from "./utils/taxCalculator";
import Footer from "./components/Footer";
import Disclaimer from "./components/Disclaimer";
import Header from "./components/Header";
import EmptyResults from "./components/EmptyResults";
import type { FormData, IncomeDraft, TaxCalculation } from "./types";

function enteredAmount(value: string): number | null {
  if (value === "") return 0;
  const amount = Number(value);
  return Number.isFinite(amount) ? amount : null;
}

export default function App() {
  const [formData, setFormData] = useState<IncomeDraft>({
    otherIncome: "",
    savingsInterest: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>(
    {}
  );
  const [results, setResults] = useState<TaxCalculation | null>(null);
  const [calculated, setCalculated] = useState<FormData | null>(null);

  const validateForm = (data: FormData): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (data.savingsInterest < 0) {
      newErrors.savingsInterest = "Savings interest cannot be negative";
    }
    if (data.otherIncome < 0) {
      newErrors.otherIncome = "Other income cannot be negative";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const savingsInterest = enteredAmount(formData.savingsInterest);
    const otherIncome = enteredAmount(formData.otherIncome);
    if (savingsInterest === null || otherIncome === null) return;

    const entered: FormData = { savingsInterest, otherIncome };

    if (!validateForm(entered)) return;

    const wholePounds: FormData = {
      savingsInterest: Math.trunc(entered.savingsInterest),
      otherIncome: Math.trunc(entered.otherIncome),
    };

    setFormData({
      savingsInterest: String(wholePounds.savingsInterest),
      otherIncome: String(wholePounds.otherIncome),
    });
    setCalculated(wholePounds);
    setResults(
      calculateTax(wholePounds.savingsInterest, wholePounds.otherIncome),
    );
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name !== "savingsInterest" && name !== "otherIncome") return;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleReset = () => {
    setFormData({ savingsInterest: "", otherIncome: "" });
    setErrors({});
    setResults(null);
    setCalculated(null);
  };

  return (
    <div className="statement-page min-h-screen bg-stone-900 text-stone-100">
      <div className="statement-frame mx-auto max-w-2xl px-4 py-6 sm:py-16">
        <article className="statement-sheet bg-[#f6f1e7] px-6 py-8 text-stone-900 shadow-2xl sm:px-12 sm:py-14">
          <Header />
          <TaxCalculatorForm
            formData={formData}
            onSubmit={handleSubmit}
            onChange={handleChange}
            onReset={handleReset}
            errors={errors}
          />
          {results && calculated ? (
            <TaxResults
              results={results}
              savingsInterest={calculated.savingsInterest}
              otherIncome={calculated.otherIncome}
            />
          ) : (
            <EmptyResults />
          )}
          <Disclaimer />
        </article>
        <Footer />
      </div>
    </div>
  );
}
