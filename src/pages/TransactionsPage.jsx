import { Alert, Box, Paper, Stack, Typography } from "@mui/material";
import AppNavBar from "../components/layout/AppNavBar";
import ReportBudgetTable from "../components/reports/ReportBudgetTable";
import { reportBudgetRows } from "../data/dashboardMock";
import { isSupabaseConfigured } from "../lib/supabase";

export default function TransactionsPage({ navItems, activeNavKey, onNavigate }) {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", p: { xs: 1.5, md: 2.5 } }}>
      <Paper sx={{ p: { xs: 1.5, md: 2.5 }, bgcolor: "#f8f9fb" }}>
        <AppNavBar items={navItems} activeKey={activeNavKey} onNavigate={onNavigate} />

        {!isSupabaseConfigured && (
          <Alert severity="info" sx={{ mb: 2.5, borderRadius: 3 }}>
            Supabase is not configured yet. Add `VITE_SUPABASE_URL` and
            `VITE_SUPABASE_ANON_KEY` to your `.env` file to connect real data later.
          </Alert>
        )}

        <Paper sx={{ p: { xs: 1.5, md: 2.5 } }}>
          <Stack spacing={2}>
            <Box>
              <Typography variant="h4" sx={{ mb: 0.75 }}>
                Transactions Ledger (FEB 2026)
              </Typography>
              <Typography color="text.secondary">
                Planned vs actual entries, notes, and car expense amounts in CAD.
              </Typography>
            </Box>

            <ReportBudgetTable rows={reportBudgetRows} />
          </Stack>
        </Paper>
      </Paper>
    </Box>
  );
}
