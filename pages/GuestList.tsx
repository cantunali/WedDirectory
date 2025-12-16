import React, { useState } from 'react';
import { Guest } from '../types';

const MOCK_GUESTS: Guest[] = [
  { id: '1', name: 'Sarah Jenkins', email: 'sarah.j@example.com', initials: 'SJ', role: 'Maid of Honor', relation: 'Bride', status: 'Accepted', table: 'Table 1', dietary: 'Veg', color: 'indigo' },
  { id: '2', name: 'John Smith', email: '+1 555-0123', initials: 'JS', role: 'Cousin', relation: 'Groom', status: 'Pending', table: 'Unassigned', color: 'amber' },
  { id: '3', name: 'Michael Chen', email: 'mike.chen@work.com', initials: 'MC', role: 'Best Man', relation: 'Groom', status: 'Accepted', table: 'Table 1', dietary: 'Nut Allergy', color: 'blue', image: 'https://picsum.photos/id/1005/100/100' },
  { id: '4', name: 'Alice Johnson', email: 'alice.j@example.com', initials: 'AJ', role: 'Family', relation: 'Bride', status: 'Declined', table: '-', color: 'purple' },
  { id: '5', name: 'Emma Larson', email: 'emma.l@example.com', initials: 'EL', role: 'College Friend', relation: 'Bride', status: 'Accepted', table: 'Table 5', dietary: 'GF', color: 'pink' },
];

