import { BookOpen, CheckCircle2, Lock } from "lucide-react";

interface LessonCardProps {
  title: string;
  description: string;
  progress: number;
  isLocked?: boolean;
  icon: string;
  onClick?: () => void;
}

export function LessonCard({
  title,
  description,
  progress,
  isLocked,
  icon,
  onClick,
}: LessonCardProps) {
  return (
    <div
      onClick={!isLocked ? onClick : undefined}
      className={`bg-card rounded-lg p-4 shadow-sm border border-border transition-all ${
        isLocked
          ? "opacity-60"
          : "hover:shadow-md cursor-pointer hover:-translate-y-1"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className={`text-3xl ${isLocked ? "grayscale" : ""}`}>{icon}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="truncate">{title}</h3>
            {isLocked && (
              <Lock className="w-4 h-4 text-muted-foreground shrink-0" />
            )}
            {!isLocked && progress === 100 && (
              <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
            )}
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {description}
          </p>
          {!isLocked && (
            <div className="mt-3">
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                <span>Progress</span>
                <span>{progress}%</span>
              </div>
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-linear-to-r from-blue-500 to-blue-600 transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
