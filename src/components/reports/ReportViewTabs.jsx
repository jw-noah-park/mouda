import { Button, Stack } from "@mui/material";

export default function ReportViewTabs({ tabs, activeTab, onChange }) {
  return (
    <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
      {tabs.map((tab) => {
        const active = tab.key === activeTab;
        return (
          <Button
            key={tab.key}
            onClick={() => onChange?.(tab.key)}
            variant={active ? "contained" : "text"}
            color="inherit"
            sx={{
              borderRadius: 999,
              px: 1.6,
              py: 0.7,
              color: active ? "#111" : "text.secondary",
              bgcolor: active ? "#eef1f5" : "transparent",
              border: "1px solid #e4e7ec",
              "&:hover": {
                bgcolor: active ? "#eef1f5" : "#f6f7f9",
              },
            }}
          >
            {tab.label}
          </Button>
        );
      })}
    </Stack>
  );
}
