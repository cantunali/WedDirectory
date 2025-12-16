import React from 'react';

const CompareVendors: React.FC = () => {
  return (
    <div className="flex flex-col gap-8 pb-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-2">
                <nav className="text-sm text-gray-500 mb-2 flex gap-2">
                    <span className="hover:text-primary cursor-pointer">Vendors</span> <span>/</span> <span className="text-primary font-bold">Compare Photographers</span>
                </nav>
                <h1 className="text-4xl font-black">Compare Photographers</h1>
                <p className="text-gray-500">Review your shortlisted photographers side-by-side.</p>
            </div>
            <div className="flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-bold bg-white dark:bg-gray-800 hover:bg-gray-50">
                    <span className="material-symbols-outlined text-[20px]">share</span> Share
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-600 shadow-md">
                    <span className="material-symbols-outlined text-[20px]">bookmark</span> Save Comparison
                </button>
            </div>
        </div>

        {/* Comparison Table */}
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden flex flex-col">
            <div className="overflow-x-auto pb-4">
                <table className="w-full border-collapse min-w-[1000px]">
                    <thead>
                        <tr>
                            <th className="sticky left-0 z-20 w-64 bg-white dark:bg-gray-900 p-0 align-bottom border-b border-gray-100 dark:border-gray-800 shadow-[4px_0_6px_-2px_rgba(0,0,0,0.05)]">
                                <div className="p-6 h-full flex flex-col justify-end items-start border-r border-gray-100 dark:border-gray-800">
                                    <span className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Features</span>
                                    <h3 className="text-xl font-bold">Vendor Details</h3>
                                </div>
                            </th>
                            
                            {[
                                { name: 'Dream Lens Studio', img: 'https://picsum.photos/id/400/300/200', rating: 4.9, reviews: 120, badge: 'Best Value', badgeColor: 'bg-green-100 text-green-700' },
                                { name: 'Golden Hour Photo', img: 'https://picsum.photos/id/305/300/200', rating: 4.7, reviews: 85 },
                                { name: 'Vintage Vows', img: 'https://picsum.photos/id/200/300/200', rating: 5.0, reviews: 42, badge: 'Popular', badgeColor: 'bg-purple-100 text-purple-700' },
                            ].map((v, i) => (
                                <th key={i} className="w-80 min-w-[300px] bg-white dark:bg-gray-900 p-0 align-top border-b border-gray-100 dark:border-gray-800">
                                    <div className="p-6 border-r border-gray-100 dark:border-gray-800 h-full flex flex-col relative group">
                                        <button className="absolute top-4 right-4 text-gray-400 hover:text-red-500 p-1 bg-white/80 rounded-full"><span className="material-symbols-outlined text-[20px]">close</span></button>
                                        <div className="w-full aspect-video rounded-lg bg-gray-200 mb-4 overflow-hidden">
                                            <img src={v.img} className="w-full h-full object-cover" alt={v.name} />
                                        </div>
                                        <div className="flex items-center gap-2 mb-1 min-h-[20px]">
                                            {v.badge && <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide ${v.badgeColor}`}>{v.badge}</span>}
                                        </div>
                                        <h3 className="text-lg font-bold mb-1">{v.name}</h3>
                                        <div className="flex items-center gap-1.5 mb-4 text-sm">
                                            <span className="material-symbols-outlined text-yellow-400 text-[18px] filled">star</span>
                                            <span className="font-bold">{v.rating}</span>
                                            <span className="text-gray-400">({v.reviews})</span>
                                        </div>
                                        <button className={`mt-auto w-full py-2.5 rounded-lg text-sm font-bold shadow-sm ${i===0 ? 'bg-primary text-white' : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'}`}>Request Quote</button>
                                    </div>
                                </th>
                            ))}
                            
                            <th className="w-64 min-w-[250px] p-4 align-top">
                                <div className="h-full min-h-[300px] border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl flex flex-col items-center justify-center gap-4 hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer group">
                                    <div className="size-14 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-gray-400 group-hover:text-primary transition-colors">
                                        <span className="material-symbols-outlined text-3xl">add</span>
                                    </div>
                                    <span className="text-sm font-bold text-gray-500 group-hover:text-primary">Add Vendor</span>
                                </div>
                            </th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        <tr>
                            <td className="sticky left-0 bg-white dark:bg-gray-900 p-4 font-bold border-b border-gray-100 dark:border-gray-800 shadow-[4px_0_6px_-2px_rgba(0,0,0,0.05)] z-10">Starting Price</td>
                            <td className="p-6 border-b border-r border-gray-100 dark:border-gray-800">
                                <div className="text-lg font-bold">$3,500</div>
                                <div className="text-xs text-gray-500 mt-1">Includes 8 hours</div>
                            </td>
                            <td className="p-6 border-b border-r border-gray-100 dark:border-gray-800">
                                <div className="text-lg font-bold">$2,800</div>
                                <div className="text-xs text-gray-500 mt-1">Includes 6 hours</div>
                            </td>
                            <td className="p-6 border-b border-r border-gray-100 dark:border-gray-800">
                                <div className="text-lg font-bold">$4,200</div>
                                <div className="text-xs text-gray-500 mt-1">Full day coverage</div>
                            </td>
                            <td></td>
                        </tr>
                         <tr>
                            <td className="sticky left-0 bg-gray-50/50 dark:bg-gray-800/50 p-4 font-bold border-b border-gray-100 dark:border-gray-800 shadow-[4px_0_6px_-2px_rgba(0,0,0,0.05)] z-10">Style</td>
                            <td className="p-6 bg-gray-50/50 dark:bg-gray-800/50 border-b border-r border-gray-100 dark:border-gray-800">
                                <div className="flex gap-2"><span className="px-2 py-1 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded text-xs">Cinematic</span></div>
                            </td>
                            <td className="p-6 bg-gray-50/50 dark:bg-gray-800/50 border-b border-r border-gray-100 dark:border-gray-800">
                                <div className="flex gap-2"><span className="px-2 py-1 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded text-xs">Fine Art</span></div>
                            </td>
                            <td className="p-6 bg-gray-50/50 dark:bg-gray-800/50 border-b border-r border-gray-100 dark:border-gray-800">
                                <div className="flex gap-2"><span className="px-2 py-1 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded text-xs">Vintage</span></div>
                            </td>
                            <td></td>
                        </tr>
                         <tr>
                            <td className="sticky left-0 bg-white dark:bg-gray-900 p-4 font-bold border-b border-gray-100 dark:border-gray-800 shadow-[4px_0_6px_-2px_rgba(0,0,0,0.05)] z-10">Includes</td>
                            {[1, 2, 3].map(i => (
                                <td key={i} className="p-6 border-b border-r border-gray-100 dark:border-gray-800 align-top">
                                    <ul className="space-y-2 text-gray-500">
                                        <li className="flex gap-2"><span className="material-symbols-outlined text-[18px] text-primary">check</span> Second Shooter</li>
                                        <li className="flex gap-2"><span className="material-symbols-outlined text-[18px] text-primary">check</span> Online Gallery</li>
                                        {i === 2 ? <li className="flex gap-2"><span className="material-symbols-outlined text-[18px] text-gray-300">close</span> <span className="line-through">Engagement</span></li> : <li className="flex gap-2"><span className="material-symbols-outlined text-[18px] text-primary">check</span> Engagement</li>}
                                    </ul>
                                </td>
                            ))}
                            <td></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-4 z-40 animate-bounce-in">
             <span className="font-bold text-sm">3 Vendors Selected</span>
             <div className="h-4 w-px bg-white/20"></div>
             <button className="text-sm font-bold hover:text-primary transition-colors">Contact All</button>
        </div>
    </div>
  );
};

export default CompareVendors;
