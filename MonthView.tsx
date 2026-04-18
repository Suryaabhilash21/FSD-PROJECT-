import React from 'react';
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, format, isSameMonth, isSameDay, addDays, addMonths, subMonths } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEventStore } from '@/store/useEventStore';

const FALLBACK_EVENTS = [
  { _id: 'f1', title: '🎓 Orientation Day', startDate: '2026-04-01', category: 'Cultural' },
  { _id: 'f2', title: '💻 AI/ML Workshop', startDate: '2026-04-03', category: 'Technical' },
  { _id: 'f3', title: '🏆 Sports Meet', startDate: '2026-04-07', category: 'Sports' },
  { _id: 'f4', title: '🎨 Cultural Fest', startDate: '2026-04-10', category: 'Cultural' },
  { _id: 'f5', title: '📡 Tech Symposium', startDate: '2026-04-13', category: 'Technical' },
  { _id: 'f6', title: '🤖 Hackathon', startDate: '2026-04-15', category: 'Technical' },
  { _id: 'f7', title: '⚽ Football Match', startDate: '2026-04-18', category: 'Sports' },
  { _id: 'f8', title: '🎭 Drama Night', startDate: '2026-04-20', category: 'Cultural' },
  { _id: 'f9', title: '🔬 Science Expo', startDate: '2026-04-22', category: 'Technical' },
  { _id: 'f10', title: '🎤 Debate Competition', startDate: '2026-04-24', category: 'Cultural' },
  { _id: 'f11', title: '🏃 Campus Marathon', startDate: '2026-04-27', category: 'Sports' },
  { _id: 'f12', title: '🎉 Annual Day', startDate: '2026-04-30', category: 'Cultural' },
];

const CATEGORY_COLORS: Record<string, string> = {
  Technical: 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300',
  Cultural: 'bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300',
  Sports: 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300',
};

export default function MonthView() {
  const [currentDate, setCurrentDate] = React.useState(new Date());
  
  const { events: storeEvents } = useEventStore();
  // Use store events if available, otherwise show fallback
  const events = storeEvents.length > 0 ? storeEvents : FALLBACK_EVENTS;

  const handlePrevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const handleNextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const handleToday = () => setCurrentDate(new Date());

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const dateFormat = "d";
  const rows = [];
  let days = [];
  let day = startDate;
  let formattedDate = "";

  while (day <= endDate) {
    for (let i = 0; i < 7; i++) {
      formattedDate = format(day, dateFormat);
      const cloneDay = day;

      days.push(
        <div
          key={day.toISOString()}
          className={`min-h-[120px] p-2 border-r border-b border-gray-200 dark:border-gray-800 transition-colors 
            ${!isSameMonth(day, monthStart) ? "bg-gray-50/50 text-gray-400 dark:bg-gray-900/50 dark:text-gray-600" : "bg-white dark:bg-gray-950"} 
            ${isSameDay(day, new Date()) ? "bg-blue-50/50 dark:bg-blue-900/20" : ""}
            hover:bg-gray-50 dark:hover:bg-gray-900/80`}
        >
          <div className="flex justify-between items-start">
            <span className={`text-sm font-medium ${isSameDay(day, new Date()) ? "bg-blue-600 text-white rounded-full w-7 h-7 flex items-center justify-center" : ""}`}>
              {formattedDate}
            </span>
          </div>
          {/* Event Tags */}
          <div className="mt-2 flex flex-col gap-1">
            {events.filter(e => isSameDay(new Date(e.startDate), cloneDay)).map((evt, idx) => (
              <div key={idx} className={`text-xs truncate px-2 py-1 rounded font-medium ${CATEGORY_COLORS[evt.category] || 'bg-blue-100 text-blue-700'}`}>
                {evt.title}
              </div>
            ))}
          </div>
        </div>
      );
      day = addDays(day, 1);
    }
    rows.push(
      <div className="flex w-full" key={day.toISOString()}>
        {days}
      </div>
    );
    days = [];
  }

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-950 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xl overflow-hidden premium-card">
      <div className="flex items-center justify-between px-8 py-6 glass-header">
        <div className="flex items-center gap-6">
          <h2 className="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 capitalize">
            {format(currentDate, "MMMM yyyy")}
          </h2>
          <div className="flex bg-gray-100/80 dark:bg-gray-800/80 backdrop-blur-md rounded-xl p-1.5 shadow-inner">
            <button onClick={handlePrevMonth} className="p-2 hover:bg-white dark:hover:bg-gray-700 rounded-lg transition-all duration-200 hover:shadow-md active:scale-90">
              <ChevronLeft size={22} className="text-gray-700 dark:text-gray-300" />
            </button>
            <button onClick={handleToday} className="px-4 text-sm font-bold text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors">
              Today
            </button>
            <button onClick={handleNextMonth} className="p-2 hover:bg-white dark:hover:bg-gray-700 rounded-lg transition-all duration-200 hover:shadow-md active:scale-90">
              <ChevronRight size={22} className="text-gray-700 dark:text-gray-300" />
            </button>
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-auto bg-gray-50/30 dark:bg-gray-900/10">
        <div className="w-full min-w-[800px]">
          <div className="grid grid-cols-7 w-full border-b border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-950/50 backdrop-blur-sm font-bold text-xs text-gray-400 uppercase tracking-widest">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
              <div key={d} className="text-center py-4">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 w-full">
            {rows.map((row) => (
             row.props.children
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
