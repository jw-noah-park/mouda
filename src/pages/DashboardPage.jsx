import { Alert, Box, Paper } from "@mui/material";
import BudgetCard from "../components/dashboard/BudgetCard";
import CategoryDonutCard from "../components/dashboard/CategoryDonutCard";
import IncomeExpenseChartCard from "../components/dashboard/IncomeExpenseChartCard";
import SummaryCardsColumn from "../components/dashboard/SummaryCardsColumn";
import TransactionsTableCard from "../components/dashboard/TransactionsTableCard";
import AppNavBar from "../components/layout/AppNavBar";
import DashboardHeader from "../components/layout/DashboardHeader";
import {
  budgets,
  dashboardCategoryBreakdown,
  monthlyBars,
  recentTransactions,
  summaryCards,
} from "../data/dashboardMock";
import { isSupabaseConfigured } from "../lib/supabase";

export default function DashboardPage({ navItems, activeNavKey, onNavigate }) {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", p: { xs: 1.5, md: 2.5 } }}>
      <Paper sx={{ p: { xs: 1.5, md: 2.5 }, bgcolor: "#f8f9fb" }}>
        <AppNavBar items={navItems} activeKey={activeNavKey} onNavigate={onNavigate} />

        {!isSupabaseConfigured && (
          <Alert severity="info" sx={{ mb: 2.5, borderRadius: 3 }}>
            Supabase is not configured yet. Add `VITE_SUPABASE_URL` and
            `VITE_SUPABASE_ANON_KEY` to your `.env` file to start connecting real data.
          </Alert>
        )}

        <Paper sx={{ p: { xs: 1.5, md: 2.5 } }}>
          <DashboardHeader />

          <Box
            sx={{
              display: "grid",
              gap: 2,
              gridTemplateColumns: { xs: "1fr", lg: "1.05fr 1.55fr 1.75fr" },
              alignItems: "stretch",
            }}
          >
            <SummaryCardsColumn cards={summaryCards} />
            <IncomeExpenseChartCard bars={monthlyBars} />
            <CategoryDonutCard
              items={dashboardCategoryBreakdown}
              currency="CAD"
              title="Expense Mix"
              compact
              ringThickness="thin"
            />

            <Box sx={{ gridColumn: { xs: "1 / -1", lg: "1 / span 2" } }}>
              <TransactionsTableCard rows={recentTransactions} />
            </Box>
            <BudgetCard budgets={budgets} />
          </Box>
        </Paper>
      </Paper>
    </Box>
  );
}
