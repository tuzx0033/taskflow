import { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { useI18n } from '../../store/I18nContext';
import { USERS, STATUSES, PRIORITIES } from '../../store/sampleData';
import { X } from 'lucide-react';

export default function CreateTaskModal({ listId, onClose }) {
    const { dispatch, addToast } = useApp();
    const { t } = useI18n();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState('todo');
    const [priority, setPriority] = useState('none');
    const [assignee, setAssignee] = useState('');
    const [dueDate, setDueDate] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        dispatch({ type: 'ADD_TASK', listId, task: { title: title.trim(), description, status, priority, assignee: assignee || null, dueDate: dueDate || null } });
        addToast(`"${title.trim()}" ${t('taskCreated')}`, 'success');
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>{t('createNewTask')}</h2>
                    <button className="btn-icon" onClick={onClose} aria-label="Close"><X size={20} /></button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        <div className="form-group">
                            <label className="form-label">{t('title')} *</label>
                            <input type="text" className="form-input" value={title} onChange={e => setTitle(e.target.value)} placeholder={t('whatNeedsDone')} autoFocus required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">{t('description')}</label>
                            <textarea className="form-textarea" value={description} onChange={e => setDescription(e.target.value)} placeholder={t('addMoreDetails')} />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <div className="form-group">
                                <label className="form-label">{t('status')}</label>
                                <select className="form-select" value={status} onChange={e => setStatus(e.target.value)}>
                                    {STATUSES.map(s => <option key={s} value={s}>{t(`status.${s}`)}</option>)}
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">{t('priority')}</label>
                                <select className="form-select" value={priority} onChange={e => setPriority(e.target.value)}>
                                    {PRIORITIES.map(p => <option key={p} value={p}>{t(`priority.${p}`)}</option>)}
                                </select>
                            </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <div className="form-group">
                                <label className="form-label">{t('assignee')}</label>
                                <select className="form-select" value={assignee} onChange={e => setAssignee(e.target.value)}>
                                    <option value="">{t('unassigned')}</option>
                                    {USERS.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">{t('dueDate')}</label>
                                <input type="date" className="form-input" value={dueDate} onChange={e => setDueDate(e.target.value)} />
                            </div>
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-ghost" onClick={onClose}>{t('cancel')}</button>
                        <button type="submit" className="btn btn-primary" disabled={!title.trim()}>{t('createTask')}</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
