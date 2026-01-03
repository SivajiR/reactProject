// Import routing components from react-router-dom for client-side navigation
import { Navigate, Route, Routes } from "react-router-dom";
// Import Layout component that provides consistent header/footer across all pages
import Layout from "./components/Layout/Layout";
// Import individual page components
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import NotFoundPage from "./pages/NotFoundPage";
import CitiPages from "./pages/CitiesPage";

// App component: The root component that defines the application's routing structure
// User sees: Different page content based on the URL path, with consistent layout (header/footer)
export default function App() {
  return (
    // Layout wraps all pages to provide consistent header and footer navigation
    <Layout>
      {/* Routes component: Container for all route definitions */}
      {/* Renders the first Route that matches the current URL path */}
      <Routes>
        {/* Home page route: Displays HomePage component when URL is "/" */}
        <Route path="/" element={<HomePage />} />

        {/* About page route: Displays AboutPage component when URL is "/about" */}
        <Route path="/about" element={<AboutPage />} />

        {/* Contact page route: Displays ContactPage component when URL is "/contact" */}
        <Route path="/contact" element={<ContactPage />} />

        {/* Cities page route: Displays CitiPages component when URL is "/cities" */}
        <Route path="/cities" element={<CitiPages />} />

        {/* Redirect route: If user visits "/home", automatically redirect them to "/" */}
        {/* replace prop prevents creating a new history entry */}
        <Route path="/home" element={<Navigate to="/" replace />} />

        {/* Catch-all 404 route: "*" matches any path not defined above */}
        {/* User sees: "Page Not Found" message for invalid URLs */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
