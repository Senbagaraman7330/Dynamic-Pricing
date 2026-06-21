import { 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";

interface TopStatsProps {
  totalProducts: number;
  totalMarketValue: number;
  competitivenessScore: number;
  activeCustomers: number;
}

export default function TopStats({ totalProducts, totalMarketValue, competitivenessScore, activeCustomers }: TopStatsProps) {
  const stats = [
    { name: "Market Revenue", value: `₹${totalMarketValue.toLocaleString()}`, change: "+12.5%", trend: "up", icon: TrendingUp, color: "indigo", progress: 65 },
    { name: "Active Reach", value: activeCustomers.toLocaleString(), change: "+3.2%", trend: "up", icon: Users, color: "emerald", progress: 45 },
    { name: "Total Products", value: totalProducts.toString(), change: "+6", trend: "up", icon: ShoppingBag, color: "blue", progress: 85 },
    { name: "Competitiveness", value: `${competitivenessScore}%`, change: "-2.1%", trend: "down", icon: AlertTriangle, color: "amber", progress: competitivenessScore },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((item) => (
        <div 
          key={item.name} 
          className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-indigo-50/50 transition-all duration-300 group cursor-pointer"
        >
          <div className="flex items-center justify-between mb-5">
            <div className={`
              w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 duration-500
              ${item.color === 'indigo' ? 'bg-indigo-50 text-indigo-600' : 
                item.color === 'emerald' ? 'bg-emerald-50 text-emerald-600' :
                item.color === 'blue' ? 'bg-blue-50 text-blue-600' :
                'bg-amber-50 text-amber-600'}
            `}>
              <item.icon className="w-7 h-7" />
            </div>
            <div className={`
              flex items-center px-3 py-1.5 rounded-full text-xs font-black
              ${item.trend === 'up' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}
            `}>
              {item.trend === 'up' ? <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> : <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" />}
              {item.change}
            </div>
          </div>
          <div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">{item.name}</p>
            <h3 className="text-3xl font-black text-slate-900 tracking-tighter">{item.value}</h3>
          </div>
          <div className="mt-5 w-full bg-slate-50 h-1.5 rounded-full overflow-hidden">
             <div 
              className={`h-full rounded-full ${
                item.color === 'indigo' ? 'bg-indigo-500' : 
                item.color === 'emerald' ? 'bg-emerald-500' :
                item.color === 'blue' ? 'bg-blue-500' :
                'bg-amber-500'
              }`}
              style={{ width: `${item.progress}%` }}
             />
          </div>
        </div>
      ))}
    </div>
  );
}
