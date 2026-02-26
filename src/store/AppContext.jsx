import { createContext, useContext, useReducer, useCallback, useEffect, useRef } from 'react';
import { sampleData, generateId } from './sampleData';

const AppContext = createContext(null);

const STORAGE_KEY = 'taskflow-data';

function loadState() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) return JSON.parse(saved);
    } catch (e) { /* ignore */ }
    return sampleData;
}

function saveState(state) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) { /* ignore */ }
}

// Helper: find deeply nested items
function findList(workspaces, listId) {
    for (const ws of workspaces) {
        for (const sp of ws.spaces) {
            for (const f of sp.folders) {
                for (const l of f.lists) {
                    if (l.id === listId) return l;
                }
            }
        }
    }
    return null;
}

function findTaskLocation(workspaces, taskId) {
    for (const ws of workspaces) {
        for (const sp of ws.spaces) {
            for (const f of sp.folders) {
                for (const l of f.lists) {
                    const idx = l.tasks.findIndex(t => t.id === taskId);
                    if (idx !== -1) return { list: l, taskIndex: idx };
                }
            }
        }
    }
    return null;
}

function reducer(state, action) {
    const newState = { ...state, workspaces: JSON.parse(JSON.stringify(state.workspaces)) };

    switch (action.type) {
        case 'ADD_TASK': {
            const list = findList(newState.workspaces, action.listId);
            if (list) {
                list.tasks.push({
                    id: generateId(),
                    title: action.task.title || 'Untitled Task',
                    description: action.task.description || '',
                    status: action.task.status || 'todo',
                    priority: action.task.priority || 'none',
                    assignee: action.task.assignee || null,
                    dueDate: action.task.dueDate || null,
                    subtasks: [],
                    checklist: [],
                    createdAt: new Date().toISOString().split('T')[0],
                });
            }
            return newState;
        }

        case 'UPDATE_TASK': {
            const loc = findTaskLocation(newState.workspaces, action.taskId);
            if (loc) {
                loc.list.tasks[loc.taskIndex] = { ...loc.list.tasks[loc.taskIndex], ...action.updates };
            }
            return newState;
        }

        case 'DELETE_TASK': {
            const loc = findTaskLocation(newState.workspaces, action.taskId);
            if (loc) {
                loc.list.tasks.splice(loc.taskIndex, 1);
            }
            return newState;
        }

        case 'MOVE_TASK': {
            const loc = findTaskLocation(newState.workspaces, action.taskId);
            if (loc) {
                const task = loc.list.tasks[loc.taskIndex];
                task.status = action.newStatus;
            }
            return newState;
        }

        case 'REORDER_TASK': {
            const list = findList(newState.workspaces, action.listId);
            if (list) {
                const fromIdx = list.tasks.findIndex(t => t.id === action.taskId);
                if (fromIdx !== -1) {
                    const [task] = list.tasks.splice(fromIdx, 1);
                    task.status = action.newStatus;
                    list.tasks.splice(action.toIndex, 0, task);
                }
            }
            return newState;
        }

        case 'ADD_SUBTASK': {
            const loc = findTaskLocation(newState.workspaces, action.taskId);
            if (loc) {
                loc.list.tasks[loc.taskIndex].subtasks.push({
                    id: generateId(),
                    title: action.title,
                    completed: false,
                });
            }
            return newState;
        }

        case 'TOGGLE_SUBTASK': {
            const loc = findTaskLocation(newState.workspaces, action.taskId);
            if (loc) {
                const st = loc.list.tasks[loc.taskIndex].subtasks.find(s => s.id === action.subtaskId);
                if (st) st.completed = !st.completed;
            }
            return newState;
        }

        case 'DELETE_SUBTASK': {
            const loc = findTaskLocation(newState.workspaces, action.taskId);
            if (loc) {
                const task = loc.list.tasks[loc.taskIndex];
                task.subtasks = task.subtasks.filter(s => s.id !== action.subtaskId);
            }
            return newState;
        }

        case 'ADD_CHECKLIST_ITEM': {
            const loc = findTaskLocation(newState.workspaces, action.taskId);
            if (loc) {
                loc.list.tasks[loc.taskIndex].checklist.push({
                    id: generateId(),
                    title: action.title,
                    completed: false,
                });
            }
            return newState;
        }

        case 'TOGGLE_CHECKLIST_ITEM': {
            const loc = findTaskLocation(newState.workspaces, action.taskId);
            if (loc) {
                const ci = loc.list.tasks[loc.taskIndex].checklist.find(c => c.id === action.itemId);
                if (ci) ci.completed = !ci.completed;
            }
            return newState;
        }

        case 'DELETE_CHECKLIST_ITEM': {
            const loc = findTaskLocation(newState.workspaces, action.taskId);
            if (loc) {
                const task = loc.list.tasks[loc.taskIndex];
                task.checklist = task.checklist.filter(c => c.id !== action.itemId);
            }
            return newState;
        }

        case 'ADD_SPACE': {
            const ws = newState.workspaces.find(w => w.id === action.workspaceId);
            if (ws) {
                ws.spaces.push({
                    id: generateId(),
                    name: action.name,
                    icon: 'folder',
                    color: '#7C3AED',
                    folders: [],
                });
            }
            return newState;
        }

        case 'ADD_FOLDER': {
            for (const ws of newState.workspaces) {
                const sp = ws.spaces.find(s => s.id === action.spaceId);
                if (sp) {
                    sp.folders.push({ id: generateId(), name: action.name, lists: [] });
                    break;
                }
            }
            return newState;
        }

        case 'ADD_LIST': {
            for (const ws of newState.workspaces) {
                for (const sp of ws.spaces) {
                    const f = sp.folders.find(fl => fl.id === action.folderId);
                    if (f) {
                        f.lists.push({ id: generateId(), name: action.name, tasks: [] });
                        return newState;
                    }
                }
            }
            return newState;
        }

        case 'ADD_TOAST': {
            return { ...state, toasts: [...(state.toasts || []), { id: generateId(), ...action.toast }] };
        }

        case 'REMOVE_TOAST': {
            return { ...state, toasts: (state.toasts || []).filter(t => t.id !== action.id) };
        }

        case 'RESET_DATA': {
            localStorage.removeItem(STORAGE_KEY);
            return { ...sampleData, toasts: [] };
        }

        default:
            return state;
    }
}

