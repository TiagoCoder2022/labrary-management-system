const colorMap: Record<string, string> = {
  success: "bg-green-100 text-green-800",
  error:   "bg-red-100 text-red-800",
  warning: "bg-yellow-100 text-yellow-800",
  info:    "bg-blue-100 text-blue-800",
  default: "bg-gray-100 text-gray-800",
}

interface ChipProps {
  label: string;
  color?: "success" | "error" | "warning" | "info" | "default";
}

function Chip({ label, color = "default" }: ChipProps) {
  return (
    <div className={`px-3 bg-gray-300 py-1 rounded-full text-sm font-medium ${colorMap[color]}`}>
      {label}
    </div>
  )
}

export { Chip }