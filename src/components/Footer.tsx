export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-8 text-center text-xs text-stone-500">
      <p>
        ©{currentYear}{" "}
        <a href="https://www.jmsoftware.co.uk" className="underline">
          Jonathan Mathews Software
        </a>
        . All rights reserved.
      </p>
    </footer>
  );
}
