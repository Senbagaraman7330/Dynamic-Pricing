import type { Product } from "../../types";
import { 
  MoreVertical, 
  Search, 
  Filter, 
  RefreshCcw, 
  ArrowUp, 
  ArrowDown,
  ExternalLink,
  ChevronDown,
  AlertTriangle
} from "lucide-react";

import { useState, useEffect } from "react";

interface ProductInventoryProps {
  products: Product[];
  searchQuery?: string;
  onSearchChange?: (val: string) => void;
  onUpdateProduct: (productId: string, updates: Partial<Product>) => void;
  onBulkUpdate: () => void;
}

export default function ProductInventory({ products, searchQuery, onSearchChange, onUpdateProduct, onBulkUpdate }: ProductInventoryProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const itemsPerPage = 6;

  // Reset to first page when products change (e.g., search)
  useEffect(() => {
    setCurrentPage(1);
  }, [products]);

  const totalPages = Math.ceil(products.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = products.slice(startIndex, startIndex + itemsPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1);
  };
  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-8 border-b border-slate-50 space-y-6 bg-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight leading-none mb-2">My Inventory</h2>
            <p className="text-sm font-medium text-slate-500">Manage your product pricing and availability</p>
          </div>
          <button 
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl text-sm font-bold shadow-md shadow-indigo-100 transition-all flex items-center gap-2 active:scale-95"
            onClick={onBulkUpdate}
          >
             <RefreshCcw className="w-4 h-4" /> AI Sync Now
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-indigo-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Search products by name, SKU or category..." 
              value={searchQuery}
              onChange={(e) => onSearchChange?.(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-indigo-100 focus:bg-white focus:border-indigo-300 outline-none transition-all placeholder:text-slate-400 text-slate-900" 
            />
          </div>
          <div className="flex gap-3">
             <button className="px-5 py-3.5 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-2 active:scale-95">
               <Filter className="w-4 h-4" /> Filter
             </button>
             <button className="px-5 py-3.5 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-2 active:scale-95">
               Category <ChevronDown className="w-4 h-4 text-slate-400" />
             </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto overflow-y-auto max-h-[600px] scrollbar-hide">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50">
              <th className="px-8 py-5 text-xs font-black text-slate-500 uppercase tracking-widest border-b border-slate-100">Product Details</th>
              <th className="px-6 py-5 text-xs font-black text-slate-500 uppercase tracking-widest border-b border-slate-100 whitespace-nowrap">Current Price</th>
              <th className="px-6 py-5 text-xs font-black text-slate-500 uppercase tracking-widest border-b border-slate-100 whitespace-nowrap">Market Rec.</th>
              <th className="px-6 py-5 text-xs font-black text-slate-500 uppercase tracking-widest border-b border-slate-100">Market Potential</th>
              <th className="px-8 py-5 text-xs font-black text-slate-500 uppercase tracking-widest border-b border-slate-100">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {paginatedProducts.map((product) => (
              <tr key={product.id} className="group hover:bg-indigo-50/20 transition-colors">
                <td className="px-8 py-5">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-center p-2 group-hover:bg-white group-hover:shadow-sm transition-all">
                      <div className="w-full h-full bg-indigo-50 rounded-lg flex items-center justify-center">
                         <span className="text-xs font-black text-indigo-400">{product.name.charAt(0)}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-base font-bold text-slate-800 leading-tight mb-1 group-hover:text-indigo-600 transition-colors">{product.name}</p>
                      <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">{product.category}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="text-lg font-black text-slate-900 leading-none">₹{product.myPrice}</span>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-black text-indigo-600">₹{product.recommendedPrice}</span>
                    <div className={`px-2 py-0.5 rounded-md flex items-center text-[10px] font-black ${
                      product.recommendedPrice > product.myPrice ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
                    }`}>
                      {product.recommendedPrice > product.myPrice ? <ArrowUp className="w-2 h-2 mr-0.5" /> : <ArrowDown className="w-2 h-2 mr-0.5" />}
                      {Math.round(Math.abs((product.recommendedPrice - product.myPrice) / product.myPrice * 100))}%
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex flex-col gap-2">
                     <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            product.status === 'stable' ? "bg-indigo-500" : product.status === 'competitive' ? "bg-emerald-500" : "bg-rose-500"
                          }`}
                          style={{ width: product.status === 'stable' ? '85%' : product.status === 'competitive' ? '95%' : '40%' }}
                        />
                     </div>
                     <span className={`text-[10px] font-black uppercase tracking-tight ${
                       product.status === 'stable' ? "text-indigo-600" : product.status === 'competitive' ? "text-emerald-600" : "text-rose-600"
                     }`}>
                       {product.status === 'stable' ? 'OPTIMIZED' : product.status === 'competitive' ? 'HIGH VOLUME' : 'BELOW MARKET'}
                     </span>
                  </div>
                </td>
                <td className="px-8 py-5">
                  <div className="flex items-center gap-3 relative">
                    <button 
                      className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-white rounded-xl transition-all shadow-none hover:shadow-sm border border-transparent hover:border-slate-100"
                      onClick={() => {
                        const newPrice = prompt(`Enter new price for ${product.name}:`, product.myPrice.toString());
                        if (newPrice && !isNaN(Number(newPrice))) {
                          onUpdateProduct(product.id, { myPrice: Number(newPrice) });
                        }
                      }}
                      title="Quick Edit Price"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </button>
                    <div className="relative">
                      <button 
                        className={`p-2.5 rounded-xl transition-all shadow-none hover:shadow-sm border border-transparent hover:border-slate-100 ${activeMenu === product.id ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400 hover:text-slate-600 hover:bg-white'}`}
                        onClick={() => setActiveMenu(activeMenu === product.id ? null : product.id)}
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>
                      
                      {activeMenu === product.id && (
                        <div className="absolute right-0 bottom-full mb-2 w-56 bg-white rounded-2xl shadow-2xl border border-slate-100 p-2 z-50 animate-in zoom-in-95 duration-200">
                           <button 
                            className="w-full text-left px-4 py-3 text-sm font-bold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl flex items-center gap-3 transition-colors"
                            onClick={() => {
                              onUpdateProduct(product.id, { myPrice: product.recommendedPrice, status: 'stable' });
                              setActiveMenu(null);
                            }}
                           >
                             <RefreshCcw className="w-4 h-4" /> Auto-Sync to Market
                           </button>
                           <button 
                            className="w-full text-left px-4 py-3 text-sm font-bold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl flex items-center gap-3 transition-colors"
                            onClick={() => {
                              const riser = Math.round(product.myPrice * 1.05);
                              onUpdateProduct(product.id, { myPrice: riser });
                              setActiveMenu(null);
                            }}
                           >
                             <ArrowUp className="w-4 h-4" /> Raise Price 5%
                           </button>
                           <div className="h-[1px] bg-slate-50 my-1 mx-2"></div>
                           <button 
                            className="w-full text-left px-4 py-3 text-sm font-bold text-rose-600 hover:bg-rose-50 rounded-xl flex items-center gap-3 transition-colors"
                            onClick={() => setActiveMenu(null)}
                           >
                             <AlertTriangle className="w-4 h-4" /> Report Issue
                           </button>
                        </div>
                      )}
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-6 border-t border-slate-50 flex flex-col md:flex-row items-center justify-between bg-white gap-4">
        <span className="text-sm font-bold text-slate-500 bg-slate-50 px-4 py-1.5 rounded-full border border-slate-100">
           Showing <span className="text-indigo-600 font-black">{Math.min(startIndex + 1, products.length)} - {Math.min(startIndex + itemsPerPage, products.length)}</span> of <span className="text-slate-900 font-black">{products.length}</span> items
        </span>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 mr-2">
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Page</span>
            <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-black border border-indigo-100">{currentPage}</span>
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest">of {totalPages || 1}</span>
          </div>
          
          <div className="flex gap-2">
            <button 
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className={`px-5 py-2.5 rounded-xl text-sm font-black transition-all active:scale-95 ${
                currentPage === 1 
                ? "bg-slate-50 text-slate-300 cursor-not-allowed" 
                : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm"
              }`}
            >
              Previous
            </button>
            <button 
              onClick={handleNextPage}
              disabled={currentPage === totalPages || totalPages === 0}
              className={`px-6 py-2.5 rounded-xl text-sm font-black transition-all active:scale-95 shadow-lg ${
                (currentPage === totalPages || totalPages === 0)
                ? "bg-slate-50 text-slate-300 cursor-not-allowed shadow-none" 
                : "bg-slate-900 text-white hover:bg-slate-800 shadow-slate-200"
              }`}
            >
              Next Page
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
