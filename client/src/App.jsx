import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";

// Lazy-load pages for code-splitting (performance)
const Dashboard = lazy(() => import("./pages/Dashboard"));
const MenuAdmin = lazy(() => import("./pages/MenuAdmin"));
const Orders = lazy(() => import("./pages/Orders"));
const Tables = lazy(() => import("./pages/Tables"));
const UserHome = lazy(() => import("./pages/UserHome"));
const Checkout = lazy(() => import("./pages/Checkout"));

export default function App() {
  return (
    <Router>
      <Layout>
        <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/menu-admin" element={<MenuAdmin />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/tables" element={<Tables />} />
            <Route path="/home" element={<UserHome />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="*" element={<div className="p-8">Page not found</div>} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  );
}
