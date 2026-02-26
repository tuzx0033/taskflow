import { createContext, useContext, useState, useCallback } from 'react';

const translations = {
    vi: {
        // Sidebar
        workspace: 'Không gian làm việc',
        addSpace: 'Thêm không gian',
        addFolder: 'Thêm thư mục',
        addList: 'Thêm danh sách',
        spaceName: 'Tên không gian...',
        folderName: 'Tên thư mục...',
        listName: 'Tên danh sách...',
        resetDemoData: 'Đặt lại dữ liệu mẫu',
        productManager: 'Quản lý sản phẩm',

        // Top bar
        searchTasks: 'Tìm kiếm công việc...',
        list: 'Danh sách',
        board: 'Bảng',
        calendar: 'Lịch',
        task: 'Công việc',
        filters: 'Bộ lọc',
        clearAll: 'Xóa tất cả',
        priority: 'Độ ưu tiên',
        status: 'Trạng thái',

        // Statuses
        'status.todo': 'Cần làm',
        'status.in-progress': 'Đang làm',
        'status.review': 'Đang xem xét',
        'status.done': 'Hoàn thành',

        // Priorities
        'priority.urgent': 'Khẩn cấp',
        'priority.high': 'Cao',
        'priority.medium': 'Trung bình',
        'priority.low': 'Thấp',
        'priority.none': 'Không',

        // List view
        addTask: 'Thêm công việc',
        noTasksYet: 'Chưa có công việc',
        noTasksDesc: 'Tạo công việc đầu tiên để bắt đầu.',
        selectList: 'Chọn danh sách',
        selectListDesc: 'Chọn danh sách từ thanh bên để xem và quản lý công việc.',

        // Kanban
        dropTasksHere: 'Kéo thả công việc tại đây',

        // Calendar
        today: 'Hôm nay',
        more: 'thêm',

        // Due dates
        overdue: 'quá hạn',
        dueToday: 'Hôm nay',
        daysOverdue: 'ngày quá hạn',

        // Task detail
        description: 'Mô tả',
        addDescription: 'Thêm mô tả...',
        assignee: 'Người thực hiện',
        unassigned: 'Chưa giao',
        dueDate: 'Hạn chót',
        subtasks: 'Công việc con',
        addSubtask: 'Thêm công việc con...',
        checklist: 'Danh sách kiểm tra',
        addChecklistItem: 'Thêm mục kiểm tra...',
        delete: 'Xóa',
        created: 'Tạo ngày',
        taskTitle: 'Tiêu đề công việc...',

        // Create task modal
        createNewTask: 'Tạo công việc mới',
        title: 'Tiêu đề',
        whatNeedsDone: 'Cần làm gì?',
        addMoreDetails: 'Thêm chi tiết...',
        cancel: 'Hủy',
        createTask: 'Tạo công việc',

        // Toasts
        taskCompleted: 'đã hoàn thành!',
        taskReopened: 'đã mở lại',
        taskDeleted: 'đã xóa',
        taskCreated: 'đã tạo!',
        movedTo: 'đã chuyển sang',
        dataReset: 'Dữ liệu đã đặt lại về mặc định',
        createdItem: 'Đã tạo',

        // Theme
        darkMode: 'Chế độ tối',
        lightMode: 'Chế độ sáng',

        // Language
        language: 'Ngôn ngữ',
        vietnamese: 'Tiếng Việt',
        english: 'English',

        // Weekdays
        sun: 'CN',
        mon: 'T2',
        tue: 'T3',
        wed: 'T4',
        thu: 'T5',
        fri: 'T6',
        sat: 'T7',
    },
    en: {
        workspace: 'Workspace',
        addSpace: 'Add Space',
        addFolder: 'Add Folder',
        addList: 'Add List',
        spaceName: 'Space name...',
        folderName: 'Folder name...',
        listName: 'List name...',
        resetDemoData: 'Reset Demo Data',
        productManager: 'Product Manager',

        searchTasks: 'Search tasks...',
        list: 'List',
        board: 'Board',
        calendar: 'Calendar',
        task: 'Task',
        filters: 'Filters',
        clearAll: 'Clear all',
        priority: 'Priority',
        status: 'Status',

        'status.todo': 'To Do',
        'status.in-progress': 'In Progress',
        'status.review': 'In Review',
        'status.done': 'Done',

        'priority.urgent': 'Urgent',
        'priority.high': 'High',
        'priority.medium': 'Medium',
        'priority.low': 'Low',
        'priority.none': 'None',

        addTask: 'Add Task',
        noTasksYet: 'No tasks yet',
        noTasksDesc: 'Create your first task to get started.',
        selectList: 'Select a list',
        selectListDesc: 'Choose a list from the sidebar to view and manage your tasks.',

        dropTasksHere: 'Drop tasks here',

        today: 'Today',
        more: 'more',

        overdue: 'overdue',
        dueToday: 'Today',
        daysOverdue: 'days overdue',

        description: 'Description',
        addDescription: 'Add a description...',
        assignee: 'Assignee',
        unassigned: 'Unassigned',
        dueDate: 'Due Date',
        subtasks: 'Subtasks',
        addSubtask: 'Add subtask...',
        checklist: 'Checklist',
        addChecklistItem: 'Add checklist item...',
        delete: 'Delete',
        created: 'Created',
        taskTitle: 'Task title...',

        createNewTask: 'Create New Task',
        title: 'Title',
        whatNeedsDone: 'What needs to be done?',
        addMoreDetails: 'Add more details...',
        cancel: 'Cancel',
        createTask: 'Create Task',

        taskCompleted: 'completed!',
        taskReopened: 'reopened',
        taskDeleted: 'deleted',
        taskCreated: 'created!',
        movedTo: 'moved to',
        dataReset: 'Data reset to defaults',
        createdItem: 'Created',

        darkMode: 'Dark Mode',
        lightMode: 'Light Mode',

        language: 'Language',
        vietnamese: 'Tiếng Việt',
        english: 'English',

        sun: 'Sun',
        mon: 'Mon',
        tue: 'Tue',
        wed: 'Wed',
        thu: 'Thu',
        fri: 'Fri',
        sat: 'Sat',
    },
};

const I18nContext = createContext(null);

export function I18nProvider({ children }) {
    const [locale, setLocale] = useState(() => {
        return localStorage.getItem('taskflow-locale') || 'vi';
    });

    const t = useCallback((key) => {
        return translations[locale]?.[key] || translations['en']?.[key] || key;
    }, [locale]);

    const changeLocale = useCallback((newLocale) => {
        setLocale(newLocale);
        localStorage.setItem('taskflow-locale', newLocale);
    }, []);

    return (
        <I18nContext.Provider value={{ locale, t, changeLocale }}>
            {children}
        </I18nContext.Provider>
    );
}

export function useI18n() {
    const ctx = useContext(I18nContext);
    if (!ctx) throw new Error('useI18n must be used within I18nProvider');
    return ctx;
}
