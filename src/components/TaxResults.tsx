import { TaxCalculation } from "../types";

interface TaxResultsProps {
  results: TaxCalculation;
  savingsInterest?: number;
  otherIncome?: number;
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(amount);
}

export function TaxResults({
  results,
  savingsInterest,
  otherIncome,
}: TaxResultsProps) {
  const bandNote =
    otherIncome === undefined
      ? undefined
      : `Other income of ${formatCurrency(otherIncome)} is counted with the interest to choose the band.`;

  return (
    <section className="mt-8 sm:mt-14">
      <div className="statement-total flex flex-col gap-3 border-t-2 border-stone-900 pt-6 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <span className="text-sm uppercase tracking-[0.16em]">
          Tax Due on Savings
        </span>
        <span className="text-5xl leading-none sm:text-6xl">
          {formatCurrency(results.taxDue)}
        </span>
      </div>

      <h2 className="mt-10 text-xs uppercase tracking-[0.22em] text-stone-500">
        Workings
      </h2>
      <div className="mt-4">
        {savingsInterest !== undefined && (
          <Line label="Savings interest" value={formatCurrency(savingsInterest)} />
        )}
        <Line
          label="Personal Allowance used"
          value={formatCurrency(results.personalAllowanceUsed)}
          note="Unused personal allowance, applied to interest before the savings rates."
        />
        <Line
          label="Starting Rate for Savings"
          value={formatCurrency(results.startingSavingsRate)}
          note="Additional tax-free allowance."
        />
        <Line
          label="Personal Savings Allowance"
          value={formatCurrency(results.personalSavingsAllowance)}
          note="Interest you can earn on savings without paying tax."
        />
        <Line
          label="Taxable Savings Amount"
          value={formatCurrency(results.taxableAmount)}
        />
        <Line
          label={results.taxBandName}
          value={`${results.taxBandPercent}%`}
          note={bandNote}
        />
      </div>
    </section>
  );
}

function Line({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note?: string;
}) {
  return (
    <div className="statement-line border-b border-stone-300 py-3">
      <div className="flex items-baseline justify-between gap-6">
        <span>{label}</span>
        <span className="tabular-nums">{value}</span>
      </div>
      {note ? <p className="mt-1 text-xs text-stone-500">{note}</p> : null}
    </div>
  );
}
