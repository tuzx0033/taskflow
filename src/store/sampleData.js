// Sample data for TaskFlow
const generateId = () => Math.random().toString(36).substring(2, 11);

const USERS = [
    { id: 'u1', name: 'Alex Morgan', initials: 'AM', color: '#7C3AED' },
    { id: 'u2', name: 'Sam Chen', initials: 'SC', color: '#F97316' },
    { id: 'u3', name: 'Jordan Lee', initials: 'JL', color: '#10B981' },
    { id: 'u4', name: 'Taylor Kim', initials: 'TK', color: '#3B82F6' },
    { id: 'u5', name: 'Casey Brooks', initials: 'CB', color: '#EF4444' },
];

const STATUSES = ['todo', 'in-progress', 'review', 'done'];
const STATUS_LABELS = {
    'todo': 'To Do',
    'in-progress': 'In Progress',
    'review': 'In Review',
    'done': 'Done',
};
const PRIORITIES = ['urgent', 'high', 'medium', 'low', 'none'];
const PRIORITY_LABELS = {
    urgent: 'Urgent',
    high: 'High',
    medium: 'Medium',
    low: 'Low',
    none: 'None',
};

const today = new Date();
const addDays = (d, n) => { const r = new Date(d); r.setDate(r.getDate() + n); return r.toISOString().split('T')[0]; };

