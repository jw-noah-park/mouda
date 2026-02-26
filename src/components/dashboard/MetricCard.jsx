import {
  ArrowForward,
  TrendingDownRounded,
  TrendingUpRounded,
} from "@mui/icons-material";
import { Box, Button, Chip, Divider, Paper, Stack, Typography } from "@mui/material";

export default function MetricCard({
  title,
  value,
  diff,
  positive,
  cta,
  icon: Icon,
}) {
  return (
    <Paper sx={{ p: 2.5, height: "100%" }}>
      <Stack spacing={3} height="100%">
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="subtitle1" fontWeight={600}>
            {title}
          </Typography>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: "50%",
              bgcolor: "#f7f7f8",
              display: "grid",
              placeItems: "center",
              color: "#333",
            }}
          >
            <Icon />
          </Box>
        </Stack>

        <Stack direction="row" alignItems="center" spacing={1.25} flexWrap="wrap">
          <Typography variant="h4">{value}</Typography>
          <Chip
            size="small"
            icon={positive ? <TrendingUpRounded /> : <TrendingDownRounded />}
            label={diff}
            sx={{
              bgcolor: positive ? "#b7f56a" : "#ff8f82",
              color: "#111",
              "& .MuiChip-icon": { color: "#111" },
            }}
          />
        </Stack>

        <Box sx={{ mt: "auto" }}>
          <Divider sx={{ mb: 1.5 }} />
          <Button
            variant="text"
            endIcon={<ArrowForward />}
            sx={{ px: 0, color: "#111", fontWeight: 700 }}
          >
            {cta}
          </Button>
        </Box>
      </Stack>
    </Paper>
  );
}
