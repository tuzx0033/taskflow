import { useApp } from '../../store/AppContext';
import { useI18n } from '../../store/I18nContext';
import { STATUSES, USERS } from '../../store/sampleData';
import { Check, Calendar, Plus, ChevronDown, ChevronRight } from 'lucide-react';
import { useState } from 'react';

function PriorityBadge({ priority, t }) {
    return <span className={`priority-badge ${priority}`}>{t(`priority.${priority}`)}</span>;
}

function DueDate({ date, t }) {
    if (!date) return null;
    const d = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0); d.setHours(0, 0, 0, 0);
    const diff = Math.floor((d - today) / 86400000);
    let cls = 'due-date';
    if (diff < 0) cls += ' overdue';
    else if (diff === 0) cls += ' today';
    const formatted = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return (
        <span className={cls}>
            <Calendar size={12} />
            {diff < 0 ? `${Math.abs(diff)}d ${t('overdue')}` : diff === 0 ? t('dueToday') : formatted}
        </span>
    );
}

function AssigneeAvatar({ userId }) {
    const user = USERS.find(u => u.id === userId);
    if (!user) return null;
    return <div className="assignee-avatar" style={{ background: user.color }} title={user.name}>{user.initials}</div>;
}

export default function ListView({ tasks, listId, listName, onTaskClick, onAddTask }) {
    const { dispatch, addToast } = useApp();
    const { t } = useI18n();
    const [collapsedGroups, setCollapsedGroups] = useState({});

    const grouped = {};
    for (const s of STATUSES) grouped[s] = tasks.filter(tk => tk.status === s);

    const toggleGroup = (s) => setCollapsedGroups(p => ({ ...p, [s]: !p[s] }));

    const handleToggleComplete = (e, task) => {
        e.stopPropagation();
        const newStatus = task.status === 'done' ? 'todo' : 'done';
        dispatch({ type: 'UPDATE_TASK', taskId: task.id, updates: { status: newStatus } });
        addToast(`"${task.title}" ${newStatus === 'done' ? t('taskCompleted') : t('taskReopened')}`, 'success');
    };

    return (
        <div>
            <div className="list-view-header">
                <h1 className="list-view-title">{listName}</h1>
                <div className="list-view-actions">
                    <button className="btn btn-primary" onClick={onAddTask}><Plus size={16} /> {t('addTask')}</button>
                </div>
            </div>

            {STATUSES.map(status => {
                const statusTasks = grouped[status];
                if (statusTasks.length === 0) return null;
                const isCollapsed = collapsedGroups[status];
                return (
                    <div key={status} className="status-group">
                        <div className="status-group-header" onClick={() => toggleGroup(status)}>
                            {isCollapsed ? <ChevronRight size={16} /> : <ChevronDown size={16} />}
                            <span className={`status-dot ${status}`} />
                            <span className="status-group-name">{t(`status.${status}`)}</span>
                            <span className="status-group-count">{statusTasks.length}</span>
                        </div>
                        {!isCollapsed && statusTasks.map(task => {
                            const completedSubtasks = task.subtasks?.filter(s => s.completed).length || 0;
                            const totalSubtasks = task.subtasks?.length || 0;
                            return (
                                <div key={task.id} className="task-list-row" onClick={() => onTaskClick(task.id)}>
                                    <div className={`checkbox ${task.status === 'done' ? 'checked' : ''}`} onClick={(e) => handleToggleComplete(e, task)} role="checkbox" aria-checked={task.status === 'done'}>
                                        {task.status === 'done' && <Check size={12} />}
                                    </div>
                                    <span className={`task-title ${task.status === 'done' ? 'completed' : ''}`}>{task.title}</span>
                                    <div className="task-meta">
                                        {totalSubtasks > 0 && (
                                            <div className="subtask-progress">
                                                <div className="subtask-progress-bar"><div className="subtask-progress-fill" style={{ width: `${(completedSubtasks / totalSubtasks) * 100}%` }} /></div>
                                                <span>{completedSubtasks}/{totalSubtasks}</span>
                                            </div>
                                        )}
                                        <PriorityBadge priority={task.priority} t={t} />
                                        <DueDate date={task.dueDate} t={t} />
                                        <AssigneeAvatar userId={task.assignee} />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                );
            })}

            {tasks.length === 0 && (
                <div className="empty-state">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="icon">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
                        <line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" />
                    </svg>
                    <h3>{t('noTasksYet')}</h3>
                    <p>{t('noTasksDesc')}</p>
                    <button className="btn btn-primary" onClick={onAddTask} style={{ marginTop: '16px' }}><Plus size={16} /> {t('addTask')}</button>
                </div>
            )}
        </div>
    );
}
