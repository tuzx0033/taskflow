import { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { useI18n } from '../../store/I18nContext';
import { STATUSES, USERS } from '../../store/sampleData';
import { Calendar, GripVertical } from 'lucide-react';

export default function KanbanView({ tasks, listId, onTaskClick }) {
    const { dispatch, addToast } = useApp();
    const { t } = useI18n();
    const [draggedTask, setDraggedTask] = useState(null);
    const [dragOverColumn, setDragOverColumn] = useState(null);

    const grouped = {};
    for (const s of STATUSES) grouped[s] = tasks.filter(tk => tk.status === s);

    const handleDragStart = (e, task) => {
        setDraggedTask(task);
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', task.id);
        requestAnimationFrame(() => e.target.classList.add('dragging'));
    };

    const handleDragEnd = (e) => { e.target.classList.remove('dragging'); setDraggedTask(null); setDragOverColumn(null); };

    const handleDragOver = (e, status) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; setDragOverColumn(status); };

    const handleDragLeave = (e, status) => { if (e.currentTarget.contains(e.relatedTarget)) return; if (dragOverColumn === status) setDragOverColumn(null); };

    const handleDrop = (e, newStatus) => {
        e.preventDefault(); setDragOverColumn(null);
        if (draggedTask && draggedTask.status !== newStatus) {
            dispatch({ type: 'MOVE_TASK', taskId: draggedTask.id, newStatus });
            addToast(`"${draggedTask.title}" ${t('movedTo')} ${t(`status.${newStatus}`)}`, 'success');
        }
        setDraggedTask(null);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div className="kanban-board">
                {STATUSES.map(status => (
                    <div key={status} className={`kanban-column ${dragOverColumn === status ? 'drag-over' : ''}`}
                        onDragOver={(e) => handleDragOver(e, status)} onDragLeave={(e) => handleDragLeave(e, status)} onDrop={(e) => handleDrop(e, status)}>
                        <div className={`kanban-column-header ${status}`}>
                            <div className="kanban-column-title">
                                <span className={`status-dot ${status}`} />
                                {t(`status.${status}`)}
                            </div>
                            <span className="kanban-column-count">{grouped[status].length}</span>
                        </div>
                        <div className="kanban-column-cards">
                            {grouped[status].map(task => {
                                const user = USERS.find(u => u.id === task.assignee);
                                const completedSt = task.subtasks?.filter(s => s.completed).length || 0;
                                const totalSt = task.subtasks?.length || 0;
                                return (
                                    <div key={task.id} className="kanban-card" draggable onDragStart={(e) => handleDragStart(e, task)} onDragEnd={handleDragEnd} onClick={() => onTaskClick(task.id)}>
                                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '6px' }}>
                                            <GripVertical size={14} style={{ color: 'var(--gray-300)', marginTop: '2px', flexShrink: 0, cursor: 'grab' }} />
                                            <div style={{ flex: 1 }}>
                                                <div className="kanban-card-title">{task.title}</div>
                                                <div className="kanban-card-meta">
                                                    <span className={`priority-badge ${task.priority}`} style={{ fontSize: '10px', padding: '1px 6px' }}>{t(`priority.${task.priority}`)}</span>
                                                    {task.dueDate && (
                                                        <span className="due-date" style={{ fontSize: '11px' }}>
                                                            <Calendar size={10} />
                                                            {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                                        </span>
                                                    )}
                                                    {totalSt > 0 && (
                                                        <div className="subtask-progress">
                                                            <div className="subtask-progress-bar"><div className="subtask-progress-fill" style={{ width: `${(completedSt / totalSt) * 100}%` }} /></div>
                                                            <span>{completedSt}/{totalSt}</span>
                                                        </div>
                                                    )}
                                                    <div style={{ flex: 1 }} />
                                                    {user && <div className="assignee-avatar" style={{ background: user.color, width: '22px', height: '22px', fontSize: '10px' }} title={user.name}>{user.initials}</div>}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                            {grouped[status].length === 0 && (
                                <div style={{ padding: '24px 12px', textAlign: 'center', color: 'var(--text-muted)', fontSize: 'var(--text-xs)', border: '2px dashed var(--gray-200)', borderRadius: 'var(--radius-md)' }}>
                                    {t('dropTasksHere')}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
