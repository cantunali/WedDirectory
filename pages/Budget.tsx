import React from 'react';

const Budget: React.FC = () => {
  return (
    <div className="flex flex-col gap-8 max-w-[1200px] mx-auto w-full">
        {/* Header */}
        <div className="flex flex-wrap justify-between items-end gap-4">
             <div>
                 <h1 className="text-4xl font-black mb-1">Wedding Budget</h1>
                 <p className="text-gray-500">Keep track of your expenses effectively.</p>
             </div>
             <div className="flex gap-3">
                 <button className="flex items-center gap-2 px-4 h-10 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-lg text-sm font-bold hover:bg-gray-50">
                     <span className="material-symbols-outlined text-[20px]">download</span> Export Report
                 </button>
                 <button className="flex items-center gap-2 px-4 h-10 bg-primary text-white rounded-lg text-sm font-bold shadow-lg shadow-primary/30 hover:bg-primary-600">
                     <span className="material-symbols-outlined text-[20px]">add</span> Add Expense
                 </button>
             </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                        <div className="flex items-center gap-2 text-gray-500 mb-2">
                            <span className="material-symbols-outlined text-primary">account_balance_wallet</span>
                            <span className="text-sm font-bold uppercase">Total Budget</span>
                        </div>
                        <p className="text-3xl font-bold">$30,000</p>
                        <p className="text-xs text-gray-400 mt-1">Fixed</p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                        <div className="flex items-center gap-2 text-gray-500 mb-2">
                            <span className="material-symbols-outlined text-orange-500">payments</span>
                            <span className="text-sm font-bold uppercase">Total Spent</span>
                        </div>
                        <p className="text-3xl font-bold">$12,500</p>
                        <p className="text-xs text-orange-500 font-bold mt-1">+ $1,200 this week</p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                        <div className="flex items-center gap-2 text-gray-500 mb-2">
                            <span className="material-symbols-outlined text-green-500">savings</span>
                            <span className="text-sm font-bold uppercase">Remaining</span>
                        </div>
                        <p className="text-3xl font-bold">$17,500</p>
                        <p className="text-xs text-green-500 font-bold mt-1">On Track</p>
                    </div>
                </div>
                
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                    <div className="flex justify-between items-center mb-4">
                        <div>
                            <h3 className="text-lg font-bold">Overall Budget Utilization</h3>
                            <p className="text-sm text-gray-500">You've spent 42% of your total budget.</p>
                        </div>
                        <span className="bg-primary/10 text-primary font-bold px-3 py-1 rounded-full text-sm">42%</span>
                    </div>
                    <div className="w-full bg-gray-100 dark:bg-gray-700 h-3 rounded-full overflow-hidden">
                        <div className="bg-primary h-full rounded-full" style={{ width: '42%' }}></div>
                    </div>
                </div>
            </div>
            
            <div className="lg:col-span-4 flex flex-col h-full bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                 <h3 className="text-lg font-bold mb-1">Spending by Category</h3>
                 <p className="text-sm text-gray-500 mb-6">Where your money is going.</p>
                 <div className="flex flex-col gap-5 flex-1 justify-center">
                     {[
                         { l: 'Venue', p: 30, c: 'bg-primary' },
                         { l: 'Catering', p: 45, c: 'bg-primary/80' },
                         { l: 'Attire', p: 15, c: 'bg-primary/60' },
                         { l: 'Photo & Video', p: 10, c: 'bg-primary/40' }
                     ].map(item => (
                         <div key={item.l}>
                             <div className="flex justify-between text-xs font-bold text-gray-600 dark:text-gray-400 mb-1">
                                 <span>{item.l}</span><span>{item.p}%</span>
                             </div>
                             <div className="w-full bg-gray-100 dark:bg-gray-700 h-2 rounded-full">
                                 <div className={`h-full rounded-full ${item.c}`} style={{ width: `${item.p}%` }}></div>
                             </div>
                         </div>
                     ))}
                 </div>
            </div>
        </div>

        {/* Expenses List */}
        <div className="flex flex-col gap-6">
             {/* Section 1 */}
             <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
                 <div className="flex items-center justify-between p-6 bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
                     <div className="flex items-center gap-3">
                         <div className="size-10 rounded-full bg-purple-100 text-primary flex items-center justify-center"><span className="material-symbols-outlined">church</span></div>
                         <div>
                             <h3 className="text-lg font-bold">Venue & Reception</h3>
                             <p className="text-sm text-gray-500">Budget: $15,000 • Spent: $8,500</p>
                         </div>
                     </div>
                     <button className="text-primary text-sm font-bold flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">add_circle</span> Add Item</button>
                 </div>
                 <div className="overflow-x-auto">
                     <table className="w-full text-left text-sm whitespace-nowrap">
                         <thead className="text-gray-500 font-semibold bg-white dark:bg-gray-800">
                             <tr>
                                 <th className="px-6 py-4">Item Name</th>
                                 <th className="px-6 py-4 w-32">Estimated</th>
                                 <th className="px-6 py-4 w-32">Actual</th>
                                 <th className="px-6 py-4 w-32">Paid</th>
                                 <th className="px-6 py-4 w-32">Difference</th>
                                 <th className="px-6 py-4 w-24">Status</th>
                                 <th className="px-6 py-4 w-10"></th>
                             </tr>
                         </thead>
                         <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                             <tr className="group hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                 <td className="px-6 py-4 font-medium">Grand Ballroom Rental</td>
                                 <td className="px-6 py-4 text-gray-500">$10,000</td>
                                 <td className="px-6 py-4 font-bold">$10,500</td>
                                 <td className="px-6 py-4 text-gray-500">$5,000</td>
                                 <td className="px-6 py-4 text-red-500 font-medium">+$500</td>
                                 <td className="px-6 py-4"><span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-0.5 rounded-full">Deposit</span></td>
                                 <td className="px-6 py-4 text-right"><button className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-primary"><span className="material-symbols-outlined text-[20px]">edit</span></button></td>
                             </tr>
                             <tr className="group hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                 <td className="px-6 py-4 font-medium">Ceremony Site Fee</td>
                                 <td className="px-6 py-4 text-gray-500">$2,000</td>
                                 <td className="px-6 py-4 font-bold">$1,800</td>
                                 <td className="px-6 py-4 text-gray-500">$1,800</td>
                                 <td className="px-6 py-4 text-green-600 font-medium">-$200</td>
                                 <td className="px-6 py-4"><span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-0.5 rounded-full">Paid</span></td>
                                 <td className="px-6 py-4 text-right"><button className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-primary"><span className="material-symbols-outlined text-[20px]">edit</span></button></td>
                             </tr>
                         </tbody>
                     </table>
                 </div>
             </div>
             
             {/* Section 2 */}
             <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
                 <div className="flex items-center justify-between p-6 bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
                     <div className="flex items-center gap-3">
                         <div className="size-10 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center"><span className="material-symbols-outlined">restaurant</span></div>
                         <div>
                             <h3 className="text-lg font-bold">Food & Drinks</h3>
                             <p className="text-sm text-gray-500">Budget: $10,000 • Spent: $2,500</p>
                         </div>
                     </div>
                     <button className="text-primary text-sm font-bold flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">add_circle</span> Add Item</button>
                 </div>
                 <div className="overflow-x-auto">
                     <table className="w-full text-left text-sm whitespace-nowrap">
                         <thead className="text-gray-500 font-semibold bg-white dark:bg-gray-800">
                             <tr>
                                 <th className="px-6 py-4">Item Name</th>
                                 <th className="px-6 py-4 w-32">Estimated</th>
                                 <th className="px-6 py-4 w-32">Actual</th>
                                 <th className="px-6 py-4 w-32">Paid</th>
                                 <th className="px-6 py-4 w-32">Difference</th>
                                 <th className="px-6 py-4 w-24">Status</th>
                                 <th className="px-6 py-4 w-10"></th>
                             </tr>
                         </thead>
                         <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                             <tr className="group hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                 <td className="px-6 py-4 font-medium">Main Catering Service</td>
                                 <td className="px-6 py-4 text-gray-500">$8,000</td>
                                 <td className="px-6 py-4 font-bold">$7,800</td>
                                 <td className="px-6 py-4 text-gray-500">$2,000</td>
                                 <td className="px-6 py-4 text-green-600 font-medium">-$200</td>
                                 <td className="px-6 py-4"><span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-0.5 rounded-full">Deposit</span></td>
                                 <td className="px-6 py-4 text-right"><button className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-primary"><span className="material-symbols-outlined text-[20px]">edit</span></button></td>
                             </tr>
                         </tbody>
                     </table>
                 </div>
             </div>
        </div>
    </div>
  );
};

export default Budget;
