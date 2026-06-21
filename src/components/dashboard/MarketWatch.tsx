import type { MarketAlert } from "../../types";
import { 
  BellRing, 
  MapPin, 
  ArrowUpRight, 
  Check, 
  X,
  History,
  Info,
  Store
} from "lucide-react";

interface MarketWatchProps {
  alerts: MarketAlert[];
  onApply: (alertId: string) => void;
  onDismiss: (alertId: string) => void;
}

export default function MarketWatch({ alerts, onApply, onDismiss }: MarketWatchProps) {
  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden h-full flex flex-col">
      <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
            <BellRing className="text-indigo-600 w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Live Market Feed</h2>
            <p className="text-sm font-medium text-slate-500">Real-time competitor analysis</p>
          </div>
        </div>
        <div className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-full animate-pulse tracking-wide">
          LIVE MONITORING
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[600px] scrollbar-hide">
        {alerts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-slate-400">
            <Info className="w-12 h-12 mb-3 stroke-[1.5]" />
            <p className="font-medium">No alerts today</p>
          </div>
        ) : (
          alerts.map((alert) => (
            <div 
              key={alert.id}
              className={`
                p-5 rounded-2xl border transition-all duration-300
                ${alert.isApplied 
                  ? "bg-slate-50 border-slate-100 opacity-60 pointer-events-none" 
                  : "bg-white border-slate-200 hover:border-indigo-200 hover:shadow-md hover:shadow-indigo-50/50 group"}
              `}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white rounded-xl border border-slate-100 flex items-center justify-center shadow-sm overflow-hidden">
                     {/* Simulating product icon/image */}
                     <span className="text-xs font-bold text-indigo-500">{alert.productName.slice(0, 2).toUpperCase()}</span>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 leading-none mb-1.5">{alert.productName}</h3>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-emerald-500" /> {alert.location}
                      </span>
                      <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                      <span className="text-slate-400 flex items-center gap-1">
                        <History className="w-3 h-3" /> {alert.timestamp}
                      </span>
                    </div>
                  </div>
                </div>
                {!alert.isApplied && (
                  <div className="flex items-center bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-lg text-xs font-bold tracking-tight">
                    <ArrowUpRight className="w-3.5 h-3.5 mr-1" />
                    PRICE SURGE
                  </div>
                )}
              </div>

              <div className="bg-slate-50 rounded-xl p-4 flex items-center justify-between mb-5 border border-slate-100">
                <div className="flex flex-col">
                  <span className="text-[10px] items-center gap-1 text-slate-500 uppercase font-bold tracking-widest flex">
                    <Store className="w-3 h-3" /> Competitor: {alert.shopName}
                  </span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-slate-400 line-through text-xs font-medium">₹{alert.oldPrice}</span>
                    <span className="text-lg font-black text-rose-600">₹{alert.newPrice}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[10px] text-indigo-500 uppercase font-bold tracking-widest mb-1">Impact Check</span>
                  <span className="text-sm font-bold text-indigo-900 bg-indigo-100/50 px-2 py-0.5 rounded-md">High Priority</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => onApply(alert.id)}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl text-sm transition-all shadow-md shadow-indigo-100 flex items-center justify-center gap-2 group-hover:scale-[1.02] active:scale-95"
                >
                  <Check className="w-4 h-4" /> Update My Price
                </button>
                <button 
                  onClick={() => onDismiss(alert.id)}
                  className="w-12 h-12 flex items-center justify-center border border-slate-200 text-slate-400 hover:bg-slate-50 hover:text-slate-600 rounded-xl transition-all active:scale-95"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      
      <div className="p-4 border-t border-slate-50 bg-slate-50/20">
        <button className="w-full text-center py-2 text-xs font-bold text-indigo-600 hover:underline">
          VIEW ALL MARKET REPORTS
        </button>
      </div>
    </div>
  );
}

