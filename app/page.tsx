import { TodoBoard } from "@/components/todo-board"
import { Header } from "@/components/header"

export default function HomePage() {
  return (
    <main className="app-frame">
      <Header />
      <section className="page-intro">
        <div className="eyebrow">
          <span>YOUR FOCUS, IN MOTION</span>
          <span className="eyebrow-line" />
        </div>
        <div className="intro-row">
          <div>
            <h1>
              Small tasks.<br /><span>Clear head.</span>
            </h1>
            <p className="intro-copy">
              Sort each item into its home. It will find its way back when its
              moment is up.
            </p>
          </div>
          <div className="session-note">
            <span className="session-icon">
              <span className="gradient-bg" style={{ borderRadius: '10px', width: '34px', height: '34px', display: 'grid', placeItems: 'center' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M1 4v10a2 2 0 0 0 2 2h10"/><path d="M23 20H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10"/><path d="M3 12h18"/><path d="M12 3v18"/></svg>
              </span>
            </span>
            <div>
              <strong>Five-second reset</strong>
              <span>Each item runs on its own timer.</span>
            </div>
          </div>
        </div>
      </section>
      <TodoBoard />
      <footer id="about" className="page-footer">
        <span>
          <span className="footer-dot" /> A little order, one item at a time.
        </span>
        <span>Timers run independently · click any item to return it early</span>
      </footer>
    </main>
  )
}