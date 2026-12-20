export default function HomePage() {
  return (
    <main className="page" role="main">
      <header>
        <img
          src="/images/avazent_logo.png"
          alt="Avazent"
          className="logo"
        />
      </header>

      <div className="content">
        <div className="title-block">
          <h1>Nuclear energy</h1>
          <hr className="divider" />
        </div>

        <h2>Beyond advisory. Focused on outcomes.</h2>

        <a
          className="cta"
          href="mailto:go@avazent.com?subject=Start%20a%20conversation%20with%20Avazent"
          aria-label="Start a conversation with Avazent"
        >
          Start a conversation
        </a>
      </div>

      <footer>
        Copyright &copy; {new Date().getFullYear()} Avazent AB
      </footer>
    </main>
  );
}
