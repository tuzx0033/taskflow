import { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { useI18n } from '../../store/I18nContext';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import ListView from '../views/ListView';
import KanbanView from '../views/KanbanView';
import CalendarView from '../views/CalendarView';
import TaskDetailPanel from '../tasks/TaskDetailPanel';
import CreateTaskModal from '../tasks/CreateTaskModal';
import ToastContainer from '../shared/ToastContainer';

export default function AppShell({ onOpenAdmin }) {
    const { state } = useApp();
    const { t } = useI18n();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    // const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [activeListId, setActiveListId] = useState('l1');
    const [activeView, setActiveView] = useState('list');
    const [selectedTaskId, setSelectedTaskId] = useState(null);
    const [showCreateTask, setShowCreateTask] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterPriority, setFilterPriority] = useState(null);
    const [filterStatus, setFilterStatus] = useState(null);

    let activeList = null;
    let breadcrumbs = [];
    for (const ws of state.workspaces) {
        for (const sp of ws.spaces) {
            for (const f of sp.folders) {
                for (const l of f.lists) {
                    if (l.id === activeListId) {
                        activeList = l;
                        breadcrumbs = [ws.name, sp.name, f.name, l.name];
                    }
                }
            }
        }
    }

    let filteredTasks = activeList ? [...activeList.tasks] : [];
    if (searchQuery) {
        const q = searchQuery.toLowerCase();
        filteredTasks = filteredTasks.filter(t2 =>
            t2.title.toLowerCase().includes(q) || (t2.description && t2.description.toLowerCase().includes(q))
        );
    }
    if (filterPriority) filteredTasks = filteredTasks.filter(t2 => t2.priority === filterPriority);
    if (filterStatus) filteredTasks = filteredTasks.filter(t2 => t2.status === filterStatus);

    const selectedTask = selectedTaskId
        ? filteredTasks.find(t2 => t2.id === selectedTaskId) || (activeList && activeList.tasks.find(t2 => t2.id === selectedTaskId))
        : null;

    const renderView = () => {
        if (!activeList) {
            return (
                <div className="empty-state">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="icon">
                        <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                        <rect x="9" y="3" width="6" height="4" rx="2" />
                    </svg>
                    <h3>{t('selectList')}</h3>
                    <p>{t('selectListDesc')}</p>
                </div>
            );
        }
        switch (activeView) {
            case 'kanban':
                return <KanbanView tasks={filteredTasks} listId={activeListId} onTaskClick={setSelectedTaskId} />;
            case 'calendar':
                return <CalendarView tasks={filteredTasks} onTaskClick={setSelectedTaskId} />;
            default:
                return <ListView tasks={filteredTasks} listId={activeListId} listName={activeList.name} onTaskClick={setSelectedTaskId} onAddTask={() => setShowCreateTask(true)} />;
        }
    };

    return (
        <div className="app-shell">
            {sidebarOpen && <div className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} />}
            <Sidebar
                open={sidebarOpen}
                activeListId={activeListId}
                onSelectList={(id) => { setActiveListId(id); setSidebarOpen(false); }}
                onClose={() => setSidebarOpen(false)}
                onOpenAdmin={onOpenAdmin}
            />
            <div className="main-content">
                <TopBar
                    breadcrumbs={breadcrumbs}
                    activeView={activeView}
                    onViewChange={setActiveView}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
                    filterPriority={filterPriority}
                    filterStatus={filterStatus}
                    onFilterPriority={setFilterPriority}
                    onFilterStatus={setFilterStatus}
                    onAddTask={() => setShowCreateTask(true)}
                />
                <div className="content-area">{renderView()}</div>
            </div>

            {selectedTask && <TaskDetailPanel task={selectedTask} onClose={() => setSelectedTaskId(null)} />}
            {showCreateTask && activeList && <CreateTaskModal listId={activeListId} onClose={() => setShowCreateTask(false)} />}
            <ToastContainer />
        </div>
    );
}
