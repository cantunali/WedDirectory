import React from 'react';
import { Task } from '../types';

const MOCK_TASKS: Task[] = [
  { id: '1', title: 'Draft the guest list', category: 'Guests & Invites', dueDate: 'Oct 12', status: 'Overdue' },
  { id: '2', title: 'Book the photographer', category: 'Vendors', dueDate: 'Nov 01', status: 'Pending' },
  { id: '3', title: 'Finalize menu tasting', category: 'Food & Drink', dueDate: 'Dec 15', status: 'Pending' },
  { id: '4', title: 'Order Save the Dates', category: 'Stationery', dueDate: 'Jan 10', status: 'Pending' },
  { id: '5', title: 'Select wedding dress', category: 'Attire', dueDate: 'Feb 05', status: 'Pending' },
];

const ToDoList: React.FC = () => {
  const getCatColor = (cat: string) => {
    switch(cat) {
      case 'Guests & Invites': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300';
      case 'Vendors': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      case 'Food & Drink': return 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300';
      case 'Stationery': return 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300';
      case 'Attire': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-80px)] overflow-hidden -m-4 lg:-m-8">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col w-72 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 overflow-y-auto">
             <div className="p-6 flex flex-col gap-6">
                <div>
                    <h3 className="text-xs font-bold uppercase text-primary mb-2">Filters</h3>
                    <div className="space-y-1">
                        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/10 text-primary font-bold">
                            <span className="material-symbols-outlined filled">list_alt</span> All Tasks <span className="ml-auto bg-primary text-white text-xs px-2 py-0.5 rounded-full">45</span>
                        </button>
                        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium group">
                            <span className="material-symbols-outlined text-gray-400 group-hover:text-primary">warning</span> Overdue <span className="ml-auto bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-full">2</span>
                        </button>
                        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium group">
                            <span className="material-symbols-outlined text-gray-400 group-hover:text-primary">calendar_month</span> This Month
                        </button>
                    </div>
                </div>
                <div className="h-px bg-gray-200 dark:bg-gray-800"></div>
                <div>
                     <h3 className="text-xs font-bold uppercase text-primary mb-2">By Category</h3>
                     <div className="space-y-1">
                        {['Budget & Legal', 'Guests & Invites', 'Venue & Decor', 'Food & Drink', 'Attire & Rings'].map(c => (
                            <button key={c} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium group">
                                <span className="material-symbols-outlined text-gray-400 group-hover:text-primary">folder</span> {c}
                            </button>
                        ))}
                     </div>
                </div>
             </div>
             <div className="mt-auto p-4 m-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                 <p className="font-bold text-sm">Need a Vendor?</p>
                 <p className="text-xs text-gray-500 mb-3">Find top-rated florists near you.</p>
                 <button className="w-full py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-primary font-bold text-xs rounded-lg">Browse Vendors</button>
             </div>
        </aside>

        {/* Main */}
        <div className="flex-1 flex flex-col overflow-y-auto bg-background-light dark:bg-background-dark p-6 lg:p-10">
            <div className="max-w-4xl mx-auto w-full flex flex-col gap-8 pb-20">
                {/* Header */}
                <div className="flex flex-col gap-6">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <p className="text-primary font-medium text-sm">Wedding Date: June 15, 2025 • 8 Months to go</p>
                            <h1 className="text-3xl font-black">Wedding To-Do List</h1>
                            <p className="text-gray-500 mt-1">Let's keep the momentum going, Sarah! You're doing great.</p>
                        </div>
                        <button className="flex items-center gap-2 px-6 h-12 bg-primary text-white rounded-lg font-bold shadow-lg shadow-primary/30 hover:bg-primary-600 transition-all">
                            <span className="material-symbols-outlined">add</span> Add Custom Task
                        </button>
                    </div>

                    {/* Progress */}
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex flex-col gap-3">
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <div className="p-2 bg-primary/10 rounded-full text-primary"><span className="material-symbols-outlined filled">trophy</span></div>
                                    <p className="font-bold">Overall Progress</p>
                                </div>
                                <p className="text-xl font-bold">26%</p>
                            </div>
                            <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-3">
                                <div className="bg-primary h-3 rounded-full transition-all duration-500" style={{ width: '26%' }}></div>
                            </div>
                            <div className="flex justify-between text-sm text-gray-500">
                                <p>12 of 45 tasks completed</p>
                                <p>Keep it up!</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* List */}
                <div className="flex flex-col gap-4">
                     <div className="flex items-center justify-between">
                         <h3 className="text-xl font-bold flex items-center gap-2">Upcoming Tasks <span className="bg-gray-200 text-gray-700 text-xs px-2 py-0.5 rounded-full">5</span></h3>
                         <div className="flex items-center gap-2 text-sm text-gray-500">
                             <span>Sort by:</span>
                             <select className="bg-transparent border-none font-bold text-gray-900 dark:text-white focus:ring-0 cursor-pointer"><option>Due Date (Earliest)</option></select>
                         </div>
                     </div>
                     
                     <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 divide-y divide-gray-100 dark:divide-gray-700 overflow-hidden">
                          <div className="hidden md:flex px-6 py-3 bg-gray-50 dark:bg-gray-900/50 text-xs font-bold text-gray-500 uppercase tracking-wider">
                              <div className="w-[45%] pl-8">Task Name</div>
                              <div className="w-[20%]">Category</div>
                              <div className="w-[20%]">Due Date</div>
                              <div className="w-[15%] text-right">Actions</div>
                          </div>
                          {MOCK_TASKS.map(task => (
                              <div key={task.id} className="group flex flex-col md:flex-row md:items-center px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                  <div className="flex items-center gap-4 w-full md:w-[45%]">
                                      <input type="checkbox" className="h-5 w-5 rounded border-2 border-gray-300 text-primary focus:ring-primary cursor-pointer" />
                                      <div>
                                          <p className="font-bold text-sm md:text-base">{task.title}</p>
                                          {task.status === 'Overdue' && <p className="text-red-500 text-xs font-bold md:hidden mt-1">Overdue • {task.dueDate}</p>}
                                      </div>
                                  </div>
                                  <div className="w-full md:w-[20%] pl-9 md:pl-0 mt-2 md:mt-0">
                                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCatColor(task.category)}`}>
                                          {task.category}
                                      </span>
                                  </div>
                                  <div className="w-full md:w-[20%] pl-9 md:pl-0 mt-1 md:mt-0">
                                      <div className={`flex items-center gap-2 ${task.status === 'Overdue' ? 'text-red-500 font-bold' : 'text-gray-500'}`}>
                                          <span className="material-symbols-outlined text-[18px]">event</span>
                                          <span className="text-sm">{task.dueDate}</span>
                                      </div>
                                  </div>
                                  <div className="w-full md:w-[15%] flex justify-end mt-2 md:mt-0 pl-9 md:pl-0">
                                      <button className="text-gray-400 hover:text-primary p-2 rounded-full hover:bg-primary/5"><span className="material-symbols-outlined">more_horiz</span></button>
                                  </div>
                              </div>
                          ))}
                     </div>
                </div>

                 <div className="opacity-70">
                    <button className="flex items-center gap-2 text-sm font-bold text-primary mb-2">
                        <span className="material-symbols-outlined text-[20px]">expand_more</span> Recently Completed (3)
                    </button>
                 </div>
            </div>
        </div>
    </div>
  );
};

export default ToDoList;
