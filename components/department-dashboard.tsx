"use client";

import useSWR from "swr";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  LoaderCircle,
  RefreshCw,
  Users,
} from "lucide-react";
import { fetchUsers, type DepartmentData } from "@/lib/users-api";
import { Header } from "@/components/header";

export function DepartmentDashboard() {
  const { data, error, isLoading, mutate } = useSWR<DepartmentData>(
    "departments",
    () => fetchUsers(),
    { revalidateOnFocus: false, dedupingInterval: 60_000 },
  );

  const departments = data ?? {};
  const entries = Object.entries(departments).sort(([a], [b]) =>
    a.localeCompare(b),
  );

  const totalUsers = entries.reduce(
    (total, [, value]) => total + value.male + value.female,
    0,
  );

  const allHair = entries.reduce<Record<string, number>>(
    (result, [, department]) => {
      Object.entries(department.hair).forEach(
        ([color, count]) => (result[color] = (result[color] ?? 0) + count),
      );
      return result;
    },
    {},
  );

  return (
    <main className="app-frame dashboard-frame">
      <Header />
      <section className="dashboard-intro">
        <div className="eyebrow">
          <span>PEOPLE & CULTURE</span>
          <span className="eyebrow-line" />
        </div>
        <div className="dashboard-heading">
          <div>
            <h1>
              People, by <span>department.</span>
            </h1>
            <p>
              A quick look at the people and patterns across your organization.
            </p>
          </div>
          <button
            className="refresh-button"
            onClick={() => mutate()}
            disabled={isLoading}
          >
            <RefreshCw aria-hidden="true" className={isLoading ? "spin" : ""} />{" "}
            Refresh data
          </button>
        </div>
      </section>
      {error ? (
        <section className="data-message error-message" role="alert">
          <span>We couldn&apos;t reach the user directory.</span>
          <button onClick={() => mutate()}>Try again</button>
        </section>
      ) : isLoading ? (
        <section className="data-message" aria-live="polite">
          <LoaderCircle className="spin" aria-hidden="true" /> Loading
          department data…
        </section>
      ) : entries.length === 0 ? (
        <section className="data-message">
          No users were returned by the directory.
        </section>
      ) : (
        <>
          <section className="stat-grid" aria-label="Directory overview">
            <article className="stat-card">
              <span className="stat-icon">
                <Users aria-hidden="true" />
              </span>
              <span className="stat-label">TOTAL PEOPLE</span>
              <strong>{totalUsers}</strong>
              <span className="stat-detail">Across all departments</span>
            </article>
            <article className="stat-card">
              <span className="stat-icon">
                <Building2 aria-hidden="true" />
              </span>
              <span className="stat-label">DEPARTMENTS</span>
              <strong>{entries.length}</strong>
              <span className="stat-detail">With people on record</span>
            </article>
            <article className="stat-card hair-summary">
              <span className="stat-label">HAIR COLORS</span>
              <strong>{Object.keys(allHair).length}</strong>
              <span className="stat-detail">Distinct profile values</span>
            </article>
          </section>
          <section className="department-section">
            <div className="section-heading">
              <div>
                <span className="section-kicker">DIRECTORY BREAKDOWN</span>
                <h2>Department overview</h2>
              </div>
              <span className="updated-label">
                <span /> Live from DummyJSON
              </span>
            </div>
            <div className="department-grid">
              {entries.map(([name, summary], index) => {
                const deptTotal = summary.male + summary.female;
                return (
                  <motion.article
                    className="department-card"
                    key={name}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -3 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: 0.34,
                      delay: Math.min(index % 4, 3) * 0.055,
                    }}
                  >
                    <header className="department-card-header">
                      <span className={`department-number number-${index % 4}`}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3>{name}</h3>
                        <span>
                          {deptTotal}{" "}
                          {deptTotal === 1 ? "person" : "people"}
                        </span>
                      </div>
                      <span className="department-people">
                        {String(deptTotal).padStart(2, "0")}
                      </span>
                    </header>
                    <div className="gender-stats">
                      <div>
                        <span className="gender-label">
                          <i className="gender-dot male-dot" />
                          Male
                        </span>
                        <strong>{summary.male}</strong>
                      </div>
                      <div>
                        <span className="gender-label">
                          <i className="gender-dot female-dot" />
                          Female
                        </span>
                        <strong>{summary.female}</strong>
                      </div>
                      <div className="age-stat">
                        <span>AGE RANGE</span>
                        <strong>{summary.ageRange}</strong>
                      </div>
                    </div>
                    <div className="hair-breakdown">
                      <div className="mini-section-heading">
                        <span>Hair color</span>
                        <span>{Object.keys(summary.hair).length} types</span>
                      </div>
                      <div className="hair-list">
                        {Object.entries(summary.hair)
                          .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
                          .map(([color, count]) => (
                            <div className="hair-row" key={color}>
                              <span>{color}</span>
                              <span className="hair-bar">
                                <motion.i
                                  initial={{ width: 0 }}
                                  whileInView={{
                                    width: `${Math.max(8, (count / deptTotal) * 100)}%`,
                                  }}
                                  viewport={{ once: true }}
                                  transition={{ duration: 0.55, delay: 0.12 }}
                                />
                              </span>
                              <strong>{count}</strong>
                            </div>
                          ))}
                      </div>
                    </div>
                    <div className="postal-section">
                      <div className="mini-section-heading">
                        <span>People & postal codes</span>
                        <span>{Object.keys(summary.addressUser).length}</span>
                      </div>
                      <div className="postal-list">
                        {Object.entries(summary.addressUser).map(
                          ([person, postal]) => (
                            <div className="postal-row" key={person}>
                              <span>{person}</span>
                              <code>{postal}</code>
                            </div>
                          ),
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </section>
        </>
      )}
      <footer className="page-footer">
        <span>
          <span className="footer-dot" /> Data grouped by company department.
        </span>
        <span>Source: DummyJSON Users API</span>
      </footer>
    </main>
  );
}