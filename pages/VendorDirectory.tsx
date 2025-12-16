import React from 'react';
import { Vendor } from '../types';

const MOCK_VENDORS: Vendor[] = [
  { id: '1', name: 'Luxe Events & Co.', category: 'Event Design', location: 'San Francisco, CA', rating: 4.9, reviews: 124, price: 3500, image: 'https://picsum.photos/id/251/400/300' },
  { id: '2', name: 'Golden Hour Studios', category: 'Photography', location: 'Napa Valley, CA', rating: 5.0, reviews: 89, price: 4200, image: 'https://picsum.photos/id/331/400/300' },
  { id: '3', name: 'Sweet Delights', category: 'Catering & Cakes', location: 'Oakland, CA', rating: 4.8, reviews: 210, price: 800, image: 'https://picsum.photos/id/425/400/300' },
  { id: '4', name: 'The Garden Estate', category: 'Venues', location: 'Sonoma, CA', rating: 4.7, reviews: 56, price: 8500, image: 'https://picsum.photos/id/191/400/300' },
  { id: '5', name: 'Bloom & Stem', category: 'Florists', location: 'San Jose, CA', rating: 4.9, reviews: 18, price: 1200, image: 'https://picsum.photos/id/514/400/300' },
  { id: '6', name: 'The Groove Collective', category: 'Music & DJ', location: 'San Francisco, CA', rating: 5.0, reviews: 45, price: 2500, image: 'https://picsum.photos/id/452/400/300' },
];

const VendorDirectory: React.FC = () => {
  return (
    <div className="flex flex-col gap-8 pb-12">
        {/* Hero */}
        <div className="relative w-full rounded-2xl overflow-hidden bg-slate-900 py-16 lg:py-20 text-center px-4">
             <div className="absolute inset-0 opacity-60 bg-[url('https://picsum.photos/id/342/1500/500')] bg-cover bg-center mix-blend-overlay"></div>
             <div className="absolute inset-0 bg-gradient-to-b from-primary/30 to-slate-900/90"></div>
             <div className="relative z-10 flex flex-col items-center">
                 <h1 className="text-white text-4xl lg:text-5xl font-black mb-4 drop-shadow-lg">Find the perfect team</h1>
                 <p className="text-slate-200 text-lg mb-8 max-w-xl">Browse thousands of trusted professionals.</p>
                 <div className="w-full max-w-2xl bg-white dark:bg-gray-800 rounded-xl p-2 shadow-2xl flex flex-col sm:flex-row gap-2">
                     <div className="flex-1 flex items-center px-4 h-12 border-b sm:border-b-0 sm:border-r border-gray-200 dark:border-gray-700">
                         <span className="material-symbols-outlined text-gray-400 mr-2">search</span>
                         <input className="w-full bg-transparent border-none focus:ring-0 placeholder-gray-400" placeholder="Search vendors..." />
                     </div>
                     <div className="flex-1 flex items-center px-4 h-12">
                         <span className="material-symbols-outlined text-gray-400 mr-2">location_on</span>
                         <input className="w-full bg-transparent border-none focus:ring-0 placeholder-gray-400" placeholder="City or Zip" />
                     </div>
                     <button className="px-8 h-12 bg-primary hover:bg-primary-600 text-white font-bold rounded-lg">Search</button>
                 </div>
             </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="w-full lg:w-64 flex-shrink-0 space-y-8">
                <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Category</h3>
                    <div className="space-y-2">
                        {['Venues', 'Photographers', 'Catering', 'Florists', 'Music & DJ'].map((cat, i) => (
                            <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                                <input type="checkbox" defaultChecked={i===1} className="rounded border-gray-300 text-primary focus:ring-primary" />
                                <span className="text-sm font-medium group-hover:text-primary transition-colors">{cat}</span>
                            </label>
                        ))}
                    </div>
                </div>
                <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Price Range</h3>
                    <div className="flex gap-2">
                        {['$', '$$', '$$$', '$$$$'].map((p, i) => (
                            <button key={p} className={`flex-1 py-2 text-sm font-medium rounded border ${i === 1 ? 'bg-primary text-white border-primary' : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>{p}</button>
                        ))}
                    </div>
                </div>
                <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Rating</h3>
                    <div className="space-y-2">
                        {[5, 4].map(r => (
                            <label key={r} className="flex items-center gap-3 cursor-pointer">
                                <input type="radio" name="rating" defaultChecked={r===4} className="border-gray-300 text-primary focus:ring-primary" />
                                <div className="flex text-amber-400">
                                    {[...Array(5)].map((_, i) => <span key={i} className={`material-symbols-outlined text-lg ${i < r ? 'filled' : ''}`}>star</span>)}
                                </div>
                                <span className="text-sm text-gray-500">& Up</span>
                            </label>
                        ))}
                    </div>
                </div>
            </aside>

            {/* Grid */}
            <div className="flex-1">
                <div className="flex justify-between items-center mb-6">
                    <p className="text-gray-500 text-sm">Showing <span className="font-bold text-gray-900 dark:text-white">12</span> of 128 vendors</p>
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500">Sort by:</span>
                        <select className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:ring-primary focus:border-primary">
                            <option>Highest Rated</option>
                            <option>Price: Low to High</option>
                        </select>
                    </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {MOCK_VENDORS.map(vendor => (
                        <div key={vendor.id} className="group bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700 flex flex-col h-full">
                            <div className="relative h-48 overflow-hidden">
                                <div className="absolute top-3 right-3 z-10">
                                    <button className="bg-white/90 p-1.5 rounded-full text-gray-400 hover:text-red-500 transition-colors shadow-sm"><span className="material-symbols-outlined text-xl">favorite</span></button>
                                </div>
                                {vendor.rating === 4.9 && <div className="absolute top-3 left-3 z-10"><span className="bg-white/90 backdrop-blur text-xs font-bold px-2 py-1 rounded text-gray-800">Top Rated</span></div>}
                                <img src={vendor.image} alt={vendor.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            </div>
                            <div className="p-5 flex flex-col flex-1">
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-xs font-bold text-primary uppercase tracking-wide">{vendor.category}</span>
                                    <div className="flex items-center gap-1 text-amber-400">
                                        <span className="material-symbols-outlined filled text-sm">star</span>
                                        <span className="text-gray-700 dark:text-gray-300 text-sm font-bold">{vendor.rating}</span>
                                        <span className="text-gray-400 text-xs font-normal">({vendor.reviews})</span>
                                    </div>
                                </div>
                                <h3 className="text-lg font-bold mb-1 group-hover:text-primary transition-colors">{vendor.name}</h3>
                                <div className="flex items-center gap-1 text-gray-500 text-sm mb-4">
                                    <span className="material-symbols-outlined text-base">location_on</span>
                                    <span className="truncate">{vendor.location}</span>
                                </div>
                                <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
                                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">From <span className="font-bold text-gray-900 dark:text-white">${vendor.price.toLocaleString()}</span></span>
                                    <button className="text-primary font-bold text-sm hover:underline">View Profile</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination */}
                <div className="mt-10 flex justify-center gap-2">
                     <button className="size-10 flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"><span className="material-symbols-outlined">chevron_left</span></button>
                     <button className="size-10 flex items-center justify-center rounded-lg bg-primary text-white font-bold">1</button>
                     <button className="size-10 flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">2</button>
                     <span className="flex items-center px-2 text-gray-400">...</span>
                     <button className="size-10 flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"><span className="material-symbols-outlined">chevron_right</span></button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default VendorDirectory;
