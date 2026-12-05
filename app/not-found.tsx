export default function NotFound() {
  return (
    <main className="mr-shell" style={{ paddingBlock: "6rem", textAlign: "center" }}>
      <h1 className="mr-h2">404: Sheet Not Found</h1>
      <p className="mr-sec-sub" style={{ marginInline: "auto", marginBottom: "1.5rem" }}>
        The requested page could not be located on this press run.
      </p>
      <a href="/" className="mr-btn mr-btn--primary">
        Return to Cover →
      </a>
    </main>
  );
}
