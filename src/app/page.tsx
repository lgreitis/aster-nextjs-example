const facts = [
  'Next.js App Router',
  'Railpack-compatible build',
  'k3s direct NodePort exposure',
];

export default function Home() {
  return (
    <main>
      <p className="eyebrow">Aster Deploy</p>
      <h1>It works.</h1>
      <p className="intro">
        This small, public Next.js application is a safe first deployment target
        for an Aster development environment.
      </p>
      <ul>
        {facts.map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>
    </main>
  );
}
