import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  BarChart3,
  FileText,
  Star,
  Settings,
} from "lucide-react";

const items = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/" },
  { name: "Leads", icon: Users, path: "/leads" },
  { name: "Analytics", icon: BarChart3, path: "/analytics" },
  { name: "Transcripts", icon: FileText, path: "/transcripts" },
  { name: "Reviews", icon: Star, path: "/reviews" },
  { name: "Settings", icon: Settings, path: "/settings" },
];

export default function Sidebar() {
  return (
    <aside className="w-72 bg-slate-900 text-white h-screen fixed left-0 top-0 flex flex-col">

      <div className="p-8 border-b border-slate-800">

        <h1 className="text-2xl font-bold">
          VoiceAI
        </h1>

        <p className="text-slate-400 text-sm mt-1">
          Enterprise Voice Platform
        </p>

      </div>

      <nav className="flex-1 p-4">

        {items.map(({ name, icon: Icon, path }) => (
          <NavLink
            key={name}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-4 py-3 rounded-xl mb-2 transition ${
                isActive
                  ? "bg-indigo-600"
                  : "hover:bg-slate-800"
              }`
            }
          >
            <Icon size={20} />
            {name}
          </NavLink>
        ))}

      </nav>

      <div className="p-6 border-t border-slate-800 text-sm">

        <div className="flex justify-between mb-2">
          <span>Claude AI</span>
          <span className="text-green-400">Online</span>
        </div>

        <div className="flex justify-between mb-2">
          <span>MongoDB</span>
          <span className="text-green-400">Connected</span>
        </div>

        <div className="flex justify-between">
          <span>Vapi</span>
          <span className="text-green-400">Connected</span>
        </div>

      </div>

    </aside>
  );
}