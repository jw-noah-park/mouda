import { useState } from "react";
import DashboardPage from "./pages/DashboardPage";
import ReportsPage from "./pages/ReportsPage";
import TransactionsPage from "./pages/TransactionsPage";
import { navItems } from "./data/dashboardMock";

export default function App() {
  const [activeNavKey, setActiveNavKey] = useState("dashboard");

  const handleNavigate = (key) => {
    if (["dashboard", "transactions", "reports"].includes(key)) setActiveNavKey(key);
  };

  if (activeNavKey === "transactions") {
    return (
      <TransactionsPage
        navItems={navItems}
        activeNavKey={activeNavKey}
        onNavigate={handleNavigate}
      />
    );
  }

  if (activeNavKey === "reports") {
    return (
      <ReportsPage navItems={navItems} activeNavKey={activeNavKey} onNavigate={handleNavigate} />
    );
  }

  return <DashboardPage navItems={navItems} activeNavKey={activeNavKey} onNavigate={handleNavigate} />;
}
