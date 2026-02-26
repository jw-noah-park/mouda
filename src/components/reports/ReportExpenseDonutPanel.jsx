import { Box, Chip, Stack, Typography } from "@mui/material";

function formatCad(value) {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function buildConicGradient(items) {
  const total = items.reduce((sum, item) => sum + item.value, 0);
  if (!total) return "conic-gradient(#2b2b2b 0deg 360deg)";
  let start = 0;
  return `conic-gradient(${items
    .map((item) => {
      const angle = (item.value / total) * 360;
      const end = start + angle;
      const segment = `${item.color} ${start}deg ${end}deg`;
      start = end;
      return segment;
    })
    .join(", ")})`;
}

export default function ReportExpenseDonutPanel({ items }) {
  const total = items.reduce((sum, item) => sum + item.value, 0);
  const sorted = [...items].sort((a, b) => b.value - a.value);
  const donut = buildConicGradient(sorted);

  return (
    <Box
      sx={{
        border: "1px solid #e7eaf0",
        borderRadius: 3,
        p: { xs: 2, md: 2.5 },
        bgcolor: "#fff",
      }}
    >
      <Typography variant="h6" sx={{ color: "#111", mb: 2 }}>
        Monthly Budget (FEB 2026)
      </Typography>

      <Stack
        direction={{ xs: "column", lg: "row" }}
        alignItems={{ xs: "center", lg: "flex-start" }}
        justifyContent="space-between"
        gap={3}
      >
        <Stack spacing={1} sx={{ width: "100%", maxWidth: 360 }}>
          {sorted.slice(0, 7).map((item) => {
            const percent = total ? (item.value / total) * 100 : 0;
            return (
              <Stack key={item.label} direction="row" alignItems="center" spacing={1}>
                <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: item.color }} />
                <Typography sx={{ color: "text.secondary", fontSize: 13, flex: 1 }}>
                  {item.label}
                </Typography>
                <Typography sx={{ color: "text.primary", fontSize: 13 }}>
                  {percent.toFixed(1)}%
                </Typography>
              </Stack>
            );
          })}
        </Stack>

        <Box
          sx={{
            width: { xs: 320, md: 420 },
            height: { xs: 320, md: 420 },
            borderRadius: "50%",
            background: donut,
            display: "grid",
            placeItems: "center",
            flexShrink: 0,
            boxShadow: "0 0 0 1px rgba(17,17,17,0.06) inset",
          }}
        >
          <Box
            sx={{
              width: { xs: 272, md: 356 },
              height: { xs: 272, md: 356 },
              borderRadius: "50%",
              bgcolor: "#fff",
              border: "1px solid #eceff4",
              display: "grid",
              placeItems: "center",
              textAlign: "center",
              px: 2,
            }}
          >
            <Box>
              <Typography
                sx={{ color: "#111", fontSize: { xs: 44, md: 60 }, fontWeight: 500, lineHeight: 1 }}
              >
                {total.toFixed(2)}
              </Typography>
              <Typography sx={{ color: "text.secondary", mt: 1 }}>
                Total Expense (CAD)
              </Typography>
              <Chip
                size="small"
                label={formatCad(total)}
                sx={{
                  mt: 1.5,
                  bgcolor: "#f5f7fa",
                  color: "#111",
                  border: "1px solid #e7ebf0",
                }}
              />
            </Box>
          </Box>
        </Box>

        <Stack spacing={1} sx={{ width: "100%", maxWidth: 360 }}>
          {sorted.slice(7).map((item) => {
            const percent = total ? (item.value / total) * 100 : 0;
            return (
              <Stack key={item.label} direction="row" alignItems="center" spacing={1}>
                <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: item.color }} />
                <Typography sx={{ color: "text.secondary", fontSize: 13, flex: 1 }}>
                  {item.label}
                </Typography>
                <Typography sx={{ color: "text.primary", fontSize: 13 }}>
                  {percent.toFixed(1)}%
                </Typography>
              </Stack>
            );
          })}
        </Stack>
      </Stack>

      <Stack
        direction="row"
        flexWrap="wrap"
        useFlexGap
        spacing={2}
        sx={{ mt: 2.5, color: "text.secondary", rowGap: 1 }}
      >
        {sorted.map((item) => (
          <Stack key={`legend-${item.label}`} direction="row" spacing={0.8} alignItems="center">
            <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: item.color }} />
            <Typography variant="caption" sx={{ color: "inherit" }}>
              {item.label}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Box>
  );
}
