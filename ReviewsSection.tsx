import React, { useState } from 'react';
import { Calendar as CalendarIcon, Info, ChevronLeft, ChevronRight, Check } from 'lucide-react';

interface PreOrderCalendarProps {
  selectedDate: string; // YYYY-MM-DD
  onDateChange: (date: string) => void;
  timeSlot: string;
  onTimeSlotChange: (slot: string) => void;
}

export const PreOrderCalendar: React.FC<PreOrderCalendarProps> = ({
  selectedDate,
  onDateChange,
  timeSlot,
  onTimeSlotChange,
}) => {
  // Get today's date
  const today = new Date();
  
  // Earliest available date is today + 2 days
  const minSelectableDate = new Date();
  minSelectableDate.setDate(today.getDate() + 2);
  minSelectableDate.setHours(0, 0, 0, 0);

  // Set the default displayed month in the calendar (starts on the minSelectableDate's month)
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date(minSelectableDate));

  // Time Slots
  const timeSlots = [
    '11:00 AM - 1:00 PM (Morning Fresh)',
    '1:00 PM - 3:00 PM (Afternoon Treat)',
    '3:00 PM - 5:00 PM (Tea Time Special)',
    '5:00 PM - 7:00 PM (Evening Warmth)',
  ];

  // Helper to generate days for the current month view
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);
    
    const daysInMonth = lastDayOfMonth.getDate();
    const startDayOfWeek = firstDayOfMonth.getDay(); // 0 is Sunday, 1 is Monday...

    const daysArray: (Date | null)[] = [];

    // Pad days from the previous month
    for (let i = 0; i < startDayOfWeek; i++) {
      daysArray.push(null);
    }

    // Add days of the current month
    for (let d = 1; d <= daysInMonth; d++) {
      daysArray.push(new Date(year, month, d));
    }

    return daysArray;
  };

  const days = getDaysInMonth(currentMonth);

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const formatDateString = (date: Date) => {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const isDateSelectable = (date: Date | null) => {
    if (!date) return false;
    const compareDate = new Date(date);
    compareDate.setHours(0, 0, 0, 0);
    return compareDate >= minSelectableDate;
  };

  const isToday = (date: Date | null) => {
    if (!date) return false;
    const compareDate = new Date(date);
    return (
      compareDate.getDate() === today.getDate() &&
      compareDate.getMonth() === today.getMonth() &&
      compareDate.getFullYear() === today.getFullYear()
    );
  };

  const isSelected = (date: Date | null) => {
    if (!date) return false;
    return formatDateString(date) === selectedDate;
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handleDayClick = (date: Date | null) => {
    if (date && isDateSelectable(date)) {
      onDateChange(formatDateString(date));
    }
  };

  // Human-readable formatted minimum date
  const minDateFormatted = minSelectableDate.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="bg-white p-6 rounded-2xl border border-brand-peach/40 shadow-xs">
      <div className="flex items-center space-x-2 text-brand-cocoa font-semibold text-lg mb-4">
        <CalendarIcon className="w-5 h-5 text-brand-honey" />
        <h3 className="font-serif">Choose Pre-Order Date</h3>
      </div>

      {/* Info notice explaining the 2-day fermentation and bake delay */}
      <div className="flex items-start space-x-2.5 p-3.5 rounded-xl bg-brand-light-peach border border-brand-peach/30 text-xs text-brand-cocoa/90 mb-6">
        <Info className="w-4 h-4 text-brand-honey flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-medium">Why the 2-day buffer period?</p>
          <p className="leading-relaxed">
            Irha's microbakery craft is built on slow 36-hour sourdough fermentation and small-batch baking. Earliest delivery/pickup is available <strong className="text-brand-honey">{minDateFormatted}</strong> (2 days from today).
          </p>
        </div>
      </div>

      {/* Calendar Controller */}
      <div className="border border-brand-peach/20 rounded-xl overflow-hidden mb-6">
        <div className="flex items-center justify-between bg-brand-light-peach/45 px-4 py-3 border-b border-brand-peach/25">
          <button
            type="button"
            onClick={prevMonth}
            className="p-1 rounded-lg hover:bg-brand-peach/20 text-brand-cocoa transition-all duration-200"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="font-serif font-bold text-brand-cocoa">
            {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
          </span>
          <button
            type="button"
            onClick={nextMonth}
            className="p-1 rounded-lg hover:bg-brand-peach/20 text-brand-cocoa transition-all duration-200"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Days of week header */}
        <div className="grid grid-cols-7 text-center py-2 bg-brand-light-peach/10 text-xs font-mono font-semibold text-brand-cocoa/60 border-b border-brand-peach/15">
          <span>Sun</span>
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 text-center gap-1 p-2 bg-white text-sm">
          {days.map((day, index) => {
            const selectable = isDateSelectable(day);
            const active = isSelected(day);
            const current = isToday(day);

            if (!day) {
              return <div key={`empty-${index}`} className="aspect-square"></div>;
            }

            return (
              <button
                key={`day-${index}`}
                type="button"
                disabled={!selectable}
                onClick={() => handleDayClick(day)}
                className={`aspect-square flex flex-col items-center justify-center rounded-xl transition-all duration-200 text-xs relative ${
                  active
                    ? 'bg-brand-cocoa text-white font-bold shadow-xs scale-102 z-10'
                    : selectable
                    ? 'hover:bg-brand-peach/30 text-brand-cocoa font-medium cursor-pointer'
                    : 'text-brand-cocoa/25 cursor-not-allowed line-through'
                }`}
              >
                <span>{day.getDate()}</span>
                {current && (
                  <span className={`absolute bottom-1.5 h-1 w-1 rounded-full ${active ? 'bg-white' : 'bg-brand-honey'}`}></span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected date confirmation badge */}
      {selectedDate ? (
        <div className="flex items-center space-x-2 bg-brand-peach/20 border border-brand-peach/40 px-4 py-3 rounded-xl mb-6">
          <Check className="w-4 h-4 text-brand-honey" />
          <span className="text-xs text-brand-cocoa/90 font-medium">
            Pre-order Date Confirmed:{' '}
            <strong className="text-brand-cocoa">
              {new Date(selectedDate).toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </strong>
          </span>
        </div>
      ) : (
        <div className="bg-red-50 border border-red-100 text-red-600 text-xs p-3 rounded-xl mb-6">
          Please click an available date in the calendar above.
        </div>
      )}

      {/* Time Slot Selection */}
      <div className="space-y-2">
        <label className="block text-xs uppercase font-mono tracking-wider text-brand-cocoa/60 font-semibold">
          Select Delivery / Pickup Time Slot
        </label>
        <div className="grid grid-cols-1 gap-2">
          {timeSlots.map((slot) => {
            const isSlotActive = timeSlot === slot;
            return (
              <button
                key={slot}
                type="button"
                onClick={() => onTimeSlotChange(slot)}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-medium border transition-all duration-200 flex items-center justify-between ${
                  isSlotActive
                    ? 'bg-brand-light-peach border-brand-honey text-brand-cocoa font-semibold glow-gold'
                    : 'bg-white border-brand-peach/25 text-brand-cocoa/75 hover:bg-brand-light-peach/40'
                }`}
              >
                <span>{slot}</span>
                {isSlotActive && <span className="h-2 w-2 rounded-full bg-brand-honey"></span>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
