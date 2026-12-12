import { Link, Route, Routes } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import SideBar from "./components/sidebar/SideBar";
import Add from "./pages/add/Add";
import List from "./pages/list/List";
import Order from "./pages/orders/Order";
import Verify from "./pages/verify/Verify";
import Analytics from "./pages/analytics/Analytics";
import Settings from "./pages/settings/Settings";
import { ToastContainer } from "react-toastify";
import {
  ArrowRightIcon,
  ChartIcon,
  ListIcon,
  PackageIcon,
  PlusCircleIcon,
  SettingsIcon,
} from "./components/Icons";

const AdminHome = () => (
  <div className="admin-home">
    <div className="admin-page-header">
      <div>
        <span className="admin-eyebrow">Operations Overview</span>
        <h1>Welcome to Tomato Console</h1>
        <p>
          Manage your restaurant catalog, publish new menu dishes, and update
          incoming customer order statuses.
        </p>
      </div>
    </div>

    <div className="admin-overview-grid">
      <Link to="/add" className="admin-overview-card">
        <span className="admin-kpi-icon">
          <PlusCircleIcon />
        </span>
        <h2>Add Menu Item</h2>
        <p>
          Upload dish photography, set pricing, assign a category, and publish
          directly to the customer storefront.
        </p>
        <span className="admin-overview-cta">
          Open Dish Studio <ArrowRightIcon />
        </span>
      </Link>

      <Link to="/list" className="admin-overview-card">
        <span className="admin-kpi-icon">
          <ListIcon />
        </span>
        <h2>Menu Catalog</h2>
        <p>
          Review all live items stored in the database, inspect pricing and
          categories, or remove outdated dishes.
        </p>
        <span className="admin-overview-cta">
          View Catalog <ArrowRightIcon />
        </span>
      </Link>

      <Link to="/orders" className="admin-overview-card">
        <span className="admin-kpi-icon">
          <PackageIcon />
        </span>
        <h2>Customer Orders</h2>
        <p>
          Monitor incoming deliveries, verify customer shipping details, and
          advance kitchen fulfillment status.
        </p>
        <span className="admin-overview-cta">
          Manage Orders <ArrowRightIcon />
        </span>
      </Link>

      <Link to="/analytics" className="admin-overview-card">
        <span className="admin-kpi-icon">
          <ChartIcon />
        </span>
        <h2>Kitchen Analytics</h2>
        <p>
          Track gross revenue, fulfillment pipeline stages, top ordered dishes,
          and category demand.
        </p>
        <span className="admin-overview-cta">
          View Analytics <ArrowRightIcon />
        </span>
      </Link>

      <Link to="/settings" className="admin-overview-card">
        <span className="admin-kpi-icon">
          <SettingsIcon />
        </span>
        <h2>Kitchen Settings</h2>
        <p>
          Configure kitchen contact info, delivery fee defaults, promo codes,
          and dispatch preferences.
        </p>
        <span className="admin-overview-cta">
          Open Settings <ArrowRightIcon />
        </span>
      </Link>
    </div>
  </div>
);

function App() {
  const url = import.meta.env.VITE_API_URL;
  return (
    <>
      <ToastContainer position="top-right" autoClose={2800} />
      <Navbar />
      <div className="app-content">
        <SideBar />
        <main className="admin-main">
          <Routes>
            <Route path="/" element={<AdminHome />} />
            <Route path="/add" element={<Add url={url} />} />
            <Route path="/list" element={<List url={url} />} />
            <Route path="/orders" element={<Order url={url} />} />
            <Route path="/analytics" element={<Analytics url={url} />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/verify" element={<Verify url={url} />} />
            <Route path="*" element={<AdminHome />} />
          </Routes>
        </main>
      </div>
    </>
  );
}

export default App;
