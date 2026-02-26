import { ArrowForward, MoreHoriz } from "@mui/icons-material";
import {
  Box,
  Button,
  Chip,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

function statusChipStyle(status) {
  if (status === "Income") return { bgcolor: "#dbf5e3", color: "#223" };
  if (status === "Recurring") return { bgcolor: "#ffe8cf", color: "#223" };
  return { bgcolor: "#e8efff", color: "#223" };
}

export default function TransactionsTableCard({ rows }) {
  return (
    <Paper sx={{ p: 0, overflow: "hidden" }}>
      <Box sx={{ p: 2.5 }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          alignItems={{ xs: "flex-start", md: "center" }}
          justifyContent="space-between"
          gap={2}
        >
          <Box>
            <Typography variant="h6">Recent Transactions</Typography>
            <Typography color="text.secondary">
              Quickly review income and expense entries and manage categorization status.
            </Typography>
          </Box>
          <Button variant="outlined" endIcon={<ArrowForward />} color="inherit">
            View all
          </Button>
        </Stack>
      </Box>

      <Box sx={{ overflowX: "auto" }}>
        <Table sx={{ minWidth: 760 }}>
          <TableHead>
            <TableRow>
              <TableCell>Transaction ID</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Note</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Payment Method</TableCell>
              <TableCell align="right">Amount</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="center">Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((tx) => {
              const isIncome = tx.amount.startsWith("+");
              return (
                <TableRow key={tx.id} hover>
                  <TableCell sx={{ fontWeight: 700 }}>{tx.id}</TableCell>
                  <TableCell>{tx.category}</TableCell>
                  <TableCell>{tx.note}</TableCell>
                  <TableCell>{tx.date}</TableCell>
                  <TableCell>{tx.payment}</TableCell>
                  <TableCell
                    align="right"
                    sx={{ fontWeight: 700, color: isIncome ? "#0b7a30" : "#111" }}
                  >
                    {tx.amount}
                  </TableCell>
                  <TableCell>
                    <Chip size="small" label={tx.status} sx={statusChipStyle(tx.status)} />
                  </TableCell>
                  <TableCell align="center">
                    <IconButton size="small">
                      <MoreHoriz fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Box>
    </Paper>
  );
}
