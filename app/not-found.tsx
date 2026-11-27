import Link from "next/link";
import { Home, RotateCcw, Search } from "lucide-react";

export default function NotFound() {
  return (
    <main className="app-frame not-found-frame">
      <header className="site-header">
        <Link href="/" className="brand" aria-label="Loopboard home">
          <span className="brand-mark">
            <img
              src="/todolist.ico"
              alt=""
              aria-hidden="true"
              className="brand-icon"
            />
          </span>
          <span>Loop Board</span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          <Link className="nav-link active" href="/">
            Todo board
          </Link>
          <Link className="nav-link" href="/departments">
            Departments
          </Link>
        </nav>
      </header>

      <section className="not-found-section" aria-labelledby="not-found-title">
        <div className="not-found-content">
          <div className="not-found-code" aria-hidden="true">
            404
          </div>
          <h1 id="not-found-title">Page not found</h1>
          <p className="not-found-message">
            The page you&apos;re looking for doesn&apos;t exist or has been
            moved.
          </p>
          <div className="not-found-actions">
            <Link href="/" className="not-found-button primary">
              <Home aria-hidden="true" />
              <span>Back to Board</span>
            </Link>
            <Link href="/departments" className="flex hover:shadow-2xl items-center justify-center p-3 border border-cyan-500 rounded-lg text-gray-700 hover:text-black hover:duration-500 hover:bg-accent">
              <Search aria-hidden="true" />
              <span className="w-40">Browse Departments</span>
            </Link>
          </div>
          <div className="not-found-illustration" aria-hidden="true">
            <div className="floating-item">
              <RotateCcw />
            </div>
            <div className="floating-item delay-1">
              <RotateCcw />
            </div>
            <div className="floating-item translate-y-10 delay-2">
              <RotateCcw />
            </div>
          </div>
        </div>
      </section>

      <footer className="page-footer">
        <span>
          <span className="footer-dot" /> Loopboard — a little order, one item
          at a time.
        </span>
      </footer>
    </main>
  );
}
