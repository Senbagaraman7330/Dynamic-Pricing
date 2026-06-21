import { useState } from "react";
import type { Shop, MarketAlert, Product } from "./types";
import { FULL_PRODUCTS } from "./mockData";
import Sidebar from "./components/dashboard/Sidebar";
import TopStats from "./components/dashboard/TopStats";
import MarketWatch from "./components/dashboard/MarketWatch";
import ProductInventory from "./components/dashboard/ProductInventory";
import LoginPage from "./components/auth/LoginPage";
import { 
  Bell, 
  Search, 
  HelpCircle,
  TrendingUp,
  Store,
  MapPin,
  CheckCircle2
} from "lucide-react";

const INITIAL_SHOPS: Shop[] = [
  { id: "s1", name: "Metro Tech Hub", owner: "Alex John", location: "Downtown Central" },
  { id: "s2", name: "Elite Electronics", owner: "Sarah Chen", location: "North Park Avenue" },
  { id: "s3", name: "Global Gadgets", owner: "Mike Ross", location: "South Trade Zone" },
];


const MOCK_ALERTS: MarketAlert[] = [
  { 
    id: "a1", 
    productName: "Smart Watch Series 7 (Clone)", 
    shopName: "Global Gadgets", 
    location: "South Trade Zone", 
    oldPrice: 2200, 
    newPrice: 2450, 
    timestamp: "2 mins ago", 
    isApplied: false 
  },
  { 
    id: "a2", 
    productName: "High-Speed USB-C Cable 2m", 
    shopName: "Elite Electronics", 
    location: "North Park Avenue", 
    oldPrice: 450, 
    newPrice: 520, 
    timestamp: "15 mins ago", 
    isApplied: false 
  },
];

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [, setUser] = useState<{name: string} | null>(null);
  const [currentShop, setCurrentShop] = useState<Shop>(INITIAL_SHOPS[0]);
  const [products, setProducts] = useState<Product[]>(FULL_PRODUCTS);
  const [alerts, setAlerts] = useState<MarketAlert[]>(MOCK_ALERTS);
  const [notification, setNotification] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [searchQuery, setSearchQuery] = useState("");

  const handleLogin = (name: string) => {
    setUser({ name });
    setIsAuthenticated(true);
    setCurrentShop(prev => ({ ...prev, owner: name }));
    setNotification(`Welcome back, ${name}!`);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setSearchQuery("");
    setActiveTab("Dashboard");
  };

  const handleApplyAlert = (alertId: string) => {
    const alert = alerts.find(a => a.id === alertId);
    if (!alert) return;

    // Update product price
    setProducts(prev => prev.map(p => 
      p.name === alert.productName 
        ? { ...p, myPrice: alert.newPrice, status: 'stable' as const } 
        : p
    ));

    // Mark alert as applied
    setAlerts(prev => prev.map(a => 
      a.id === alertId ? { ...a, isApplied: true } : a
    ));

    // Show success notification
    setNotification(`Successfully updated ${alert.productName} price to ₹${alert.newPrice}`);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleUpdateProduct = (productId: string, updates: Partial<Product>) => {
    setProducts(prev => prev.map(p => 
      p.id === productId ? { ...p, ...updates } : p
    ));
    setNotification(`Updated ${products.find(p => p.id === productId)?.name} successfully`);
    setTimeout(() => setNotification(null), 2000);
  };

  const handleBulkUpdate = () => {
    setProducts(prev => prev.map(p => ({
      ...p,
      myPrice: p.recommendedPrice,
      status: 'stable' as const
    })));
    setNotification("All 146 products synced to market recommendations!");
    setTimeout(() => setNotification(null), 4000);
  };

  // Dynamic Stat Calculations
  const totalMarketValue = products.reduce((acc, p) => acc + (p.myPrice * 45), 0);
  const competitivenessScore = products.length > 0 
    ? Math.round((products.filter(p => p.myPrice <= p.recommendedPrice).length / products.length) * 100)
    : 100;
  const activeCustomers = products.length * 125;

  const handleDismissAlert = (alertId: string) => {
    setAlerts(prev => prev.filter(a => a.id !== alertId));
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#FDFDFF] font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
      {/* Sidebar */}
      <Sidebar 
        currentShop={currentShop} 
        activeTab={activeTab}
        onNavigate={setActiveTab}
        onLogout={handleLogout}
      />

      {/* Logo Area (Small screens only) */}
      <div 
        className="lg:hidden h-16 border-b border-slate-100 bg-white flex items-center px-6 sticky top-0 z-40 cursor-pointer active:bg-slate-50 transition-colors"
        onClick={() => setActiveTab("Dashboard")}
      >
        <TrendingUp className="text-indigo-600 w-6 h-6 mr-3" />
        <span className="text-xl font-black text-slate-800 tracking-tight">DynamicPricing</span>
      </div>

      {/* Main Content */}
      <main className="lg:pl-72 flex flex-col min-h-screen">
        
        {/* Top Header */}
        <header className="h-20 border-b border-slate-100 bg-white/80 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between px-10">
          <div className="flex items-center gap-10">
            <h1 className="text-xl font-black text-slate-800 tracking-tight">{activeTab}</h1>
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-emerald-50 rounded-lg">
               <Store className="w-4 h-4 text-emerald-600" />
               <span className="text-xs font-black text-emerald-700 uppercase tracking-widest">{currentShop.location}</span>
               <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full ml-1"></span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative group hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Global Market Search..." 
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeTab === "Dashboard") setActiveTab("Inventory");
                }}
                className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-100 focus:bg-white w-64 transition-all"
              />
            </div>
            
            <div className="flex items-center gap-3">
              <div 
                className="relative cursor-pointer hover:bg-slate-50 p-2 rounded-xl transition-all"
                onClick={() => setActiveTab("Notifications")}
              >
                <Bell className="w-5 h-5 text-slate-600" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
              </div>
              <div 
                className="cursor-pointer hover:bg-slate-50 p-2 rounded-xl transition-all"
                onClick={() => {
                  setNotification("Accessing user support documentation...");
                  setTimeout(() => setNotification(null), 2000);
                }}
              >
                <HelpCircle className="w-5 h-5 text-slate-600" />
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div key={activeTab} className="p-10 space-y-8 animate-in fade-in zoom-in-95 duration-500">
          
          {activeTab === "Dashboard" && (
            <>
              {/* Welcome Section */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                     <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 text-[10px] font-black rounded-md uppercase tracking-wider">AI Powered</span>
                     <span className="text-slate-400 text-xs font-bold uppercase tracking-widest leading-none">• Current Status: Optimized</span>
                  </div>
                  <h2 className="text-4xl font-black text-slate-900 tracking-tighter leading-none mb-1">
                     Welcome back, {currentShop.owner?.split(' ')[0] || 'User'} 👋
                  </h2>
                  <p className="text-slate-500 font-medium text-lg">Your shop <span className="text-indigo-600 font-bold">"{currentShop.name}"</span> is currently leading in the {currentShop.location} area.</p>
                </div>
                <div className="flex gap-4">
                   <div className="flex flex-col items-end">
                      <span className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1 text-right">Market Health</span>
                      <div className="flex items-center gap-2">
                         <TrendingUp className="text-emerald-500 w-5 h-5" />
                         <span className="text-2xl font-black text-slate-900 leading-none tracking-tight">+8.4%</span>
                      </div>
                   </div>
                   <div className="w-[1px] h-12 bg-slate-100"></div>
                   <div className="flex flex-col items-end">
                      <span className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1 text-right">System Uptime</span>
                      <div className="flex items-center gap-2">
                         <CheckCircle2 className="text-emerald-500 w-5 h-5" />
                         <span className="text-2xl font-black text-slate-900 leading-none tracking-tight">100%</span>
                      </div>
                   </div>
                </div>
              </div>

              {/* Top Stats Cards */}
              <TopStats 
                totalProducts={products.length}
                totalMarketValue={totalMarketValue}
                competitivenessScore={competitivenessScore}
                activeCustomers={activeCustomers}
              />

              {/* Main Dashboard Grid */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Inventory Section (2/3 width) */}
                <div className="xl:col-span-2 space-y-6">
                   <ProductInventory 
                    products={products.filter(p => 
                      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                      p.category.toLowerCase().includes(searchQuery.toLowerCase())
                    )} 
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    onUpdateProduct={handleUpdateProduct}
                    onBulkUpdate={handleBulkUpdate}
                  />
                </div>
                {/* Live Market Alert Section (1/3 width) */}
                <div className="xl:col-span-1 h-full">
                   <MarketWatch 
                      alerts={alerts} 
                      onApply={handleApplyAlert} 
                      onDismiss={handleDismissAlert} 
                    />
                </div>
              </div>

              {/* Analytics / Footer Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                 <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 p-8 rounded-[2rem] text-white shadow-xl shadow-indigo-100">
                    <h4 className="text-xl font-black mb-4 tracking-tight">AI Pricing Simulation</h4>
                    <p className="text-indigo-100 text-sm font-medium mb-6 leading-relaxed">
                       Based on current trends in <b>{currentShop.location}</b>, increasing your electronics prices by 2.5% this weekend could boost revenue by ₹4,500 without losing volume.
                    </p>
                    <button className="w-full bg-white text-indigo-600 font-black py-3 rounded-2xl text-sm transition-transform active:scale-95 shadow-lg shadow-black/10">
                       Run Full Simulation
                    </button>
                 </div>

                 <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                    <h4 className="text-xl font-black mb-4 tracking-tight text-slate-900">Area Coverage</h4>
                    <div className="space-y-4">
                       <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                             <MapPin className="w-4 h-4 text-indigo-500" />
                             <span className="text-sm font-bold text-slate-600">Downtown Central</span>
                          </div>
                          <span className="text-sm font-black text-slate-900">82% Share</span>
                       </div>
                       <div className="w-full bg-slate-50 h-2 rounded-full overflow-hidden">
                          <div className="bg-indigo-500 h-full w-[82%] rounded-full"></div>
                       </div>
                       
                       <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                             <MapPin className="w-4 h-4 text-emerald-500" />
                             <span className="text-sm font-bold text-slate-600">North Park Avenue</span>
                          </div>
                          <span className="text-sm font-black text-slate-900">45% Share</span>
                       </div>
                       <div className="w-full bg-slate-50 h-2 rounded-full overflow-hidden">
                          <div className="bg-emerald-500 h-full w-[45%] rounded-full"></div>
                       </div>
                    </div>
                 </div>

                 <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col justify-center items-center text-center">
                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-4">
                      <TrendingUp className="text-slate-400 w-8 h-8" />
                    </div>
                    <h4 className="text-xl font-black mb-1 text-slate-900">Weekly Forecast</h4>
                    <p className="text-slate-400 text-sm font-medium">Predicting a 15% increase in Gadgets demand next week.</p>
                 </div>
              </div>
            </>
          )}

          {activeTab === "Market Watch" && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">Market Intelligence</h2>
                <div className="flex gap-2">
                  <span className="bg-indigo-100 text-indigo-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Global Feed</span>
                  <span className="bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Active Stats</span>
                </div>
              </div>
              <MarketWatch 
                alerts={alerts} 
                onApply={handleApplyAlert} 
                onDismiss={handleDismissAlert} 
              />
            </div>
          )}

          {activeTab === "Inventory" && (
            <div className="space-y-6">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight px-2">Store Management</h2>
              <ProductInventory 
                products={products.filter(p => 
                  p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                  p.category.toLowerCase().includes(searchQuery.toLowerCase())
                )} 
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onUpdateProduct={handleUpdateProduct}
                onBulkUpdate={handleBulkUpdate}
              />
            </div>
          )}

          {activeTab === "Analytics" && (
            <div className="space-y-10">
              <div className="flex items-center justify-between px-2">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">Business Intelligence</h2>
                <button className="bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-xl shadow-slate-200 active:scale-95 transition-all">Download Report</button>
              </div>
              <TopStats 
                 totalProducts={products.length}
                 totalMarketValue={totalMarketValue}
                 competitivenessScore={competitivenessScore}
                 activeCustomers={activeCustomers}
              />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
                   <h3 className="text-xl font-black text-slate-900 mb-6">Price Trend Analysis</h3>
                   <div className="aspect-[16/9] bg-slate-50 rounded-3xl flex items-center justify-center border-2 border-dashed border-slate-200">
                      <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">Real-time Graphing Module</p>
                   </div>
                </div>
                <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
                   <h3 className="text-xl font-black text-slate-900 mb-6">Competitor Share</h3>
                   <div className="aspect-[16/9] bg-slate-50 rounded-3xl flex items-center justify-center border-2 border-dashed border-slate-200">
                      <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">Distribution Analytics</p>
                   </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "Notifications" && (
            <div className="max-w-3xl mx-auto space-y-6">
               <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-8">System Alerts</h2>
               {alerts.map(a => (
                 <div key={a.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between group hover:border-indigo-200 transition-all">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center">
                          <Bell className="text-indigo-600 w-5 h-5" />
                       </div>
                       <div>
                          <p className="font-bold text-slate-900">{a.productName} update available</p>
                          <p className="text-xs text-slate-400 font-medium">From {a.shopName} • {a.timestamp}</p>
                       </div>
                    </div>
                    <button className="text-indigo-600 font-bold text-sm hover:underline" onClick={() => setActiveTab("Dashboard")}>View</button>
                 </div>
               ))}
               {alerts.length === 0 && (
                 <div className="text-center py-20 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-100">
                    <p className="text-slate-400 font-bold tracking-widest uppercase">No new notifications</p>
                 </div>
               )}
            </div>
          )}

          {activeTab === "Settings" && (
            <div className="max-w-4xl mx-auto space-y-8">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight px-2">Account Settings</h2>
              <div className="bg-white rounded-[2.5rem] border border-slate-100 p-10 shadow-sm space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Shop Name</label>
                    <input type="text" defaultValue={currentShop.name} className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Location / Area</label>
                    <input type="text" defaultValue={currentShop.location} className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all" />
                  </div>
                </div>
                <div className="pt-6 border-t border-slate-50 flex justify-end gap-4">
                   <button className="px-8 py-4 bg-slate-100 text-slate-600 font-black rounded-2xl hover:bg-slate-200 transition-all active:scale-95">Cancel</button>
                   <button 
                    className="px-8 py-4 bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95"
                    onClick={() => {
                      setNotification("Settings saved successfully!");
                      setTimeout(() => setNotification(null), 3000);
                    }}
                    >Save Changes</button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Global Notifications */}
        {notification && (
          <div className="fixed bottom-10 right-10 bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 z-50 animate-in slide-in-from-right-10 duration-300">
             <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-white" />
             </div>
             <p className="text-sm font-bold">{notification}</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
