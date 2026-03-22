import { CalendarCheck2, HistoryIcon, LibraryBig, TrendingUpIcon } from "lucide-react";
interface StatsConfigProps {
  myLoans: any[];
  reservations: any[];
  stats: {
    readingStreak: number;
  };
}

export const statsConfig = ({ myLoans, reservations, stats }: StatsConfigProps) => [
  {
    id:"loans",
    title: "Current Loans",
    subtitle: "Books you're reading",
    value: myLoans.length,
    icon: <LibraryBig style={{ fontSize: 32, color:"#4F46E5"}} />,
    bgColor: "bg-indigo-100",
    textColor: "text-indigo-600"
  },
  {
    id:"reservations",
    title: "Reservations",
    subtitle: "Books on hold",
    value: reservations?.length || 0,
    icon: <CalendarCheck2 style={{ fontSize: 32, color:"#9333EA"}} />,
    bgColor: "bg-purple-100",
    textColor: "text-purple-600"
  },
  {
    id:"read",
    title: "Books Read",
    subtitle: "This year",
    value: myLoans.length,
    icon: <HistoryIcon style={{ fontSize: 32, color:"#10B981"}} />,
    bgColor: "bg-green-100",
    textColor: "text-green-600"
  },
  {
    id:"streak",
    title: "Day Streak",
    subtitle: "Keep it going!",
    value: stats.readingStreak,
    icon: <TrendingUpIcon style={{ fontSize: 32, color:"#F59E0B"}} />,
    bgColor: "bg-orange-100",
    textColor: "text-orange-600"
  }
]