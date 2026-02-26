import { useState } from 'react';
import { useI18n } from '../../store/I18nContext';
import { Search, List, Columns3, Calendar, Menu, Plus, Filter } from 'lucide-react';
import { PRIORITIES, STATUSES } from '../../store/sampleData';

export default function TopBar({
    breadcrumbs, activeView, onViewChange, searchQuery, onSearchChange,
    onToggleSidebar, filterPriority, filterStatus, onFilterPriority, onFilterStatus, onAddTask
}) {
    const { t } = useI18n();
    const [showFilters, setShowFilters] = useState(false);

    return (
        <div className="topbar">
            <div className="topbar-left">
                <button className="hamburger-btn" onClick={onToggleSidebar} aria-label="Toggle sidebar">
                    <Menu size={20} />
                </button>
                <div className="breadcrumbs">
                    {breadcrumbs.map((crumb, i) => (
                        <span key={i}>
                            {i > 0 && <span className="sep" style={{ margin: '0 2px' }}>/</span>}
                            <span className={i === breadcrumbs.length - 1 ? 'current' : ''}>{crumb}</span>
                        </span>
                    ))}
                </div>
            </div>

            <div className="topbar-center">
                <div className="view-switcher">
                    <button className={`view-switcher-btn ${activeView === 'list' ? 'active' : ''}`} onClick={() => onViewChange('list')}>
                        <List size={16} /> <span>{t('list')}</span>
                    </button>
                    <button className={`view-switcher-btn ${activeView === 'kanban' ? 'active' : ''}`} onClick={() => onViewChange('kanban')}>
                        <Columns3 size={16} /> <span>{t('board')}</span>
                    </button>
                    <button className={`view-switcher-btn ${activeView === 'calendar' ? 'active' : ''}`} onClick={() => onViewChange('calendar')}>
                        <Calendar size={16} /> <span>{t('calendar')}</span>
                    </button>
                </div>
            </div>

            <div className="topbar-right">
                <div className="search-input-wrapper">
                    <Search size={16} className="search-icon" />
                    <input type="text" className="search-input" placeholder={t('searchTasks')} value={searchQuery} onChange={e => onSearchChange(e.target.value)} />
                </div>
                <button className="btn-icon" onClick={() => setShowFilters(!showFilters)} title={t('filters')} style={filterPriority || filterStatus ? { color: 'var(--primary)', background: 'var(--primary-50)' } : {}}>
                    <Filter size={18} />
                </button>
                <button className="btn btn-primary btn-sm" onClick={onAddTask} style={{ gap: '4px' }}>
                    <Plus size={16} /> {t('task')}
                </button>
            </div>

            {showFilters && (
                <div style={{
                    position: 'absolute', top: 'var(--topbar-height)', right: '24px',
                    background: 'var(--bg-secondary)', border: '1px solid var(--border-light)',
                    borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)',
                    padding: '16px', zIndex: 200, minWidth: '280px', animation: 'scaleIn 0.15s ease',
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                        <span style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>{t('filters')}</span>
                        {(filterPriority || filterStatus) && (
                            <button className="btn btn-ghost btn-sm" onClick={() => { onFilterPriority(null); onFilterStatus(null); }}>{t('clearAll')}</button>
                        )}
                    </div>
                    <div style={{ marginBottom: '12px' }}>
                        <label className="form-label" style={{ marginBottom: '6px', display: 'block' }}>{t('priority')}</label>
                        <div className="filter-bar">
                            {PRIORITIES.map(p => (
                                <button key={p} className={`filter-chip ${filterPriority === p ? 'active' : ''}`} onClick={() => onFilterPriority(filterPriority === p ? null : p)}>
                                    {t(`priority.${p}`)}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <label className="form-label" style={{ marginBottom: '6px', display: 'block' }}>{t('status')}</label>
                        <div className="filter-bar">
                            {STATUSES.map(s => (
                                <button key={s} className={`filter-chip ${filterStatus === s ? 'active' : ''}`} onClick={() => onFilterStatus(filterStatus === s ? null : s)}>
                                    {t(`status.${s}`)}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
