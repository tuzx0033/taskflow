import { useState, useMemo } from 'react';
import { useAuth } from '../../store/AuthContext';
import { useApp } from '../../store/AppContext';
import {
    Zap, Users, ClipboardList, Shield, Trash2, ArrowLeft, LogOut, Search, UserPlus,
    BarChart3, Calendar, AlertTriangle, CheckCircle2, Clock, TrendingUp, FolderOpen,
    ListChecks, Target, Activity
} from 'lucide-react';

function collectAllTasks(workspaces) {
    const tasks = [];
    const spaces = [];
    let totalLists = 0;
    let totalSpaces = 0;
    let totalFolders = 0;

    for (const ws of workspaces) {
        for (const sp of ws.spaces) {
            totalSpaces++;
            const spaceTasks = [];
            for (const f of sp.folders) {
                totalFolders++;
                totalLists += f.lists.length;
                for (const l of f.lists) {
                    for (const t of l.tasks) {
                        tasks.push({ ...t, spaceName: sp.name, spaceColor: sp.color, listName: l.name });
                        spaceTasks.push(t);
                    }
                }
            }
            spaces.push({ name: sp.name, color: sp.color, tasks: spaceTasks });
        }
    }
    return { tasks, spaces, totalLists, totalSpaces, totalFolders };
}

