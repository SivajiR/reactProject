// Import React hooks: useMemo for memoizing computed values, useState for managing component state
import { useMemo, useState } from "react";
// Import reusable UI components
import Card from "../components/ui/Card/Card";
import Input from "../components/ui/Input/Input";
import Button from "../components/ui/Button/Button";
// Import the City type definition for TypeScript type safety
import type { City } from "../types/city";
// Import the seed data containing the list of cities
import { citiesSeed } from "../data/cities";
// Import CSS module styles specific to this page
import styles from "./cities.module.css";

// Define allowed values for sorting: can sort by name, population, or area
type SortKey = "name" | "population" | "areaKm2";
// Define sort direction: ascending (lowest to highest) or descending (highest to lowest)
type SortDir = "asc" | "desc";

// Helper function to extract unique state names from cities array
function uniqueStates(cities: City[]) {
  // Create a Set to get unique values, map cities to their state names
  // Convert Set back to array and sort alphabetically using localeCompare
  return Array.from(new Set(cities.map((c) => c.state))).sort((a, b) =>
    a.localeCompare(b)
  );
}

// Comparison function for sorting two City objects
function compare(a: City, b: City, key: SortKey, dir: SortDir) {
  // Set factor to 1 for ascending, -1 for descending (this reverses the comparison)
  const factor = dir === "asc" ? 1 : -1;
  // Get the values to compare from both cities using the sort key
  const av = a[key];
  const bv = b[key];

  // If both values are numbers (population or area), do numeric subtraction
  if (typeof av === "number" && typeof bv === "number") {
    return (av - bv) * factor;
  }
  // Otherwise, convert to strings and compare alphabetically
  return String(av).localeCompare(String(bv)) * factor;
}

// Main component function for the Cities page
export default function CitiesPage() {
  // State hook for search query input (what the user types in the search box)
  const [query, setQuery] = useState("");
  // State hook for state filter dropdown (which state to filter by, default "All")
  const [stateFilter, setStateFilter] = useState<string>("All");
  // State hook for which field to sort by (default is "name")
  const [sortKey, setSortKey] = useState<SortKey>("name");
  // State hook for sort direction (default is ascending)
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  // useMemo hook to compute states array only once (doesn't change)
  // Adds "All" option to the beginning of unique states list
  const states = useMemo(() => ["All", ...uniqueStates(citiesSeed)], []);

  // useMemo hook to compute filtered and sorted cities view
  // Only recomputes when query, stateFilter, sortKey, or sortDir changes
  const view = useMemo(() => {
    // Normalize search query: remove whitespace and convert to lowercase
    const q = query.trim().toLowerCase();

    // Start with all cities and apply filters then sorting
    return (
      citiesSeed
        // Filter by selected state (if "All" is selected, include all cities)
        .filter((c) => (stateFilter === "All" ? true : c.state === stateFilter))
        // Filter by search query (matches city name or state name)
        .filter((c) => {
          // If no query, include all cities
          if (!q) return true;
          // Check if query appears in city name or state name
          return (
            c.name.toLowerCase().includes(q) ||
            c.state.toLowerCase().includes(q)
          );
        })
        // Create a shallow copy of the array before sorting (to avoid mutating original)
        .slice()
        // Sort the filtered results using the compare function
        .sort((a, b) => compare(a, b, sortKey, sortDir))
    );
  }, [query, stateFilter, sortKey, sortDir]);

  // Function to reset all filters and sorting to default values
  function clearAll() {
    setQuery("");
    setStateFilter("All");
    setSortKey("name");
    setSortDir("asc");
  }

  // Return JSX: the rendered UI structure
  return (
    <>
      {/* Page title and description */}
      <h1>Cities of India</h1>
      <p>Search, filter, and sort. (We'll add API + pagination later.)</p>

      {/* Card component for filters section with "Clear" button in the header */}
      <Card
        title="Filters"
        right={
          <Button variant="secondary" onClick={clearAll}>
            Clear
          </Button>
        }
      >
        {/* Container div for all filter controls */}
        <div className={styles.filters}>
          {/* Search input field - updates query state on every keystroke */}
          <Input
            label="Search"
            placeholder="Type city or state..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          {/* State filter dropdown - wrapped in label for accessibility */}
          <label className={styles.selectWrap}>
            <span className={styles.selectLabel}>State</span>
            <select
              className={styles.select}
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
            >
              {/* Map through states array to create option elements */}
              {states.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>

          {/* Sort by dropdown - allows selecting which field to sort by */}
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

          {/* Sort direction buttons - toggle between ascending and descending */}
          <div className={styles.dir}>
            <span className={styles.selectLabel}>Direction</span>
            <div className={styles.dirButtons}>
              {/* Ascending button - highlighted when active */}
              <Button
                variant={sortDir === "asc" ? "primary" : "secondary"}
                onClick={() => setSortDir("asc")}
                type="button"
              >
                Asc
              </Button>
              {/* Descending button - highlighted when active */}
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

      {/* Spacer div for visual separation */}
      <div style={{ height: 12 }} />

      {/* Card component for displaying results with dynamic count in title */}
      <Card title={`Results (${view.length})`}>
        <div className={styles.tableWrap}>
          {/* Table displaying the filtered and sorted cities */}
          <table className={styles.table} data-testid="city-stats-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>State</th>
                {/* Right-align numeric columns */}
                <th style={{ textAlign: "right" }}>Population</th>
                <th style={{ textAlign: "right" }}>Area (km²)</th>
              </tr>
            </thead>
            <tbody>
              {/* Map through the filtered view array to create table rows */}
              {view.map((c) => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>{c.state}</td>
                  {/* Format population with Indian locale (adds commas) */}
                  <td style={{ textAlign: "right" }}>
                    {c.population.toLocaleString("en-IN")}
                  </td>
                  <td style={{ textAlign: "right" }}>{c.areaKm2}</td>
                </tr>
              ))}
              {/* Show "no results" message when view is empty */}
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
