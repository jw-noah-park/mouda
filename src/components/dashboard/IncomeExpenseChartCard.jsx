import { MoreHoriz } from "@mui/icons-material";
import { Box, Chip, IconButton, Paper, Stack, Typography } from "@mui/material";

export default function IncomeExpenseChartCard({ bars }) {
  return (
    <Paper sx={{ p: 2.5, height: "100%" }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6">Monthly Income vs Expense</Typography>
        <IconButton size="small">
          <MoreHoriz />
        </IconButton>
      </Stack>

      <Stack direction="row" spacing={2} mb={2}>
        <Chip label="Income" sx={{ bgcolor: "#111", color: "#fff" }} />
        <Chip label="Expense" variant="outlined" />
      </Stack>

      <Stack direction="row" alignItems="flex-end" spacing={2} sx={{ minHeight: 250 }}>
        {bars.map((item) => (
          <Stack key={item.month} spacing={1} alignItems="center" sx={{ flex: 1 }}>
            <Box
              sx={{
                width: "100%",
                maxWidth: 72,
                height: 180,
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: 0.75,
              }}
            >
              <Box
                sx={{
                  width: "48%",
                  height: `${item.income}%`,
                  minHeight: 18,
                  bgcolor: "#111",
                  borderRadius: 3,
                }}
              />
              <Box
                sx={{
                  width: "48%",
                  height: `${item.expense}%`,
                  minHeight: 12,
                  bgcolor: "#eceef2",
                  border: "1px solid #dcdfe6",
                  borderRadius: 3,
                  backgroundImage:
                    "linear-gradient(135deg, rgba(0,0,0,0.04) 25%, transparent 25%, transparent 50%, rgba(0,0,0,0.04) 50%, rgba(0,0,0,0.04) 75%, transparent 75%, transparent)",
                  backgroundSize: "8px 8px",
                }}
              />
            </Box>
            <Typography variant="body2" color="text.secondary">
              {item.month}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Paper>
  );
}
