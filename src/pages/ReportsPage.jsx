import { Alert, Box, Paper, Stack, Typography } from "@mui/material";
import { useState } from "react";
import AppNavBar from "../components/layout/AppNavBar";
import ReportExpenseDonutPanel from "../components/reports/ReportExpenseDonutPanel";
import ReportViewTabs from "../components/reports/ReportViewTabs";
import { reportExpenseCategories, reportViewTabs } from "../data/dashboardMock";
import { isSupabaseConfigured } from "../lib/supabase";

export default function ReportsPage({ navItems, activeNavKey, onNavigate }) {
  const [activeTab, setActiveTab] = useState("expense");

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

        <Paper
          sx={{
            p: { xs: 1.5, md: 2.5 },
            bgcolor: "#f8f9fb",
            borderColor: "#e8eaee",
          }}
        >
          <Stack spacing={2}>
            <Stack
              direction={{ xs: "column", md: "row" }}
              justifyContent="space-between"
              alignItems={{ xs: "flex-start", md: "center" }}
              gap={1.5}
            >
              <Box>
                <Typography variant="h4" sx={{ color: "#111", mb: 0.75 }}>
                  Monthly Budget (FEB 2026)
                </Typography>
                <Typography sx={{ color: "text.secondary" }}>
                  CAD-based expense report view inspired by your reference layout.
                </Typography>
              </Box>
              <ReportViewTabs tabs={reportViewTabs} activeTab={activeTab} onChange={setActiveTab} />
            </Stack>

            {activeTab === "expense" && <ReportExpenseDonutPanel items={reportExpenseCategories} />}
          </Stack>
        </Paper>
      </Paper>
    </Box>
  );
}
