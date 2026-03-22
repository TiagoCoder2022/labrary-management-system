import { Chip } from "../../components/ui/chip";

type ChipColor = "success" | "error" | "warning" | "info" | "default";

interface GetStatusChipProps {
  status: string;
}

const GetStatusChip = ({ status }: GetStatusChipProps) => {
  const configs: Record<string, { label: string; color: ChipColor }> = {
    ACTIVE:  { label: "Active",           color: "success" },
    OVERDUE: { label: "Overdue",          color: "error"   },
    PENDING: { label: "Pending",          color: "warning" },
    READY:   { label: "Ready for Pickup", color: "info"    },
  };

  const config = configs[status] || { label: status, color: "default" as ChipColor };
  return <Chip label={config.label} color={config.color} />;
}

export default GetStatusChip;