export default function AdminPage({ onBack }) {
    const { currentUser, users, deleteUser, logout } = useAuth();
    const { state } = useApp();
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState('dashboard');

    const { tasks: allTasks, spaces, totalLists, totalSpaces, totalFolders } = useMemo(
        () => collectAllTasks(state.workspaces), [state.workspaces]
    );

    const todayStr = new Date().toISOString().split('T')[0];
    const totalTasks = allTasks.length;
    const doneTasks = allTasks.filter(t => t.status === 'done').length;
    const inProgressTasks = allTasks.filter(t => t.status === 'in-progress').length;
    const todoTasks = allTasks.filter(t => t.status === 'todo').length;
    const reviewTasks = allTasks.filter(t => t.status === 'review').length;
    const overdueTasks = allTasks.filter(t => t.dueDate && t.dueDate < todayStr && t.status !== 'done');
    const urgentTasks = allTasks.filter(t => t.priority === 'urgent' && t.status !== 'done');
    const completionRate = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

    const statusData = [
        { label: 'Cần làm', value: todoTasks, color: 'var(--gray-400)' },
        { label: 'Đang làm', value: inProgressTasks, color: 'var(--info)' },
        { label: 'Đang review', value: reviewTasks, color: 'var(--warning)' },
        { label: 'Hoàn thành', value: doneTasks, color: 'var(--success)' },
    ];

    const priorityData = [
        { label: 'Khẩn cấp', value: allTasks.filter(t => t.priority === 'urgent').length, color: 'var(--danger)' },
        { label: 'Cao', value: allTasks.filter(t => t.priority === 'high').length, color: 'var(--accent)' },
        { label: 'Trung bình', value: allTasks.filter(t => t.priority === 'medium').length, color: 'var(--warning)' },
        { label: 'Thấp', value: allTasks.filter(t => t.priority === 'low').length, color: 'var(--info)' },
        { label: 'Không', value: allTasks.filter(t => t.priority === 'none').length, color: 'var(--gray-400)' },
    ];

    const assigneeData = useMemo(() => {
        const map = {};
        for (const t of allTasks) {
            const key = t.assignee || 'unassigned';
            if (!map[key]) map[key] = { total: 0, done: 0 };
            map[key].total++;
            if (t.status === 'done') map[key].done++;
        }
        return Object.entries(map)
            .map(([id, d]) => {
                const user = state.users?.find(u => u.id === id);
                return { id, name: user?.name || 'Chưa giao', initials: user?.initials || '?', ...d };
            })
            .sort((a, b) => b.total - a.total);
    }, [allTasks, state.users]);

    const upcomingDeadlines = allTasks
        .filter(t => t.dueDate && t.status !== 'done' && t.dueDate >= todayStr)
        .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
        .slice(0, 6);

    const filteredUsers = users.filter(u =>
        u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleDelete = (userId) => {
        if (window.confirm('Bạn có chắc muốn xóa người dùng này?')) {
            deleteUser(userId);
        }
    };

    const stats = [
        { label: 'Tổng người dùng', value: users.length, icon: Users, color: 'var(--primary)' },
        { label: 'Tổng công việc', value: totalTasks, icon: ClipboardList, color: 'var(--accent)' },
        { label: 'Hoàn thành', value: doneTasks, icon: CheckCircle2, color: 'var(--success)' },
        { label: 'Đang làm', value: inProgressTasks, icon: Activity, color: 'var(--info)' },
        { label: 'Quá hạn', value: overdueTasks.length, icon: AlertTriangle, color: 'var(--danger)' },
        { label: 'Tỷ lệ hoàn thành', value: completionRate + '%', icon: TrendingUp, color: completionRate >= 50 ? 'var(--success)' : 'var(--warning)' },
    ];

    return (
        <div className="admin-page">
            <div className="admin-sidebar">
                <div className="admin-sidebar-header">
                    <div className="auth-logo" style={{ gap: 8 }}>
                        <div className="auth-logo-icon" style={{ width: 28, height: 28 }}><Zap size={16} /></div>
                        <span style={{ fontSize: 16 }}>TaskFlow</span>
                    </div>
                    <span className="admin-badge"><Shield size={12} /> Admin</span>
                </div>

                <nav className="admin-nav">
                    <button className={`admin-nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
                        <BarChart3 size={18} /> Dashboard
                    </button>
                    <button className={`admin-nav-item ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>
                        <Users size={18} /> Quản lý Users
                    </button>
                </nav>

                <div className="admin-sidebar-footer">
                    <button className="admin-nav-item" onClick={onBack}>
                        <ArrowLeft size={18} /> Về TaskFlow
                    </button>
                    <button className="admin-nav-item danger" onClick={logout}>
                        <LogOut size={18} /> Đăng xuất
                    </button>
                </div>
            </div>

            <div className="admin-main">
                <div className="admin-topbar">
                    <h2>{activeTab === 'dashboard' ? 'Dashboard' : 'Quản lý người dùng'}</h2>
                    <div className="admin-user-info">
                        <div className="avatar" style={{ width: 32, height: 32, fontSize: 12 }}>{currentUser?.initials}</div>
                        <span>{currentUser?.name}</span>
                    </div>
                </div>

                <div className="admin-content">
                    {activeTab === 'dashboard' && (
                        <>
                            {/* Stat Cards */}
                            <div className="admin-stats-grid">
                                {stats.map((s, i) => (
                                    <div key={i} className="admin-stat-card">
                                        <div className="admin-stat-icon" style={{ background: s.color + '15', color: s.color }}>
                                            <s.icon size={22} />
                                        </div>
                                        <div className="admin-stat-info">
                                            <span className="admin-stat-value">{s.value}</span>
                                            <span className="admin-stat-label">{s.label}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="admin-grid-2col">
                                {/* Status Distribution */}
                                <div className="admin-card">
                                    <h3><ListChecks size={18} /> Phân bố trạng thái</h3>
                                    <div className="admin-card-body">
                                        <div className="admin-progress-bar-stacked">
                                            {statusData.map((s, i) => (
                                                <div key={i} className="admin-progress-segment" style={{ width: totalTasks > 0 ? (s.value / totalTasks * 100) + '%' : '0%', background: s.color }} title={`${s.label}: ${s.value}`} />
                                            ))}
                                        </div>
                                        <div className="admin-chart-legend">
                                            {statusData.map((s, i) => (
                                                <div key={i} className="admin-legend-item">
                                                    <span className="admin-legend-dot" style={{ background: s.color }} />
                                                    <span className="admin-legend-label">{s.label}</span>
                                                    <span className="admin-legend-value">{s.value}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="admin-bar-chart">
                                            {statusData.map((s, i) => (
                                                <div key={i} className="admin-bar-row">
                                                    <span className="admin-bar-label">{s.label}</span>
                                                    <div className="admin-bar-track">
                                                        <div className="admin-bar-fill" style={{ width: totalTasks > 0 ? (s.value / totalTasks * 100) + '%' : '0%', background: s.color }} />
                                                    </div>
                                                    <span className="admin-bar-value">{s.value}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Priority Distribution */}
                                <div className="admin-card">
                                    <h3><Target size={18} /> Phân bố ưu tiên</h3>
                                    <div className="admin-card-body">
                                        <div className="admin-bar-chart">
                                            {priorityData.map((p, i) => (
                                                <div key={i} className="admin-bar-row">
                                                    <span className="admin-bar-label">{p.label}</span>
                                                    <div className="admin-bar-track">
                                                        <div className="admin-bar-fill" style={{ width: totalTasks > 0 ? (p.value / totalTasks * 100) + '%' : '0%', background: p.color }} />
                                                    </div>
                                                    <span className="admin-bar-value">{p.value}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Tasks by Space */}
                                <div className="admin-card">
                                    <h3><FolderOpen size={18} /> Công việc theo nhóm</h3>
                                    <div className="admin-card-body">
                                        {spaces.map((sp, i) => {
                                            const spDone = sp.tasks.filter(t => t.status === 'done').length;
                                            const spTotal = sp.tasks.length;
                                            const pct = spTotal > 0 ? Math.round(spDone / spTotal * 100) : 0;
                                            return (
                                                <div key={i} className="admin-space-row">
                                                    <div className="admin-space-header">
                                                        <span className="admin-space-dot" style={{ background: sp.color }} />
                                                        <span className="admin-space-name">{sp.name}</span>
                                                        <span className="admin-space-count">{spDone}/{spTotal} done</span>
                                                    </div>
                                                    <div className="admin-bar-track">
                                                        <div className="admin-bar-fill" style={{ width: pct + '%', background: sp.color }} />
                                                    </div>
                                                    <span className="admin-space-pct">{pct}%</span>
                                                </div>
                                            );
                                        })}
                                        <div className="admin-workspace-summary">
                                            <div className="admin-ws-item"><FolderOpen size={14} /> {totalSpaces} nhóm</div>
                                            <div className="admin-ws-item"><ListChecks size={14} /> {totalFolders} thư mục</div>
                                            <div className="admin-ws-item"><Calendar size={14} /> {totalLists} danh sách</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Assignee Workload */}
                                <div className="admin-card">
                                    <h3><Users size={18} /> Khối lượng theo người</h3>
                                    <div className="admin-card-body">
                                        {assigneeData.map((a, i) => {
                                            const pct = a.total > 0 ? Math.round(a.done / a.total * 100) : 0;
                                            return (
                                                <div key={i} className="admin-assignee-row">
                                                    <div className="admin-assignee-info">
                                                        <div className="avatar" style={{ width: 28, height: 28, fontSize: 11 }}>{a.initials}</div>
                                                        <span className="admin-assignee-name">{a.name}</span>
                                                    </div>
                                                    <div className="admin-assignee-bar">
                                                        <div className="admin-bar-track">
                                                            <div className="admin-bar-fill" style={{ width: pct + '%', background: 'var(--primary)' }} />
                                                        </div>
                                                    </div>
                                                    <span className="admin-assignee-stat">{a.done}/{a.total}</span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            <div className="admin-grid-2col" style={{ marginTop: 20 }}>
                                {/* Overdue Tasks */}
                                <div className="admin-card">
                                    <h3><AlertTriangle size={18} /> Công việc quá hạn ({overdueTasks.length})</h3>
                                    {overdueTasks.length > 0 ? (
                                        <div className="admin-table-wrapper">
                                            <table className="admin-table">
                                                <thead>
                                                    <tr>
                                                        <th>Công việc</th>
                                                        <th>Nhóm</th>
                                                        <th>Hạn chót</th>
                                                        <th>Ưu tiên</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {overdueTasks.slice(0, 5).map(t => {
                                                        const daysLate = Math.ceil((new Date(todayStr) - new Date(t.dueDate)) / 86400000);
                                                        return (
                                                            <tr key={t.id}>
                                                                <td style={{ fontWeight: 500 }}>{t.title}</td>
                                                                <td><span className="admin-space-tag" style={{ borderColor: t.spaceColor, color: t.spaceColor }}>{t.spaceName}</span></td>
                                                                <td><span className="admin-overdue-date">{t.dueDate} ({daysLate}d trễ)</span></td>
                                                                <td><span className={`admin-priority-badge ${t.priority}`}>{t.priority}</span></td>
                                                            </tr>
                                                        );
                                                    })}
                                                </tbody>
                                            </table>
                                        </div>
                                    ) : (
                                        <div className="admin-empty-state"><CheckCircle2 size={32} /> Không có công việc quá hạn!</div>
                                    )}
                                </div>

                                {/* Upcoming Deadlines */}
                                <div className="admin-card">
                                    <h3><Clock size={18} /> Deadline sắp tới</h3>
                                    {upcomingDeadlines.length > 0 ? (
                                        <div className="admin-deadline-list">
                                            {upcomingDeadlines.map(t => {
                                                const daysLeft = Math.ceil((new Date(t.dueDate) - new Date(todayStr)) / 86400000);
                                                return (
                                                    <div key={t.id} className="admin-deadline-item">
                                                        <div className="admin-deadline-left">
                                                            <div className={`admin-deadline-days ${daysLeft <= 1 ? 'urgent' : daysLeft <= 3 ? 'soon' : ''}`}>
                                                                {daysLeft === 0 ? 'Hôm nay' : daysLeft + 'd'}
                                                            </div>
                                                        </div>
                                                        <div className="admin-deadline-content">
                                                            <div className="admin-deadline-title">{t.title}</div>
                                                            <div className="admin-deadline-meta">
                                                                <span className="admin-space-tag" style={{ borderColor: t.spaceColor, color: t.spaceColor }}>{t.spaceName}</span>
                                                                <span>{t.listName}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    ) : (
                                        <div className="admin-empty-state"><Calendar size={32} /> Không có deadline sắp tới</div>
                                    )}
                                </div>
                            </div>

                            {/* Recent Users */}
                            <div className="admin-card" style={{ marginTop: 20 }}>
                                <h3><UserPlus size={18} /> Người dùng gần đây</h3>
                                <div className="admin-table-wrapper">
                                    <table className="admin-table">
                                        <thead>
                                            <tr>
                                                <th>Tên</th>
                                                <th>Email</th>
                                                <th>Vai trò</th>
                                                <th>Ngày tạo</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {users.slice(0, 5).map(u => (
                                                <tr key={u.id}>
                                                    <td>
                                                        <div className="admin-user-cell">
                                                            <div className="avatar" style={{ width: 28, height: 28, fontSize: 11 }}>{u.initials}</div>
                                                            {u.name}
                                                        </div>
                                                    </td>
                                                    <td>{u.email}</td>
                                                    <td><span className={`admin-role-badge ${u.role}`}>{u.role === 'admin' ? 'Admin' : 'User'}</span></td>
                                                    <td>{u.createdAt}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </>
                    )}

                    {activeTab === 'users' && (
                        <div className="admin-card">
                            <div className="admin-card-header">
                                <h3><UserPlus size={20} /> Danh sách người dùng ({filteredUsers.length})</h3>
                                <div className="admin-search">
                                    <Search size={16} />
                                    <input
                                        type="text"
                                        placeholder="Tìm kiếm..."
                                        value={searchQuery}
                                        onChange={e => setSearchQuery(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="admin-table-wrapper">
                                <table className="admin-table">
                                    <thead>
                                        <tr>
                                            <th>Người dùng</th>
                                            <th>Email</th>
                                            <th>Vai trò</th>
                                            <th>Ngày tạo</th>
                                            <th style={{ width: 80 }}>Hành động</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredUsers.map(u => (
                                            <tr key={u.id}>
                                                <td>
                                                    <div className="admin-user-cell">
                                                        <div className="avatar" style={{ width: 32, height: 32, fontSize: 12 }}>{u.initials}</div>
                                                        <div>
                                                            <div style={{ fontWeight: 600 }}>{u.name}</div>
                                                            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>ID: {u.id}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>{u.email}</td>
                                                <td><span className={`admin-role-badge ${u.role}`}>{u.role === 'admin' ? 'Admin' : 'User'}</span></td>
                                                <td>{u.createdAt}</td>
                                                <td>
                                                    {u.id !== 'admin-1' ? (
                                                        <button className="admin-delete-btn" onClick={() => handleDelete(u.id)} title="Xóa">
                                                            <Trash2 size={16} />
                                                        </button>
                                                    ) : (
                                                        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Protected</span>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                        {filteredUsers.length === 0 && (
                                            <tr><td colSpan={5} style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>Không tìm thấy người dùng</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
