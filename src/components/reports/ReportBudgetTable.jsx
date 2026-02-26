import { Box, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material";

function formatCad(value) {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function formatCompact(value) {
  return new Intl.NumberFormat("en-CA", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value);
}

export default function ReportBudgetTable({ rows }) {
  return (
    <Box
      sx={{
        borderRadius: 3,
        border: "1px solid #e7eaf0",
        bgcolor: "#fff",
        overflow: "hidden",
      }}
    >
      <Box sx={{ overflowX: "auto" }}>
        <Table sx={{ minWidth: 1240 }}>
          <TableHead>
            <TableRow>
              {[
                "Name",
                "Planned (CAD)",
                "Actual",
                "Difference",
                "Notes",
                "Car Expense",
                "Date",
              ].map((header) => (
                <TableCell
                  key={header}
                  sx={{
                    color: "text.secondary",
                    borderColor: "#eceff3",
                    bgcolor: "#fafbfd",
                    fontWeight: 700,
                  }}
                >
                  {header}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => {
              const diff = row.plannedCad - row.actualCad;
              const incomeRow = row.kind === "income";
              return (
                <TableRow key={`${row.name}-${row.date}`} hover>
                  <TableCell
                    sx={{
                      color: "#111",
                      borderColor: "#edf0f4",
                      fontWeight: 700,
                      whiteSpace: "nowrap",
                    }}
                  >
                    <Typography component="span" sx={{ color: "rgba(17,17,17,0.35)", mr: 1 }}>
                      {incomeRow ? "+" : "−"}
                    </Typography>
                    {row.name}
                  </TableCell>
                  <TableCell sx={{ color: "#111", borderColor: "#edf0f4" }}>
                    {formatCompact(row.plannedCad)}
                  </TableCell>
                  <TableCell sx={{ color: "#111", borderColor: "#edf0f4" }}>
                    {formatCompact(row.actualCad)}
                  </TableCell>
                  <TableCell
                    sx={{
                      color: diff === 0 ? "text.primary" : diff > 0 ? "#138a55" : "#d64545",
                      borderColor: "#edf0f4",
                    }}
                  >
                    {formatCompact(diff)}
                  </TableCell>
                  <TableCell
                    sx={{
                      color: "text.primary",
                      borderColor: "#edf0f4",
                      maxWidth: 520,
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                      title={row.notes}
                    >
                      {row.notes || "—"}
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ color: "#111", borderColor: "#edf0f4" }}>
                    {formatCad(row.carExpenseCad)}
                  </TableCell>
                  <TableCell sx={{ color: "text.secondary", borderColor: "#edf0f4" }}>
                    {row.date}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Box>
    </Box>
  );
}
