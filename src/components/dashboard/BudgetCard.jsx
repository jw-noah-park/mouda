import {
  Box,
  Divider,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  Paper,
  Select,
  Stack,
  Typography,
} from "@mui/material";

export default function BudgetCard({ budgets }) {
  return (
    <Paper sx={{ p: 2.5, height: "100%" }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6">Category Budgets</Typography>
        <Select size="small" value="monthly" sx={{ minWidth: 110, borderRadius: 999 }}>
          <MenuItem value="monthly">Monthly</MenuItem>
          <MenuItem value="weekly">Weekly</MenuItem>
        </Select>
      </Stack>

      <List disablePadding>
        {budgets.map((item, index) => (
          <Box key={item.name}>
            <ListItem disableGutters sx={{ display: "block", py: 1.25 }}>
              <Stack direction="row" justifyContent="space-between" mb={0.75}>
                <ListItemText
                  primary={item.name}
                  secondary={`${item.used}% used`}
                  primaryTypographyProps={{ fontWeight: 700 }}
                  secondaryTypographyProps={{ color: "text.secondary" }}
                  sx={{ m: 0 }}
                />
                <Typography fontWeight={700}>{item.amount}</Typography>
              </Stack>
              <LinearProgress
                variant="determinate"
                value={item.used}
                sx={{
                  height: 10,
                  borderRadius: 999,
                  bgcolor: "#edf0f5",
                  "& .MuiLinearProgress-bar": {
                    borderRadius: 999,
                    bgcolor: item.used >= 80 ? "#ff6b5a" : "#111",
                  },
                }}
              />
            </ListItem>
            {index !== budgets.length - 1 && <Divider />}
          </Box>
        ))}
      </List>

      <Box sx={{ mt: 2.5, p: 2, borderRadius: 3, bgcolor: "#f7f8fa", border: "1px solid #eceef2" }}>
        <Typography variant="body2" color="text.secondary">
          Remaining budget this month
        </Typography>
        <Typography variant="h5" mt={0.5}>
          ₩936,000
        </Typography>
      </Box>
    </Paper>
  );
}
