import { Trophy, Flame, Target } from "lucide-react";

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  color: string;
}

function StatCard({ icon, label, value, color }: StatCardProps) {
  return (
    <div className="bg-card rounded-lg p-4 shadow-sm border border-border">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg ${color}`}>{icon}</div>
        <div>
          <p className="text-2xl">{value}</p>
          <p className="text-sm text-muted-foreground">{label}</p>
        </div>
      </div>
    </div>
  );
}

export function ProgressStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <StatCard
        icon={<Flame className="w-5 h-5 text-orange-500" />}
        label="Day Streak"
        value={7}
        color="bg-orange-100"
      />
      <StatCard
        icon={<Target className="w-5 h-5 text-blue-500" />}
        label="Words Learned"
        value={143}
        color="bg-blue-100"
      />
      <StatCard
        icon={<Trophy className="w-5 h-5 text-yellow-500" />}
        label="Level"
        value="A2"
        color="bg-yellow-100"
      />
    </div>
  );
}
