import { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { useAuth } from '../../store/AuthContext';
import { useI18n } from '../../store/I18nContext';
import { useTheme } from '../../store/ThemeContext';
import { ChevronRight, Plus, Code, Megaphone, Palette, Folder, List, Zap, RotateCcw, Sun, Moon, Globe, Shield, LogOut } from 'lucide-react';

const SPACE_ICONS = { code: Code, megaphone: Megaphone, palette: Palette, folder: Folder };

export default function Sidebar({ open, activeListId, onSelectList, onClose, onOpenAdmin }) {
    const { state, dispatch, addToast } = useApp();
    const { currentUser, isAdmin, logout } = useAuth();
    const { t, locale, changeLocale } = useI18n();
    const { theme, toggleTheme } = useTheme();
    const [expandedNodes, setExpandedNodes] = useState({ ws1: true, sp1: true, f1: true });
    const [addingTo, setAddingTo] = useState(null);
    const [newName, setNewName] = useState('');

    const toggleNode = (id) => setExpandedNodes(prev => ({ ...prev, [id]: !prev[id] }));

    const handleAdd = (type, parentId) => {
        if (!newName.trim()) return;
        switch (type) {
            case 'space': dispatch({ type: 'ADD_SPACE', workspaceId: parentId, name: newName.trim() }); break;
            case 'folder': dispatch({ type: 'ADD_FOLDER', spaceId: parentId, name: newName.trim() }); break;
            case 'list': dispatch({ type: 'ADD_LIST', folderId: parentId, name: newName.trim() }); break;
        }
        addToast(`${t('createdItem')} "${newName.trim()}"`, 'success');
        setNewName(''); setAddingTo(null);
        setExpandedNodes(prev => ({ ...prev, [parentId]: true }));
    };

    const handleReset = () => { dispatch({ type: 'RESET_DATA' }); addToast(t('dataReset'), 'info'); };

    const inputStyle = {
        width: '100%', padding: '6px 10px', background: 'rgba(255,255,255,0.1)',
        border: '1px solid rgba(255,255,255,0.2)', borderRadius: '6px', color: 'white',
        fontSize: '13px', outline: 'none',
    };

    return (
        <aside
            className={`sidebar ${open ? 'open' : ''}`}
        >
            <div className="sidebar-header">
                <div className="sidebar-logo">
                    <div className="sidebar-logo-icon"><Zap size={18} /></div>
                    <span>TaskFlow</span>
                </div>
            </div>

            <div className="sidebar-content">
                {state.workspaces.map(ws => (
                    <div key={ws.id}>
                        <div className="sidebar-section">
                            <div className="sidebar-section-title">
                                {t('workspace')}
                                <button className="sidebar-add-btn" style={{ padding: 0, width: 'auto' }} onClick={() => setAddingTo({ type: 'space', parentId: ws.id })} title={t('addSpace')}>
                                    <Plus size={14} />
                                </button>
                            </div>
                        </div>

                        {addingTo?.type === 'space' && addingTo?.parentId === ws.id && (
                            <div style={{ padding: '4px 16px' }}>
                                <input type="text" value={newName} onChange={e => setNewName(e.target.value)} placeholder={t('spaceName')} onKeyDown={e => e.key === 'Enter' && handleAdd('space', ws.id)} onBlur={() => { setAddingTo(null); setNewName(''); }} autoFocus style={inputStyle} />
                            </div>
                        )}

                        {ws.spaces.map(space => {
                            const SpaceIcon = SPACE_ICONS[space.icon] || Folder;
                            return (
                                <div key={space.id}>
                                    <div className="sidebar-tree-item" onClick={() => toggleNode(space.id)}>
                                        <ChevronRight size={16} className={`chevron ${expandedNodes[space.id] ? 'expanded' : ''}`} />
                                        <SpaceIcon size={18} className="icon" style={{ color: space.color }} />
                                        <span className="label">{space.name}</span>
                                        <button className="sidebar-add-btn" style={{ padding: 0, width: 'auto', opacity: 0.5 }} onClick={(e) => { e.stopPropagation(); setAddingTo({ type: 'folder', parentId: space.id }); }} title={t('addFolder')}>
                                            <Plus size={14} />
                                        </button>
                                    </div>

                                    {expandedNodes[space.id] && (
                                        <div className="sidebar-tree-children">
                                            {addingTo?.type === 'folder' && addingTo?.parentId === space.id && (
                                                <div style={{ padding: '4px 16px' }}>
                                                    <input type="text" value={newName} onChange={e => setNewName(e.target.value)} placeholder={t('folderName')} onKeyDown={e => e.key === 'Enter' && handleAdd('folder', space.id)} onBlur={() => { setAddingTo(null); setNewName(''); }} autoFocus style={inputStyle} />
                                                </div>
                                            )}

                                            {space.folders.map(folder => (
                                                <div key={folder.id}>
                                                    <div className="sidebar-tree-item" onClick={() => toggleNode(folder.id)}>
                                                        <ChevronRight size={16} className={`chevron ${expandedNodes[folder.id] ? 'expanded' : ''}`} />
                                                        <Folder size={16} className="icon" />
                                                        <span className="label">{folder.name}</span>
                                                        <button className="sidebar-add-btn" style={{ padding: 0, width: 'auto', opacity: 0.5 }} onClick={(e) => { e.stopPropagation(); setAddingTo({ type: 'list', parentId: folder.id }); }} title={t('addList')}>
                                                            <Plus size={14} />
                                                        </button>
                                                    </div>

                                                    {expandedNodes[folder.id] && (
                                                        <div className="sidebar-tree-children">
                                                            {addingTo?.type === 'list' && addingTo?.parentId === folder.id && (
                                                                <div style={{ padding: '4px 16px' }}>
                                                                    <input type="text" value={newName} onChange={e => setNewName(e.target.value)} placeholder={t('listName')} onKeyDown={e => e.key === 'Enter' && handleAdd('list', folder.id)} onBlur={() => { setAddingTo(null); setNewName(''); }} autoFocus style={inputStyle} />
                                                                </div>
                                                            )}

                                                            {folder.lists.map(list => (
                                                                <div key={list.id} className={`sidebar-tree-item ${activeListId === list.id ? 'active' : ''}`} onClick={() => onSelectList(list.id)}>
                                                                    <List size={16} className="icon" />
                                                                    <span className="label">{list.name}</span>
                                                                    <span className="task-count">
                                                                        {list.tasks.length}
                                                                    </span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                ))}
            </div>

            <div className="sidebar-footer">
                <div className="sidebar-footer-actions">
                    <button className="sidebar-footer-btn" onClick={toggleTheme}>
                        {theme === 'light' ? <Moon size={18} className="footer-icon" /> : <Sun size={18} className="footer-icon" />}
                        <span>{theme === 'light' ? t('darkMode') : t('lightMode')}</span>
                    </button>
                    <button className="sidebar-footer-btn" onClick={() => changeLocale(locale === 'vi' ? 'en' : 'vi')}>
                        <Globe size={18} className="footer-icon" />
                        <span>{locale === 'vi' ? 'English' : 'Tiếng Việt'}</span>
                    </button>
                    <button className="sidebar-footer-btn" onClick={handleReset}>
                        <RotateCcw size={18} className="footer-icon" />
                        <span>{t('resetDemoData')}</span>
                    </button>
                    {onOpenAdmin && (
                        <button className="sidebar-footer-btn" onClick={onOpenAdmin}>
                            <Shield size={18} className="footer-icon" />
                            <span>Admin Panel</span>
                        </button>
                    )}
                    <button className="sidebar-footer-btn danger" onClick={logout}>
                        <LogOut size={18} className="footer-icon" />
                        <span>Đăng xuất</span>
                    </button>
                </div>
            </div>

            <div className="sidebar-user">
                <div className="avatar">{currentUser?.initials || 'AM'}</div>
                <div className="info">
                    <div className="name">{currentUser?.name || 'Alex Morgan'}</div>
                    <div className="role">{currentUser?.email}</div>
                </div>
            </div>
        </aside>
    );
}
