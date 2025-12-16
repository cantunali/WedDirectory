import React from 'react';

const VisionBoard: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Header */}
      <div className="lg:col-span-12 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-4">
        <div className="flex flex-col gap-1">
            <h1 className="text-3xl md:text-4xl font-black tracking-tight">Our Dream Wedding Vision</h1>
            <div className="flex items-center gap-2 text-primary font-medium">
                <span className="material-symbols-outlined text-lg">calendar_today</span>
                <p>Sarah & James • June 24, 2025</p>
            </div>
        </div>
        <div className="w-full md:w-80">
            <div className="flex justify-between items-center text-sm mb-2">
                <span className="font-bold">Vision Phase</span>
                <span className="text-primary font-semibold">40% complete</span>
            </div>
            <div className="h-2.5 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: '40%' }}></div>
            </div>
        </div>
      </div>

      {/* Sidebar Controls */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        <section className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-primary">edit_calendar</span>
                <h2 className="text-lg font-bold">The Basics</h2>
            </div>
            <div className="space-y-5">
                <div>
                    <label className="block text-sm font-semibold text-gray-500 mb-3">Season</label>
                    <div className="flex flex-wrap gap-2">
                         {['Spring', 'Summer', 'Autumn', 'Winter'].map(s => (
                             <button key={s} className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-all ${s === 'Summer' ? 'bg-primary/10 border-primary text-primary' : 'bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 hover:border-primary hover:text-primary'}`}>
                                 <span className="material-symbols-outlined text-sm">{s === 'Summer' ? 'wb_sunny' : s === 'Spring' ? 'local_florist' : s === 'Autumn' ? 'nature_people' : 'ac_unit'}</span>
                                 {s}
                             </button>
                         ))}
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-500 mb-3">Venue Vibe</label>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="relative flex flex-col items-center justify-center p-4 rounded-lg border-2 border-primary bg-primary/5 cursor-pointer">
                            <span className="absolute top-2 right-2 material-symbols-outlined filled text-primary text-lg">check_circle</span>
                            <span className="material-symbols-outlined text-3xl text-primary mb-2">church</span>
                            <span className="text-sm font-medium text-primary">Classic</span>
                        </div>
                        {['Beach', 'Garden', 'Industrial'].map(v => (
                            <div key={v} className="flex flex-col items-center justify-center p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary hover:bg-gray-50 transition-colors cursor-pointer group">
                                <span className="material-symbols-outlined text-3xl text-gray-400 group-hover:text-primary mb-2">{v === 'Beach' ? 'deck' : v === 'Garden' ? 'grass' : 'warehouse'}</span>
                                <span className="text-sm font-medium text-gray-500 group-hover:text-primary">{v}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>

        <section className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
             <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">palette</span>
                    <h2 className="text-lg font-bold">Color Palette</h2>
                </div>
                <button className="text-xs font-semibold text-primary hover:underline">Auto-generate</button>
            </div>
            <div className="flex justify-between items-center gap-2">
                {['#A413EC', '#EBCBF4', '#F8F1FA', '#C0C0C0'].map(c => (
                    <div key={c} className="size-12 rounded-full ring-2 ring-offset-2 ring-gray-200 dark:ring-gray-700 cursor-pointer hover:scale-105 transition-transform" style={{ backgroundColor: c }}></div>
                ))}
                <button className="size-10 rounded-full border border-dashed border-gray-400 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary">
                    <span className="material-symbols-outlined text-lg">add</span>
                </button>
            </div>
        </section>
        
        <section className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-primary">notes</span>
                <h2 className="text-lg font-bold">The Details</h2>
            </div>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-semibold text-gray-500 mb-2">Top 3 Priorities</label>
                    <textarea className="w-full rounded-lg border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 text-sm focus:border-primary focus:ring-primary p-3" rows={3} placeholder="e.g. Live Band, Open Bar..."></textarea>
                </div>
            </div>
        </section>
      </div>

      {/* Main Board */}
      <div className="lg:col-span-8 flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold">Mood Board</h2>
                <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-md">12 items</span>
            </div>
            <div className="flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm">
                    <span className="material-symbols-outlined text-lg">filter_list</span> Filter
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold shadow-lg shadow-primary/30 hover:bg-primary-600">
                    <span className="material-symbols-outlined text-lg">add_photo_alternate</span> Upload Photos
                </button>
            </div>
        </div>

        {/* Upload Box */}
        <div className="w-full border-2 border-dashed border-primary/30 bg-primary/5 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-primary/10 transition-colors group">
            <div className="bg-white dark:bg-gray-700 p-3 rounded-full shadow-sm mb-3 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary text-3xl">cloud_upload</span>
            </div>
            <p className="text-primary font-bold">Click to upload or drag & drop</p>
            <p className="text-sm text-gray-400 mt-1">SVG, PNG, JPG or GIF (max. 5MB)</p>
        </div>

        {/* Masonry Grid */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
            <div className="break-inside-avoid relative group overflow-hidden rounded-xl">
                 <img src="https://picsum.photos/id/250/600/800" alt="Wedding Dress" className="w-full h-auto object-cover" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <p className="text-white font-bold text-sm">The Dress</p>
                 </div>
            </div>
            <div className="break-inside-avoid relative group overflow-hidden rounded-xl bg-white dark:bg-gray-800 p-6 flex flex-col gap-3">
                <span className="material-symbols-outlined text-primary text-4xl">format_quote</span>
                <p className="font-serif italic text-xl leading-relaxed">"We want the night to feel like a midsummer night's dream, full of fairy lights and magic."</p>
                <div className="mt-2 flex items-center gap-2">
                    <div className="h-px bg-gray-200 flex-1"></div>
                    <span className="text-xs text-gray-400 uppercase tracking-widest">Note</span>
                </div>
            </div>
            <div className="break-inside-avoid relative group overflow-hidden rounded-xl">
                 <img src="https://picsum.photos/id/431/600/500" alt="Cake" className="w-full h-auto object-cover" />
                 <div className="absolute top-3 right-3 bg-white/90 px-2 py-1 rounded text-xs font-bold text-black shadow-sm">Inspiration</div>
            </div>
             <div className="break-inside-avoid relative group overflow-hidden rounded-xl">
                 <img src="https://picsum.photos/id/306/600/400" alt="Flowers" className="w-full h-auto object-cover" />
            </div>
            <div className="break-inside-avoid relative group overflow-hidden rounded-xl">
                 <div className="bg-green-50 dark:bg-green-900/20 p-4 border border-green-100 dark:border-green-800 h-40 flex flex-col justify-center items-center text-center">
                    <span className="material-symbols-outlined text-green-600 text-3xl mb-2">attach_money</span>
                    <p className="font-bold text-green-800 dark:text-green-300">Budget Alert</p>
                    <p className="text-xs text-green-700 dark:text-green-400 mt-1">Check floral costs for season.</p>
                 </div>
            </div>
            <div className="break-inside-avoid relative group overflow-hidden rounded-xl">
                 <img src="https://picsum.photos/id/106/600/700" alt="Table Setting" className="w-full h-auto object-cover" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <p className="text-white font-bold text-sm">Table Settings</p>
                 </div>
            </div>
        </div>
      </div>
      
      {/* Sticky Bottom Bar */}
      <div className="lg:col-span-12 sticky bottom-4 z-40 bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg border border-gray-200 dark:border-gray-700 rounded-xl py-4 px-6 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4 mt-8">
        <div className="flex items-center gap-2 text-sm text-gray-500">
             <span className="material-symbols-outlined text-lg">info</span>
             <p>Last saved 2 minutes ago</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none justify-center flex items-center gap-2 px-5 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 font-medium hover:bg-gray-50 transition-colors">
                <span className="material-symbols-outlined text-lg">ios_share</span> Share
            </button>
            <button className="flex-1 sm:flex-none justify-center flex items-center gap-2 px-8 py-2.5 rounded-lg bg-primary text-white font-bold shadow-lg shadow-primary/25 hover:bg-primary-600 hover:-translate-y-0.5 transition-all">
                <span className="material-symbols-outlined text-lg">save</span> Save Vision
            </button>
        </div>
      </div>
    </div>
  );
};

export default VisionBoard;
