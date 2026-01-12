// Task Interface
interface Task {
    id: string;
    content: string;
    completed: boolean;
    createdAt: number;
}

// State
let tasks: Task[] = JSON.parse(localStorage.getItem('done-xx-tasks') || '[]');
let currentFilter: 'all' | 'active' | 'completed' = 'all';

// Default tasks if empty
if (tasks.length === 0) {
    tasks = [
        { id: '1', content: '完成网站设计初稿', completed: true, createdAt: Date.now() },
        { id: '2', content: '团队会议准备材料', completed: false, createdAt: Date.now() },
        { id: '3', content: '撰写项目报告', completed: false, createdAt: Date.now() }
    ];
    saveTasks();
}

// DOM Elements
const taskListFn = document.getElementById('taskList');
const taskInput = document.getElementById('taskInput') as HTMLInputElement;
const addTaskBtn = document.getElementById('addTaskBtn');
const filterBtns = document.querySelectorAll('.filter-btn');

// --- Todo Logic ---

function saveTasks() {
    localStorage.setItem('done-xx-tasks', JSON.stringify(tasks));
    updateStats();
}

function renderTasks() {
    if (!taskListFn) return;

    let filteredTasks = tasks;
    if (currentFilter === 'active') {
        filteredTasks = tasks.filter(t => !t.completed);
    } else if (currentFilter === 'completed') {
        filteredTasks = tasks.filter(t => t.completed);
    }

    // Sort by createdAt desc
    filteredTasks.sort((a, b) => b.createdAt - a.createdAt);

    taskListFn.innerHTML = '';

    if (filteredTasks.length === 0) {
        taskListFn.innerHTML = `
            <div class="empty-state" style="text-align: center; padding: 40px 20px; color: #6c757d;">
                <i class="fas fa-clipboard-list" style="font-size: 3rem; margin-bottom: 15px; color: #e9ecef;"></i>
                <p>暂无任务，快来添加一个吧！</p>
            </div>
        `;
        return;
    }

    filteredTasks.forEach(task => {
        const item = document.createElement('div');
        item.className = `task-item ${task.completed ? 'completed' : 'pending'}`;
        item.dataset.id = task.id;

        // Progress Spinner for active tasks simulation if needed, but for now standard check/circle
        const iconClass = task.completed ? 'fas fa-check-circle' : 'far fa-circle';
        // const colorStyle = task.completed ? 'color: #28a745;' : 'color: #6c757d;';

        const date = new Date(task.createdAt).toLocaleDateString();

        item.innerHTML = `
            <i class="${iconClass}"></i>
            <span>${task.content}</span>
            <span class="task-time">${date}</span>
            <i class="fas fa-trash delete-btn"></i>
        `;

        // Toggle Click
        item.addEventListener('click', (e) => {
            const target = e.target as HTMLElement;
            if (target.classList.contains('delete-btn')) {
                e.stopPropagation();
                deleteTask(task.id);
            } else {
                toggleTask(task.id);
            }
        });

        taskListFn.appendChild(item);
    });
}

function addTask() {
    const content = taskInput.value.trim();
    if (!content) return;

    const newTask: Task = {
        id: Date.now().toString(),
        content,
        completed: false,
        createdAt: Date.now()
    };

    tasks.unshift(newTask);
    saveTasks();
    renderTasks();
    taskInput.value = '';
}

function toggleTask(id: string) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
    }
}

// --- Modal Logic ---

interface ModalOptions {
    title: string;
    message: string;
    icon?: string;
    iconColor?: string;
    confirmText?: string;
    cancelText?: string;
    confirmColor?: string;
    onConfirm?: () => void;
}

