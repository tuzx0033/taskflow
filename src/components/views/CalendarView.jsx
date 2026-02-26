import { useState } from 'react';
import { useI18n } from '../../store/I18nContext';
import { ChevronLeft, ChevronRight } from 'lucide-react';

function getDaysInMonth(year, month) { return new Date(year, month + 1, 0).getDate(); }
function getFirstDayOfMonth(year, month) { return new Date(year, month, 1).getDay(); }

export default function CalendarView({ tasks, onTaskClick }) {
    const { t, locale } = useI18n();
    const today = new Date();
    const [currentYear, setCurrentYear] = useState(today.getFullYear());
    const [currentMonth, setCurrentMonth] = useState(today.getMonth());

    const WEEKDAYS = [t('sun'), t('mon'), t('tue'), t('wed'), t('thu'), t('fri'), t('sat')];
    const daysInMonth = getDaysInMonth(currentYear, currentMonth);
    const firstDay = getFirstDayOfMonth(currentYear, currentMonth);
    const prevMonthDays = getDaysInMonth(currentYear, currentMonth - 1);

    const monthName = new Date(currentYear, currentMonth).toLocaleDateString(locale === 'vi' ? 'vi-VN' : 'en-US', { month: 'long', year: 'numeric' });

    const goToPrev = () => { if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(currentYear - 1); } else setCurrentMonth(currentMonth - 1); };
    const goToNext = () => { if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(currentYear + 1); } else setCurrentMonth(currentMonth + 1); };
    const goToToday = () => { setCurrentYear(today.getFullYear()); setCurrentMonth(today.getMonth()); };

    const days = [];
    for (let i = firstDay - 1; i >= 0; i--) days.push({ day: prevMonthDays - i, isCurrentMonth: false, date: null });
    for (let d = 1; d <= daysInMonth; d++) {
        const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const isToday = d === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();
        days.push({ day: d, isCurrentMonth: true, date: dateStr, isToday });
    }
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) days.push({ day: i, isCurrentMonth: false, date: null });

    const tasksByDate = {};
    for (const task of tasks) { if (task.dueDate) { if (!tasksByDate[task.dueDate]) tasksByDate[task.dueDate] = []; tasksByDate[task.dueDate].push(task); } }

    return (
        <div className="calendar-view">
            <div className="calendar-header">
                <h3 style={{ textTransform: 'capitalize' }}>{monthName}</h3>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <button className="btn btn-ghost btn-sm" onClick={goToToday}>{t('today')}</button>
                    <div className="calendar-nav">
                        <button className="calendar-nav-btn" onClick={goToPrev} aria-label="Previous"><ChevronLeft size={18} /></button>
                        <button className="calendar-nav-btn" onClick={goToNext} aria-label="Next"><ChevronRight size={18} /></button>
                    </div>
                </div>
            </div>
            <div className="calendar-grid">
                {WEEKDAYS.map(wd => <div key={wd} className="calendar-weekday">{wd}</div>)}
                {days.map((d, i) => {
                    const dayTasks = d.date ? (tasksByDate[d.date] || []) : [];
                    return (
                        <div key={i} className={`calendar-day ${!d.isCurrentMonth ? 'other-month' : ''} ${d.isToday ? 'today' : ''}`}>
                            <div className="calendar-day-number">{d.day}</div>
                            {dayTasks.slice(0, 3).map(task => (
                                <div key={task.id} className={`calendar-task ${task.priority}`} onClick={() => onTaskClick(task.id)} title={task.title}>{task.title}</div>
                            ))}
                            {dayTasks.length > 3 && <div style={{ fontSize: '10px', color: 'var(--text-muted)', paddingLeft: '6px', fontWeight: 600 }}>+{dayTasks.length - 3} {t('more')}</div>}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
