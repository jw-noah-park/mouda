import { DownloadOutlined, Search } from "@mui/icons-material";
import {
  Button,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

export default function DashboardHeader() {
  return (
    <Stack
      direction={{ xs: "column", lg: "row" }}
      justifyContent="space-between"
      alignItems={{ xs: "flex-start", lg: "center" }}
      gap={2}
      mb={2.5}
    >
      <Typography variant="h5">Budget Dashboard</Typography>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        gap={1.25}
        width={{ xs: "100%", lg: "auto" }}
      >
        <TextField
          size="small"
          placeholder="Search transactions..."
          sx={{ minWidth: { sm: 260 } }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
        />
        <Button variant="outlined" color="inherit" startIcon={<DownloadOutlined />}>
          Export CSV
        </Button>
        <Button variant="outlined" color="inherit" startIcon={<DownloadOutlined />}>
          Download Report
        </Button>
      </Stack>
    </Stack>
  );
}
