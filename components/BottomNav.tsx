import { Home, BookOpen, Award, User } from "lucide-react";

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  isActive?: boolean;
  onClick?: () => void;
}

function NavItem({ icon, label, isActive, onClick }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1 py-2 px-3 rounded-lg transition-colors ${
        isActive
          ? "text-blue-600"
          : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {icon}
      <span className="text-xs">{label}</span>
    </button>
  );
}

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-lg md:hidden z-50">
      <div className="flex justify-around items-center py-2 px-4 max-w-lg mx-auto">
        <NavItem icon={<Home className="w-5 h-5" />} label="Home" isActive />
        <NavItem icon={<BookOpen className="w-5 h-5" />} label="Lessons" />
        <NavItem icon={<Award className="w-5 h-5" />} label="Practice" />
        <NavItem icon={<User className="w-5 h-5" />} label="Profile" />
      </div>
    </nav>
  );
}
