export default function Header() {
  return (
    <header>
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-xs uppercase tracking-[0.28em] text-stone-500">
          United Kingdom · 2026/27
        </p>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print shrink-0 text-sm text-stone-500 underline decoration-stone-400 underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Print
        </button>
      </div>
      <h1 className="mt-3 text-4xl leading-tight">Savings tax computation</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-600">
        Interest, the allowances that cover it, and the tax due on what is
        left.
      </p>
    </header>
  );
}
