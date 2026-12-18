export function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-start justify-center px-6 py-24">
      <p className="font-mono text-sm tracking-widest text-accent">404 — NOT FOUND</p>
      <h1 className="mt-4 text-4xl font-extrabold">This page does not exist.</h1>
      <p className="mt-4 text-muted-foreground">The link may be old or mistyped. Khalid Bin Masud's portfolio home has his projects, skills and contact details.</p>
      <a href="/" className="mt-8 rounded-full bg-accent px-5 py-2.5 font-bold text-white no-underline">Back to portfolio home</a>
    </main>
  );
}
