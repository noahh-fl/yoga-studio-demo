import Container from "../components/Container";
export default function Services() {
  return (
    <Container>
      <div className="py-16">
        <h2 className="text-3xl font-semibold mb-4">Services</h2>
        <ul className="grid sm:grid-cols-2 gap-6">
          <li className="rounded-2xl border p-6 shadow-soft">Website Design & Development</li>
          <li className="rounded-2xl border p-6 shadow-soft">E-Commerce & Online Stores</li>
          <li className="rounded-2xl border p-6 shadow-soft">Branding & Visual Identity</li>
          <li className="rounded-2xl border p-6 shadow-soft">SEO Foundations</li>
        </ul>
      </div>
    </Container>
  );
}

