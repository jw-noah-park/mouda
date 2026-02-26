import { Box, Chip, Divider, MenuItem, Paper, Select, Stack, Typography } from "@mui/material";

function formatCurrency(value, currency = "KRW") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

function buildConicGradient(items) {
  const total = items.reduce((sum, item) => sum + item.value, 0);
  if (!total) return "conic-gradient(#eee 0deg 360deg)";

  let start = 0;
  const segments = items.map((item) => {
    const angle = (item.value / total) * 360;
    const end = start + angle;
    const segment = `${item.color} ${start}deg ${end}deg`;
    start = end;
    return segment;
  });

  return `conic-gradient(${segments.join(", ")})`;
}

export default function CategoryDonutCard({
  items,
  currency = "KRW",
  title = "Expense Category Share",
  compact = false,
  ringThickness = "regular",
}) {
  const total = items.reduce((sum, item) => sum + item.value, 0);
  const donutBackground = buildConicGradient(items);
  const topItems = items
    .map((item) => ({
      ...item,
      percent: total ? (item.value / total) * 100 : 0,
    }))
    .sort((a, b) => b.value - a.value);

  const donutSize = compact ? { xs: 220, md: 250 } : { xs: 280, md: 330 };
  const innerSize =
    ringThickness === "thin"
      ? compact
        ? { xs: 178, md: 202 }
        : { xs: 236, md: 278 }
      : compact
        ? { xs: 134, md: 154 }
        : { xs: 168, md: 198 };

  return (
    <Paper sx={{ p: 2.5, height: "100%" }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6">{title}</Typography>
        <Select size="small" value="monthly" sx={{ minWidth: 110, borderRadius: 999 }}>
          <MenuItem value="monthly">Monthly</MenuItem>
          <MenuItem value="weekly">Weekly</MenuItem>
        </Select>
      </Stack>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: compact ? "1fr" : { xs: "1fr", xl: "1.05fr 1fr" },
          gap: 2.5,
          alignItems: "start",
        }}
      >
        <Stack sx={{ alignItems: "center", justifyContent: "center", py: 1 }}>
          <Box
            sx={{
              width: donutSize,
              height: donutSize,
              borderRadius: "50%",
              background: donutBackground,
              display: "grid",
              placeItems: "center",
              position: "relative",
              boxShadow: "inset 0 0 0 1px rgba(17,17,17,0.04)",
            }}
          >
            <Box
              sx={{
                width: innerSize,
                height: innerSize,
                borderRadius: "50%",
                bgcolor: "#fff",
                display: "grid",
                placeItems: "center",
                textAlign: "center",
                p: 2,
                border: "1px solid #eef0f4",
              }}
            >
              <Box>
                <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 1 }}>
                  TOTAL EXPENSE
                </Typography>
                <Typography variant="h4" sx={{ lineHeight: 1.1 }}>
                  {formatCurrency(total, currency)}
                </Typography>
                <Chip
                  size="small"
                  label="+4.5%"
                  sx={{ mt: 1, bgcolor: "#b7f56a", color: "#111", fontWeight: 700 }}
                />
              </Box>
            </Box>
          </Box>
        </Stack>

        {!compact && (
          <Stack spacing={1} sx={{ maxHeight: 360, overflowY: "auto", pr: 0.5 }}>
          {topItems.map((item, index) => (
            <Box key={item.label}>
              <Stack direction="row" spacing={1.25} alignItems="center" py={0.35}>
                <Box
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    bgcolor: item.color,
                    flexShrink: 0,
                  }}
                />
                <Box sx={{ minWidth: 0, flex: 1 }}>
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: 600,
                      lineHeight: 1.2,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                    title={item.label}
                  >
                    {item.label}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {formatCurrency(item.value, currency)}
                  </Typography>
                </Box>
                <Typography variant="body2" fontWeight={700}>
                  {item.percent.toFixed(1)}%
                </Typography>
              </Stack>
              {index !== topItems.length - 1 && <Divider />}
            </Box>
          ))}
          </Stack>
        )}
      </Box>
    </Paper>
  );
}
