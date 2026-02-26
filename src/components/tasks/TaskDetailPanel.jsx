import { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { useI18n } from '../../store/I18nContext';
import { USERS, STATUSES, PRIORITIES } from '../../store/sampleData';
import { X, Trash2, Plus, CheckSquare, ListChecks } from 'lucide-react';

export default function TaskDetailPanel({ task, onClose }) {
    const { dispatch, addToast } = useApp();
    const { t, locale } = useI18n();
    const [title, setTitle] = useState(task.title);
    const [description, setDescription] = useState(task.description || '');
    const [status, setStatus] = useState(task.status);
    const [priority, setPriority] = useState(task.priority);
    const [assignee, setAssignee] = useState(task.assignee || '');
    const [dueDate, setDueDate] = useState(task.dueDate || '');
    const [newSubtask, setNewSubtask] = useState('');
    const [newCheckItem, setNewCheckItem] = useState('');

    const handleSave = (updates) => dispatch({ type: 'UPDATE_TASK', taskId: task.id, updates });
    const handleTitleBlur = () => { if (title.trim() && title !== task.title) handleSave({ title: title.trim() }); };
    const handleDescBlur = () => { if (description !== task.description) handleSave({ description }); };
    const handleStatusChange = (v) => { setStatus(v); handleSave({ status: v }); };
    const handlePriorityChange = (v) => { setPriority(v); handleSave({ priority: v }); };
    const handleAssigneeChange = (v) => { setAssignee(v); handleSave({ assignee: v || null }); };
    const handleDueDateChange = (v) => { setDueDate(v); handleSave({ dueDate: v || null }); };

    const handleDelete = () => {
        dispatch({ type: 'DELETE_TASK', taskId: task.id });
        addToast(`"${task.title}" ${t('taskDeleted')}`, 'info');
        onClose();
    };

    const handleAddSubtask = () => { if (!newSubtask.trim()) return; dispatch({ type: 'ADD_SUBTASK', taskId: task.id, title: newSubtask.trim() }); setNewSubtask(''); };
    const handleAddCheckItem = () => { if (!newCheckItem.trim()) return; dispatch({ type: 'ADD_CHECKLIST_ITEM', taskId: task.id, title: newCheckItem.trim() }); setNewCheckItem(''); };

    const completedSubtasks = task.subtasks?.filter(s => s.completed).length || 0;
    const totalSubtasks = task.subtasks?.length || 0;
    const completedChecklist = task.checklist?.filter(c => c.completed).length || 0;
    const totalChecklist = task.checklist?.length || 0;

    return (
        <div className="task-detail-overlay" onClick={onClose}>
            <div className="task-detail-panel" onClick={e => e.stopPropagation()}>
                <div className="task-detail-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span className={`status-dot ${status}`} style={{ width: '12px', height: '12px' }} />
                        <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-secondary)' }}>{t(`status.${status}`)}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '4px' }}>
                        <button className="btn btn-danger btn-sm" onClick={handleDelete}><Trash2 size={14} /> {t('delete')}</button>
                        <button className="btn-icon" onClick={onClose} aria-label="Close"><X size={20} /></button>
                    </div>
                </div>

                <div className="task-detail-body">
                    <div className="task-detail-section">
                        <input type="text" className="task-detail-title-input" value={title} onChange={e => setTitle(e.target.value)} onBlur={handleTitleBlur} placeholder={t('taskTitle')} />
                    </div>

                    <div className="task-detail-section">
                        <label>{t('description')}</label>
                        <textarea className="task-detail-desc" value={description} onChange={e => setDescription(e.target.value)} onBlur={handleDescBlur} placeholder={t('addDescription')} />
                    </div>

                    <div className="task-detail-row">
                        <div className="detail-field">
                            <label>{t('status')}</label>
                            <select className="detail-select" value={status} onChange={e => handleStatusChange(e.target.value)}>
                                {STATUSES.map(s => <option key={s} value={s}>{t(`status.${s}`)}</option>)}
                            </select>
                        </div>
                        <div className="detail-field">
                            <label>{t('priority')}</label>
                            <select className="detail-select" value={priority} onChange={e => handlePriorityChange(e.target.value)}>
                                {PRIORITIES.map(p => <option key={p} value={p}>{t(`priority.${p}`)}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="task-detail-row">
                        <div className="detail-field">
                            <label>{t('assignee')}</label>
                            <select className="detail-select" value={assignee} onChange={e => handleAssigneeChange(e.target.value)}>
                                <option value="">{t('unassigned')}</option>
                                {USERS.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                            </select>
                        </div>
                        <div className="detail-field">
                            <label>{t('dueDate')}</label>
                            <input type="date" className="detail-input" value={dueDate} onChange={e => handleDueDateChange(e.target.value)} />
                        </div>
                    </div>

                    <div className="task-detail-section">
                        <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <ListChecks size={14} /> {t('subtasks')} {totalSubtasks > 0 && <span style={{ fontWeight: 400 }}>({completedSubtasks}/{totalSubtasks})</span>}
                        </label>
                        {totalSubtasks > 0 && <div style={{ marginBottom: '8px' }}><div className="subtask-progress-bar" style={{ width: '100%', height: '6px', marginBottom: '8px' }}><div className="subtask-progress-fill" style={{ width: `${(completedSubtasks / totalSubtasks) * 100}%` }} /></div></div>}
                        <div className="subtask-list">
                            {task.subtasks?.map(st => (
                                <div key={st.id} className="subtask-item">
                                    <input type="checkbox" checked={st.completed} onChange={() => dispatch({ type: 'TOGGLE_SUBTASK', taskId: task.id, subtaskId: st.id })} />
                                    <span className={`subtask-text ${st.completed ? 'completed' : ''}`}>{st.title}</span>
                                    <button className="delete-btn" onClick={() => dispatch({ type: 'DELETE_SUBTASK', taskId: task.id, subtaskId: st.id })}><X size={14} /></button>
                                </div>
                            ))}
                        </div>
                        <div className="add-subtask-input">
                            <input type="text" placeholder={t('addSubtask')} value={newSubtask} onChange={e => setNewSubtask(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleAddSubtask()} />
                            <button className="btn btn-ghost btn-sm" onClick={handleAddSubtask}><Plus size={14} /></button>
                        </div>
                    </div>

                    <div className="task-detail-section">
                        <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <CheckSquare size={14} /> {t('checklist')} {totalChecklist > 0 && <span style={{ fontWeight: 400 }}>({completedChecklist}/{totalChecklist})</span>}
                        </label>
                        {totalChecklist > 0 && <div style={{ marginBottom: '8px' }}><div className="subtask-progress-bar" style={{ width: '100%', height: '6px', marginBottom: '8px' }}><div className="subtask-progress-fill" style={{ width: `${(completedChecklist / totalChecklist) * 100}%`, background: 'var(--success)' }} /></div></div>}
                        <div className="subtask-list">
                            {task.checklist?.map(ci => (
                                <div key={ci.id} className="subtask-item">
                                    <input type="checkbox" checked={ci.completed} onChange={() => dispatch({ type: 'TOGGLE_CHECKLIST_ITEM', taskId: task.id, itemId: ci.id })} />
                                    <span className={`subtask-text ${ci.completed ? 'completed' : ''}`}>{ci.title}</span>
                                    <button className="delete-btn" onClick={() => dispatch({ type: 'DELETE_CHECKLIST_ITEM', taskId: task.id, itemId: ci.id })}><X size={14} /></button>
                                </div>
                            ))}
                        </div>
                        <div className="add-subtask-input">
                            <input type="text" placeholder={t('addChecklistItem')} value={newCheckItem} onChange={e => setNewCheckItem(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleAddCheckItem()} />
                            <button className="btn btn-ghost btn-sm" onClick={handleAddCheckItem}><Plus size={14} /></button>
                        </div>
                    </div>

                    <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '16px', marginTop: '8px' }}>
                        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                            {t('created')} {new Date(task.createdAt).toLocaleDateString(locale === 'vi' ? 'vi-VN' : 'en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
