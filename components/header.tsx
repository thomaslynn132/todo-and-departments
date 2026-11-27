"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CircleHelp,
  RotateCcw,
  Users,
  X,
} from "lucide-react";

interface HeaderProps {
  children?: React.ReactNode;
}

export function Header({ children }: HeaderProps) {
  const pathname = usePathname();
  const isDepartments = pathname === "/departments";
  const [showHelp, setShowHelp] = useState(false);

  const closeHelp = () => setShowHelp(false);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") closeHelp();
  };

  if (isDepartments) {
    return (
      <header className="site-header" role="banner">
        <Link href="/departments" className="brand" aria-label="Loopboard departments">
          <span className="brand-mark">
            <img src="/departments.ico" alt="" aria-hidden="true" className="brand-icon" />
          </span>
          <span>Departments</span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          <Link className="nav-link" href="/">
            Todo board <RotateCcw aria-hidden="true" />
          </Link>
          <Link className="nav-link active" href="/departments">
            Departments <ArrowUpRight aria-hidden="true" />
          </Link>
        </nav>
        <Link href="/departments" className="help-link" onClick={(e) => e.preventDefault()}>
          <Users aria-hidden="true" />
          <span>People directory</span>
        </Link>
      </header>
    );
  }

  return (
    <>
      <header className="site-header" role="banner">
        <Link href="/" className="brand" aria-label="Loopboard home">
          <span className="brand-mark">
            <img src="/todolist.ico" alt="" aria-hidden="true" className="brand-icon" />
          </span>
          <span>Todo Board</span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          <Link className="nav-link active" href="/">
            Todo board
          </Link>
          <Link className="nav-link" href="/departments">
            Departments <ArrowUpRight aria-hidden="true" />
          </Link>
        </nav>
        <button
          className="help-link"
          onClick={() => setShowHelp(true)}
          aria-label="How it works"
          aria-expanded={showHelp}
          aria-controls="help-dialog"
        >
          <CircleHelp aria-hidden="true" />
          <span>How it works</span>
        </button>
      </header>

      {showHelp && (
        <div
          id="help-dialog"
          className="help-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="help-title"
          onClick={closeHelp}
          onKeyDown={handleKeyDown}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="help-dialog"
            onClick={(e) => e.stopPropagation()}
            role="document"
          >
            <header className="help-dialog-header">
              <h2 id="help-title">How it works</h2>
              <button
                className="help-close"
                onClick={closeHelp}
                aria-label="Close help dialog"
              >
                <X aria-hidden="true" />
              </button>
            </header>
            <div className="help-dialog-content">
              <section className="help-section">
                <h3>
                  <span className="help-icon">
                    <RotateCcw aria-hidden="true" />
                  </span>
                  Five-second auto-return
                </h3>
                <p>
                  Every item you move to <strong>Fruit</strong> or <strong>Vegetable</strong>
                  starts a 5-second timer. When time runs out, it automatically returns to
                  the <strong>Main list</strong>. No manual cleanup needed.
                </p>
              </section>

              <section className="help-section">
                <h3>
                  <span className="help-icon">
                    <img src="/todolist.ico" alt="" aria-hidden="true" className="help-icon-img" />
                  </span>
                  Sort from the main list
                </h3>
                <p>
                  Click any item in the <strong>Main list</strong> to send it to
                  <strong>Fruit</strong> or <strong>Vegetable</strong>. The item
                  animates to its new column and begins its countdown.
                </p>
              </section>

              <section className="help-section">
                <h3>
                  <span className="help-icon">
                    <ArrowUpRight aria-hidden="true" />
                  </span>
                  Return early
                </h3>
                <p>
                  Click an item in <strong>Fruit</strong> or <strong>Vegetable</strong>
                  to send it back to the <strong>Main list</strong> immediately,
                  cancelling its timer.
                </p>
              </section>

              <section className="help-section">
                <h3>
                  <span className="help-icon">
                    <img src="/departments.ico" alt="" aria-hidden="true" className="help-icon-img" />
                  </span>
                  Departments dashboard
                </h3>
                <p>
                  Visit the <strong>Departments</strong> page to see a live directory
                  of people grouped by company department, with gender ratios, age
                  ranges, hair colors, and postal codes.
                </p>
              </section>

              <div className="help-shortcuts">
                <h4>Quick reference</h4>
                <ul>
                  <li>
                    <kbd>Click</kbd> item in Main list → Sort to Fruit/Vegetable
                  </li>
                  <li>
                    <kbd>Click</kbd> item in Fruit/Vegetable → Return to Main list
                  </li>
                  <li>Items auto-return after <strong>5 seconds</strong></li>
                  <li>Timer bar at bottom shows remaining time</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}