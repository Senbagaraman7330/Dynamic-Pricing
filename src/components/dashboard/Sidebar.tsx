import { 
  LayoutDashboard, 
  Watch, 
  Package, 
  Settings, 
  TrendingUp, 
  Bell, 
  Store,
  ChevronRight,
  LogOut
} from "lucide-react";
import type { Shop } from "../../types";

const NAVIGATION = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Market Watch", icon: Watch },
  { name: "Inventory", icon: Package },
  { name: "Analytics", icon: TrendingUp },
  { name: "Notifications", icon: Bell },
  { name: "Settings", icon: Settings },
];

interface SidebarProps {
  currentShop: Shop | null;
  activeTab: string;
  onNavigate: (tab: string) => void;
  onLogout?: () => void;
}

export default function Sidebar({ currentShop, activeTab, onNavigate, onLogout }: SidebarProps) {
  return (
    <div className="hidden lg:flex flex-col w-72 h-screen fixed left-0 top-0 border-r border-slate-100 bg-white shadow-sm overflow-y-auto">
      {/* Brand */}
      <div 
        className="px-6 py-8 flex items-center gap-3 cursor-pointer group"
        onClick={() => onNavigate("Dashboard")}
      >
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100 transition-transform group-hover:scale-105 active:scale-95">
          <TrendingUp className="text-white w-6 h-6" />
        </div>
        <span className="text-xl font-black tracking-tight text-slate-800">DynamicPricing</span>
      </div>

      {/* Shop Switcher / Account */}
      <div className="px-4 mb-8">
        <div className="bg-slate-50 p-4 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-slate-100 transition-all border border-transparent hover:border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center border border-emerald-100">
               <Store className="text-emerald-600 w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Active Shop</span>
              <span className="text-sm font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                {currentShop?.name || "Login to Shop"}
              </span>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1">
        {NAVIGATION.map((item) => (
          <button
            key={item.name}
            onClick={() => onNavigate(item.name)}
            className={`
              w-full flex items-center gap-3 px-4 py-3.5 text-sm font-bold rounded-xl transition-all
              ${activeTab === item.name 
                ? "bg-indigo-50 text-indigo-700 shadow-sm shadow-indigo-50/50" 
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"}
            `}
          >
            <item.icon className="w-5 h-5" />
            {item.name}
          </button>
        ))}
      </nav>

      {/* Footer Profile */}
      <div className="p-4 border-t border-slate-50">
        <div className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center ring-2 ring-white shadow-sm overflow-hidden">
             <span className="text-white text-xs font-black">{currentShop?.owner?.charAt(0) || 'A'}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-black text-slate-900 leading-none mb-1">
              {currentShop?.owner || 'Admin'}
            </span>
            <span className="text-xs text-slate-500 font-bold flex items-center gap-1.5 leading-none">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
              Active Now
            </span>
          </div>
          <Settings
            className={`w-5 h-5 ml-auto cursor-pointer transition-colors ${activeTab === 'Settings' ? 'text-indigo-600' : 'text-slate-400 hover:text-indigo-600'}`}
            onClick={() => onNavigate("Settings")}
          />
          <LogOut
            className="w-5 h-5 ml-2 cursor-pointer text-slate-400 hover:text-red-500 transition-colors"
            onClick={onLogout}
          />
        </div>
      </div>
    </div>
  );
}