export function AppProvider({ children }) {
    const [state, dispatch] = useReducer(reducer, null, loadState);
    const stateRef = useRef(state);
    stateRef.current = state;

    // Persist on changes
    useEffect(() => {
        const timeout = setTimeout(() => saveState(state), 300);
        return () => clearTimeout(timeout);
    }, [state]);

    // Simulated real-time: random task status tick every 30s
    useEffect(() => {
        const interval = setInterval(() => {
            const ws = stateRef.current.workspaces;
            const allTasks = [];
            for (const w of ws) {
                for (const sp of w.spaces) {
                    for (const f of sp.folders) {
                        for (const l of f.lists) {
                            for (const t of l.tasks) {
                                if (t.status !== 'done') allTasks.push(t);
                            }
                        }
                    }
                }
            }
            if (allTasks.length > 0 && Math.random() > 0.6) {
                const task = allTasks[Math.floor(Math.random() * allTasks.length)];
                const statuses = ['todo', 'in-progress', 'review', 'done'];
                const currentIdx = statuses.indexOf(task.status);
                if (currentIdx < statuses.length - 1) {
                    const nextStatus = statuses[currentIdx + 1];
                    dispatch({ type: 'MOVE_TASK', taskId: task.id, newStatus: nextStatus });
                    dispatch({
                        type: 'ADD_TOAST',
                        toast: {
                            type: 'info',
                            message: `"${task.title}" moved to ${nextStatus.replace('-', ' ')}`,
                        },
                    });
                }
            }
        }, 30000);
        return () => clearInterval(interval);
    }, []);

    const addToast = useCallback((message, type = 'info') => {
        const id = generateId();
        dispatch({ type: 'ADD_TOAST', toast: { id, message, type } });
        setTimeout(() => dispatch({ type: 'REMOVE_TOAST', id }), 4000);
    }, []);

    return (
        <AppContext.Provider value={{ state: { ...state, toasts: state.toasts || [] }, dispatch, addToast }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const ctx = useContext(AppContext);
    if (!ctx) throw new Error('useApp must be used within AppProvider');
    return ctx;
}

export { findList, findTaskLocation };
