import { Avatar, Box, Button, Paper, Stack, Typography } from "@mui/material";

export default function AppNavBar({ items, activeKey, onNavigate }) {
  return (
    <Paper sx={{ p: 2.5, mb: 2.5 }}>
      <Stack
        direction={{ xs: "column", lg: "row" }}
        alignItems={{ xs: "flex-start", lg: "center" }}
        justifyContent="space-between"
        gap={2}
      >
        <Stack direction={{ xs: "column", md: "row" }} gap={2} width="100%">
          <Stack direction="row" alignItems="center" spacing={1.5} minWidth={180}>
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: "50%",
                bgcolor: "#111",
                color: "#fff",
                display: "grid",
                placeItems: "center",
                fontWeight: 700,
              }}
            >
              M
            </Box>
            <Typography variant="h6">Mouda</Typography>
          </Stack>

          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ rowGap: 1 }}>
            {items.map((item) => {
              const Icon = item.icon;
              const isActive = item.key === activeKey;
              return (
                <Button
                  key={item.label}
                  startIcon={<Icon fontSize="small" />}
                  variant={isActive ? "contained" : "text"}
                  color={isActive ? "primary" : "inherit"}
                  onClick={() => onNavigate?.(item.key)}
                  sx={{
                    px: 2,
                    py: 1,
                    bgcolor: isActive ? "#111" : "transparent",
                    color: isActive ? "#fff" : "text.primary",
                    border: isActive ? "1px solid #111" : "1px solid transparent",
                    "&:hover": {
                      bgcolor: isActive ? "#111" : "#f4f5f7",
                    },
                  }}
                >
                  {item.label}
                </Button>
              );
            })}
          </Stack>
        </Stack>

        <Stack direction="row" alignItems="center" spacing={1.5}>
          <Avatar sx={{ bgcolor: "#dce6f8", color: "#213547" }}>N</Avatar>
          <Box>
            <Typography fontWeight={700} lineHeight={1.1}>
              Noah
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Personal Budget
            </Typography>
          </Box>
        </Stack>
      </Stack>
    </Paper>
  );
}
