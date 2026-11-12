export default function EmptyResults() {
  return (
    <section className="statement-total mt-8 border-t-2 border-stone-900 pt-6 sm:mt-14 sm:pt-8">
      <p className="text-sm uppercase tracking-[0.2em] text-stone-500">
        Tax due on savings
      </p>
      <p className="mt-4 text-6xl leading-none text-stone-300">—</p>
      <p className="mt-6 max-w-sm text-sm text-stone-500">
        The workings appear here after you calculate.
      </p>
    </section>
  );
}
