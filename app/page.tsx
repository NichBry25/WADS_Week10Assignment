export default function HomePage() {
  return (
    <main className="container">
      <section className="card">
        <h1>Week 10 Next.js Docker App</h1>
        <p className="purpose">
          Student deployment project for demonstrating a practical containerization workflow.
        </p>
        <p>
          This app will be used to demonstrate Docker image build, Docker Compose setup, smoke testing,
          Docker Hub push, and deployment on a server.
        </p>
      </section>

      <section className="card">
        <h2>Status</h2>
        <ul className="statusList">
          <li>
            <strong>App status:</strong> Running
          </li>
          <li>
            <strong>Framework:</strong> Next.js
          </li>
          <li>
            <strong>Environment:</strong> Local / Docker-ready
          </li>
        </ul>
      </section>
    </main>
  );
}
