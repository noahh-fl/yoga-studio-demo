import Container from "../components/Container";

export default function Home() {
  return (
    <Container>
      <div className="py-16">
        <h1 className="text-4xl font-semibold tracking-tight mb-3">
          Find your balance by the sea.
        </h1>
        <p className="max-w-2xl opacity-80">
          Clean, fast, reliable websites for local businesses. Use this template to start any demo project.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border p-6 shadow-soft">Block A</div>
          <div className="rounded-2xl border p-6 shadow-soft">Block B</div>
        </div>
      </div>
    </Container>
  );
}