function showModal(options: ModalOptions) {
    const modal = document.createElement('div');
    Object.assign(modal.style, {
        position: 'fixed', top: '0', left: '0', width: '100%', height: '100%',
        backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center',
        justifyContent: 'center', zIndex: '2000'
    });

    const modalContent = document.createElement('div');
    Object.assign(modalContent.style, {
        backgroundColor: 'white', padding: '40px', borderRadius: '12px',
        textAlign: 'center', maxWidth: '400px', width: '90%',
        animation: 'fadeIn 0.3s ease'
    });

    // Keys for buttons
    const confirmBtnId = 'modalConfirmBtn';
    const cancelBtnId = 'modalCancelBtn';
    const hasCancel = !!options.cancelText;

    const iconHtml = options.icon ? `<i class="${options.icon}" style="font-size: 4rem; color: ${options.iconColor || '#28a745'}; margin-bottom: 20px;"></i>` : '';

    // Buttons HTML
    let buttonsHtml = `
        <button id="${confirmBtnId}" style="background-color: ${options.confirmColor || '#4a6bff'}; color: white; border: none; padding: 12px 30px; border-radius: 8px; cursor: pointer; font-weight: 500; margin: 0 5px;">${options.confirmText || '确定'}</button>
    `;

    if (hasCancel) {
        buttonsHtml += `
            <button id="${cancelBtnId}" style="background-color: #e9ecef; color: #333; border: none; padding: 12px 30px; border-radius: 8px; cursor: pointer; font-weight: 500; margin: 0 5px;">${options.cancelText}</button>
        `;
    }

    modalContent.innerHTML = `
        ${iconHtml}
        <h2 style="margin-bottom: 15px;">${options.title}</h2>
        <p style="margin-bottom: 25px; color: #666;">${options.message}</p>
        <div style="display: flex; justify-content: center; margin-top: 20px;">
            ${buttonsHtml}
        </div>
    `;

    modal.appendChild(modalContent);
    document.body.appendChild(modal);

    // Event Handlers
    const close = () => {
        if (document.body.contains(modal)) {
            document.body.removeChild(modal);
        }
    };

    document.getElementById(confirmBtnId)?.addEventListener('click', () => {
        close();
        if (options.onConfirm) options.onConfirm();
    });

    if (hasCancel) {
        document.getElementById(cancelBtnId)?.addEventListener('click', close);
    }

    // Click outside to close
    modal.addEventListener('click', (e) => {
        if (e.target === modal) close();
    });
}

function deleteTask(id: string) {
    showModal({
        title: '删除任务',
        message: '确定要删除这个任务吗？此操作无法撤销。',
        icon: 'fas fa-exclamation-circle',
        iconColor: '#dc3545',
        confirmText: '删除',
        confirmColor: '#dc3545',
        cancelText: '取消',
        onConfirm: () => {
            tasks = tasks.filter(t => t.id !== id);
            saveTasks();
            renderTasks();
        }
    });
}

// ... existing helper functions (updateStats) ... 
function updateStats() {
    // const completedCount = tasks.filter(t => t.completed).length;
    // const pendingCount = tasks.filter(t => !t.completed).length;
}

// --- Event Listeners ---

if (addTaskBtn) {
    addTaskBtn.addEventListener('click', addTask);
}

if (taskInput) {
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTask();
    });
}

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.getAttribute('data-filter') as 'all' | 'active' | 'completed';
        renderTasks();
    });
});

// --- Legacy / Landing Page Logic ---
document.addEventListener('DOMContentLoaded', function () {
    renderTasks(); // Initial Render

    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function () {
            navLinks.classList.toggle('active');
        });
    }

    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (this: HTMLElement, e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === null || targetId === '#') return;

            const targetElement = document.querySelector(targetId) as HTMLElement;
            if (targetElement) {
                if (navLinks) navLinks.classList.remove('active');
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Contact Support
    const contactBtns = document.querySelectorAll('.btn-contact');
    contactBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            showModal({
                title: '联系客服',
                message: '如有任何问题或建议，请发送邮件至：\nsupport@donexx.com',
                icon: 'fas fa-envelope-open-text',
                iconColor: '#4a6bff',
                confirmText: '好的'
            });
        });
    });

    // Sign Up / Pricing Buttons
    const signupButtons = document.querySelectorAll('.btn-pricing');
    signupButtons.forEach(button => {
        button.addEventListener('click', function (this: HTMLElement, e: Event) {
            if (this.getAttribute('href') === '#') {
                e.preventDefault();
                showModal({
                    title: '欢迎使用 Done XX!',
                    message: '您已成功注册。开始管理您的任务，提高工作效率吧！',
                    icon: 'fas fa-check-circle',
                    iconColor: '#28a745',
                    confirmText: '开始使用'
                });
            }
        });
    });

    // 滚动时导航栏效果 + Scroll Spy
    window.addEventListener('scroll', function () {
        const navbar = document.querySelector('.navbar') as HTMLElement;
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
                navbar.style.padding = '10px 0';
            } else {
                navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
                navbar.style.padding = '15px 0';
            }
        }

        // Scroll Spy
        const sections = document.querySelectorAll('section');
        const navLinksArr = document.querySelectorAll('.nav-links a');

        let currentSectionId = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            // const sectionHeight = section.clientHeight; // Unused
            if (window.scrollY >= (sectionTop - 150)) {
                currentSectionId = section.getAttribute('id') || '';
            }
        });

        navLinksArr.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
});

// 导出模块（Vite 需要）
export default {};