const sampleData = {
    users: USERS,
    currentUser: USERS[0],
    workspaces: [
        {
            id: 'ws1',
            name: 'Team Workspace',
            spaces: [
                {
                    id: 'sp1',
                    name: 'Engineering',
                    icon: 'code',
                    color: '#7C3AED',
                    folders: [
                        {
                            id: 'f1',
                            name: 'Frontend',
                            lists: [
                                {
                                    id: 'l1',
                                    name: 'Sprint 24',
                                    tasks: [
                                        {
                                            id: 't1', title: 'Redesign landing page hero section', description: 'Update the hero section with new branding, animated gradients, and refined CTA buttons.',
                                            status: 'in-progress', priority: 'high', assignee: 'u1', dueDate: addDays(today, 2),
                                            subtasks: [
                                                { id: 'st1', title: 'Create wireframe mockup', completed: true },
                                                { id: 'st2', title: 'Implement responsive layout', completed: true },
                                                { id: 'st3', title: 'Add gradient animations', completed: false },
                                                { id: 'st4', title: 'A/B test variations', completed: false },
                                            ],
                                            checklist: [
                                                { id: 'cl1', title: 'Cross-browser testing', completed: false },
                                                { id: 'cl2', title: 'Performance audit', completed: false },
                                            ],
                                            createdAt: addDays(today, -5),
                                        },
                                        {
                                            id: 't2', title: 'Implement dark mode toggle', description: 'Add system-preference-aware dark mode with smooth transition.',
                                            status: 'todo', priority: 'medium', assignee: 'u2', dueDate: addDays(today, 5),
                                            subtasks: [
                                                { id: 'st5', title: 'Create theme context', completed: false },
                                                { id: 'st6', title: 'Update CSS variables', completed: false },
                                            ],
                                            checklist: [],
                                            createdAt: addDays(today, -3),
                                        },
                                        {
                                            id: 't3', title: 'Fix navigation dropdown z-index', description: 'Dropdown menu appears behind modal overlays.',
                                            status: 'done', priority: 'urgent', assignee: 'u1', dueDate: addDays(today, -1),
                                            subtasks: [],
                                            checklist: [
                                                { id: 'cl3', title: 'Test on Safari', completed: true },
                                                { id: 'cl4', title: 'Test on Firefox', completed: true },
                                            ],
                                            createdAt: addDays(today, -7),
                                        },
                                        {
                                            id: 't4', title: 'Add loading skeleton screens', description: 'Replace spinners with content-aware skeleton placeholders.',
                                            status: 'review', priority: 'low', assignee: 'u3', dueDate: addDays(today, 3),
                                            subtasks: [
                                                { id: 'st7', title: 'Create skeleton component', completed: true },
                                                { id: 'st8', title: 'Integrate in list views', completed: true },
                                                { id: 'st9', title: 'Add shimmer animation', completed: false },
                                            ],
                                            checklist: [],
                                            createdAt: addDays(today, -4),
                                        },
                                        {
                                            id: 't5', title: 'Optimize image lazy loading', description: 'Implement IntersectionObserver-based lazy loading for gallery images.',
                                            status: 'todo', priority: 'medium', assignee: 'u4', dueDate: addDays(today, 7),
                                            subtasks: [],
                                            checklist: [],
                                            createdAt: addDays(today, -2),
                                        },
                                    ]
                                },
                                {
                                    id: 'l2',
                                    name: 'Bug Backlog',
                                    tasks: [
                                        {
                                            id: 't6', title: 'Form validation error on Safari', description: 'Required fields not triggering native validation on Safari 17.',
                                            status: 'todo', priority: 'high', assignee: 'u2', dueDate: addDays(today, 1),
                                            subtasks: [], checklist: [], createdAt: addDays(today, -6),
                                        },
                                        {
                                            id: 't7', title: 'Memory leak in WebSocket handler', description: 'Connection handlers not properly cleaned up on unmount.',
                                            status: 'in-progress', priority: 'urgent', assignee: 'u1', dueDate: addDays(today, 0),
                                            subtasks: [
                                                { id: 'st10', title: 'Profile memory usage', completed: true },
                                                { id: 'st11', title: 'Fix cleanup function', completed: false },
                                            ],
                                            checklist: [], createdAt: addDays(today, -8),
                                        },
                                    ]
                                }
                            ]
                        },
                        {
                            id: 'f2',
                            name: 'Backend',
                            lists: [
                                {
                                    id: 'l3',
                                    name: 'API Development',
                                    tasks: [
                                        {
                                            id: 't8', title: 'Design REST API for user profiles', description: 'RESTful endpoints for CRUD operations on user profiles.',
                                            status: 'done', priority: 'high', assignee: 'u3', dueDate: addDays(today, -3),
                                            subtasks: [
                                                { id: 'st12', title: 'Write OpenAPI spec', completed: true },
                                                { id: 'st13', title: 'Implement endpoints', completed: true },
                                                { id: 'st14', title: 'Add rate limiting', completed: true },
                                            ],
                                            checklist: [], createdAt: addDays(today, -10),
                                        },
                                        {
                                            id: 't9', title: 'Set up database migrations', description: 'Automated migration system with rollback support.',
                                            status: 'in-progress', priority: 'medium', assignee: 'u4', dueDate: addDays(today, 4),
                                            subtasks: [], checklist: [], createdAt: addDays(today, -5),
                                        },
                                    ]
                                }
                            ]
                        }
                    ]
                },
                {
                    id: 'sp2',
                    name: 'Marketing',
                    icon: 'megaphone',
                    color: '#F97316',
                    folders: [
                        {
                            id: 'f3',
                            name: 'Campaigns',
                            lists: [
                                {
                                    id: 'l4',
                                    name: 'Q1 Launch',
                                    tasks: [
                                        {
                                            id: 't10', title: 'Write product launch blog post', description: 'Announce new features with screenshots and video walkthrough.',
                                            status: 'in-progress', priority: 'high', assignee: 'u5', dueDate: addDays(today, 3),
                                            subtasks: [
                                                { id: 'st15', title: 'Draft outline', completed: true },
                                                { id: 'st16', title: 'Write first draft', completed: false },
                                                { id: 'st17', title: 'Get review approval', completed: false },
                                            ],
                                            checklist: [], createdAt: addDays(today, -4),
                                        },
                                        {
                                            id: 't11', title: 'Create social media graphics', description: 'Design assets for Twitter, LinkedIn, and Instagram.',
                                            status: 'todo', priority: 'medium', assignee: 'u5', dueDate: addDays(today, 5),
                                            subtasks: [], checklist: [], createdAt: addDays(today, -2),
                                        },
                                        {
                                            id: 't12', title: 'Schedule email newsletter', description: 'Mailchimp campaign targeting existing users.',
                                            status: 'todo', priority: 'low', assignee: 'u5', dueDate: addDays(today, 6),
                                            subtasks: [], checklist: [], createdAt: addDays(today, -1),
                                        },
                                    ]
                                }
                            ]
                        }
                    ]
                },
                {
                    id: 'sp3',
                    name: 'Design',
                    icon: 'palette',
                    color: '#EC4899',
                    folders: [
                        {
                            id: 'f4',
                            name: 'UI Kit',
                            lists: [
                                {
                                    id: 'l5',
                                    name: 'Component Library',
                                    tasks: [
                                        {
                                            id: 't13', title: 'Design button component variants', description: 'Primary, secondary, ghost, danger, sizes, states.',
                                            status: 'done', priority: 'medium', assignee: 'u3', dueDate: addDays(today, -2),
                                            subtasks: [], checklist: [], createdAt: addDays(today, -8),
                                        },
                                        {
                                            id: 't14', title: 'Create icon system guidelines', description: 'Standardize icon sizes, stroke widths, and usage patterns.',
                                            status: 'review', priority: 'low', assignee: 'u4', dueDate: addDays(today, 1),
                                            subtasks: [], checklist: [], createdAt: addDays(today, -5),
                                        },
                                        {
                                            id: 't15', title: 'Build form input components', description: 'Text, select, checkbox, radio, toggle, date picker.',
                                            status: 'in-progress', priority: 'high', assignee: 'u3', dueDate: addDays(today, 4),
                                            subtasks: [
                                                { id: 'st18', title: 'Text input', completed: true },
                                                { id: 'st19', title: 'Select dropdown', completed: true },
                                                { id: 'st20', title: 'Checkbox & Radio', completed: false },
                                                { id: 'st21', title: 'Date picker', completed: false },
                                            ],
                                            checklist: [], createdAt: addDays(today, -6),
                                        },
                                    ]
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ]
};

export { sampleData, USERS, STATUSES, STATUS_LABELS, PRIORITIES, PRIORITY_LABELS, generateId };