const GuestList: React.FC = () => {
  const [guests] = useState<Guest[]>(MOCK_GUESTS);

  const StatusBadge = ({ status }: { status: Guest['status'] }) => {
    const styles = {
      Accepted: 'bg-green-100 text-green-700 border-green-200',
      Pending: 'bg-orange-100 text-orange-700 border-orange-200',
      Declined: 'bg-gray-100 text-gray-500 border-gray-200',
    };
    return (
      <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full border ${styles[status]}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-2">Guest List & Seating</h1>
          <p className="text-gray-500">Manage your guest list, track RSVPs in real-time, and organize seating.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 h-10 px-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-bold hover:bg-gray-50 transition-colors">
            <span className="material-symbols-outlined text-[20px]">file_download</span>
            Export CSV
          </button>
          <button className="flex items-center gap-2 h-10 px-4 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-600 transition-colors shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-[20px]">person_add</span>
            Add Guest
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Guests', value: '142', icon: 'groups', change: '+2', color: 'text-primary bg-primary/10' },
          { label: 'Confirmed', value: '85', icon: 'check_circle', change: '+5', color: 'text-green-600 bg-green-100', progress: 60, pColor: 'bg-green-600' },
          { label: 'Pending', value: '45', icon: 'hourglass_empty', color: 'text-orange-600 bg-orange-100', progress: 32, pColor: 'bg-orange-500' },
          { label: 'Declined', value: '12', icon: 'cancel', color: 'text-gray-600 bg-gray-100', progress: 8, pColor: 'bg-gray-400' },
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">{stat.label}</p>
              <span className={`material-symbols-outlined p-1 rounded-md text-sm ${stat.color}`}>{stat.icon}</span>
            </div>
            <div className="flex items-end gap-2 mt-2">
              <p className="text-3xl font-bold">{stat.value}</p>
              {stat.change && (
                <span className="text-green-600 text-sm font-bold mb-1 flex items-center">
                  <span className="material-symbols-outlined text-sm">trending_up</span> {stat.change}
                </span>
              )}
            </div>
            {stat.progress !== undefined && (
              <div className="w-full bg-gray-100 dark:bg-gray-700 h-1.5 rounded-full mt-2 overflow-hidden">
                <div className={`h-full rounded-full ${stat.pColor}`} style={{ width: `${stat.progress}%` }}></div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex-1 flex flex-col overflow-hidden">
        {/* Tabs */}
        <div className="border-b border-gray-200 dark:border-gray-700 px-6">
          <div className="flex gap-8">
            <button className="relative py-4 text-primary text-sm font-bold tracking-wide border-b-2 border-primary">All Guests</button>
            <button className="py-4 text-gray-500 hover:text-primary transition-colors text-sm font-bold tracking-wide">Seating Plan</button>
            <button className="py-4 text-gray-500 hover:text-primary transition-colors text-sm font-bold tracking-wide">Gifts & Ty's</button>
          </div>
        </div>

        {/* Toolbar */}
        <div className="p-4 flex flex-col md:flex-row gap-4 items-center bg-gray-50/50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700">
          <div className="relative flex-1 w-full md:max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              <span className="material-symbols-outlined text-[20px]">search</span>
            </div>
            <input className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm focus:ring-primary focus:border-primary" placeholder="Search by name, email, or table..." />
          </div>
          <div className="flex gap-3 w-full md:w-auto">
             <select className="px-3 py-2.5 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm focus:ring-primary focus:border-primary">
                <option>All Sides</option>
                <option>Bride's Side</option>
                <option>Groom's Side</option>
             </select>
             <select className="px-3 py-2.5 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm focus:ring-primary focus:border-primary">
                <option>All Statuses</option>
                <option>Confirmed</option>
                <option>Pending</option>
             </select>
             <button className="p-2.5 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 hover:border-primary text-gray-500 hover:text-primary">
                <span className="material-symbols-outlined text-[20px]">filter_list</span>
             </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-900/50">
              <tr>
                <th className="px-6 py-4 text-left w-[40px]"><input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" /></th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Guest Name</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Side & Relation</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Table</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Dietary</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {guests.map((guest, idx) => (
                <tr key={guest.id} className={`group hover:bg-primary/5 transition-colors ${idx % 2 === 1 ? 'bg-gray-50/30 dark:bg-gray-800/50' : ''}`}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 rounded-full overflow-hidden flex items-center justify-center border border-gray-200" style={{ backgroundColor: guest.image ? 'transparent' : `var(--tw-colors-${guest.color}-100)`, color: `var(--tw-colors-${guest.color}-700)` }}>
                        {guest.image ? <img src={guest.image} alt="" className="h-full w-full object-cover" /> : <span className={`font-bold text-${guest.color}-700`}>{guest.initials}</span>}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-bold text-gray-900 dark:text-white">{guest.name}</div>
                        <div className="text-xs text-gray-500">{guest.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{guest.relation}</span>
                      <span className="text-xs text-gray-500">{guest.role}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={guest.status} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5 text-sm">
                        {guest.table !== '-' && guest.table !== 'Unassigned' ? <span className="material-symbols-outlined text-[18px] text-gray-400">table_restaurant</span> : null}
                        <span className={guest.table === 'Unassigned' ? 'text-gray-400 italic' : ''}>{guest.table}</span>
                    </div>
                  </td>
                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                     {guest.dietary ? (
                        <div className="flex items-center gap-1">
                            <span className={`material-symbols-outlined text-[18px] ${guest.dietary === 'Veg' ? 'text-green-600' : guest.dietary === 'Nut Allergy' ? 'text-red-400' : 'text-yellow-600'}`}>
                                {guest.dietary === 'Veg' ? 'grass' : guest.dietary === 'Nut Allergy' ? 'no_food' : 'bakery_dining'}
                            </span>
                            <span>{guest.dietary}</span>
                        </div>
                     ) : '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="text-gray-400 hover:text-primary p-1"><span className="material-symbols-outlined text-[20px]">edit</span></button>
                        <button className="text-gray-400 hover:text-red-500 p-1"><span className="material-symbols-outlined text-[20px]">delete</span></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="border-t border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center justify-between sm:px-6">
            <p className="text-sm text-gray-500">Showing <span className="font-medium">1</span> to <span className="font-medium">5</span> of <span className="font-medium">142</span> results</p>
            <div className="flex gap-1">
                <button className="p-2 border border-gray-200 dark:border-gray-600 rounded-md hover:bg-gray-50"><span className="material-symbols-outlined text-[16px]">chevron_left</span></button>
                <button className="px-3 py-1 bg-primary/10 border border-primary text-primary font-bold rounded-md text-sm">1</button>
                <button className="px-3 py-1 border border-gray-200 dark:border-gray-600 rounded-md text-sm hover:bg-gray-50">2</button>
                <button className="px-3 py-1 border border-gray-200 dark:border-gray-600 rounded-md text-sm hover:bg-gray-50">3</button>
                <span className="px-2 py-1 text-gray-400">...</span>
                <button className="p-2 border border-gray-200 dark:border-gray-600 rounded-md hover:bg-gray-50"><span className="material-symbols-outlined text-[16px]">chevron_right</span></button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default GuestList;
