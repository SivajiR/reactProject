import { useMemo, useState } from "react";
import Card from "../components/ui/Card/Card";
import Input from "../components/ui/Input/Input";
import Button from "../components/ui/Button/Button";
import type { City } from "../types/city";
import { citiesSeed } from "../data/cities";
import styles from "./cities.module.css";

type SortKey = "name" | "population" | "areaKm2";
type SortDir = "asc" | "desc";

function uniqueStates(cities: City[]) {
  return Array.from(new Set(cities.map((c) => c.state))).sort((a, b) =>
    a.localeCompare(b)
  );
}

function compare(a: City, b: City, key: SortKey, dir: SortDir) {
  const factor = dir === "asc" ? 1 : -1;
  const av = a[key];
  const bv = b[key];

  if (typeof av === "number" && typeof bv === "number") {
    return (av - bv) * factor;
  }
  return String(av).localeCompare(String(bv)) * factor;
}

export default function CitiesPage() {
  const [query, setQuery] = useState("");
  const [stateFilter, setStateFilter] = useState<string>("All");
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const states = useMemo(() => ["All", ...uniqueStates(citiesSeed)], []);

  const view = useMemo(() => {
    const q = query.trim().toLowerCase();

    return citiesSeed
      .filter((c) => (stateFilter === "All" ? true : c.state === stateFilter))
      .filter((c) => {
        if (!q) return true;
        return (
          c.name.toLowerCase().includes(q) || c.state.toLowerCase().includes(q)
        );
      })
      .slice()
      .sort((a, b) => compare(a, b, sortKey, sortDir));
  }, [query, stateFilter, sortKey, sortDir]);

  function clearAll() {
    setQuery("");
    setStateFilter("All");
    setSortKey("name");
    setSortDir("asc");
  }

  return (
    <>
      <h1>Cities of India</h1>
      <p>Search, filter, and sort. (We’ll add API + pagination later.)</p>

      <Card
        title="Filters"
        right={
          <Button variant="secondary" onClick={clearAll}>
            Clear
          </Button>
        }
      >
        <div className={styles.filters}>
          <Input
            label="Search"
            placeholder="Type city or state..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <label className={styles.selectWrap}>
            <span className={styles.selectLabel}>State</span>
            <select
              className={styles.select}
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
            >
              {states.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>

          <label className={styles.selectWrap}>
            <span className={styles.selectLabel}>Sort by</span>
            <select
              className={styles.select}
              value={sortKey}
              onChange={(e) => setSortKey(e.target.value as SortKey)}
            >
              <option value="name">Name</option>
              <option value="population">Population</option>
              <option value="areaKm2">Area (km²)</option>
            </select>
          </label>

          <div className={styles.dir}>
            <span className={styles.selectLabel}>Direction</span>
            <div className={styles.dirButtons}>
              <Button
                variant={sortDir === "asc" ? "primary" : "secondary"}
                onClick={() => setSortDir("asc")}
                type="button"
              >
                Asc
              </Button>
              <Button
                variant={sortDir === "desc" ? "primary" : "secondary"}
                onClick={() => setSortDir("desc")}
                type="button"
              >
                Desc
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <div style={{ height: 12 }} />

      <Card title={`Results (${view.length})`}>
        <div className={styles.tableWrap}>
          <table className={styles.table} data-testid="city-stats-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>State</th>
                <th style={{ textAlign: "right" }}>Population</th>
                <th style={{ textAlign: "right" }}>Area (km²)</th>
              </tr>
            </thead>
            <tbody>
              {view.map((c) => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>{c.state}</td>
                  <td style={{ textAlign: "right" }}>
                    {c.population.toLocaleString("en-IN")}
                  </td>
                  <td style={{ textAlign: "right" }}>{c.areaKm2}</td>
                </tr>
              ))}
              {view.length === 0 && (
                <tr>
                  <td colSpan={4} className={styles.empty}>
                    No cities match the current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
