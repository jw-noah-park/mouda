import { Stack } from "@mui/material";
import MetricCard from "./MetricCard";

export default function SummaryCardsColumn({ cards }) {
  return (
    <Stack spacing={2} height="100%">
      {cards.map((card) => (
        <MetricCard key={card.title} {...card} />
      ))}
    </Stack>
  );
}
