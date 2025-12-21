// 登录认证模块

/**
 * 初始化登录功能
 */
function initAuth() {
    // 检查是否需要登录保护
    checkAuthProtection();
    
    // 初始化登录表单
    initLoginForm();
    
    // 初始化退出功能
    initLogout();
    
    // 初始化密码显示/隐藏功能
    initPasswordToggle();
}

/**
 * 检查页面是否需要登录保护
 */
function checkAuthProtection() {
    // 获取当前页面的路径
    const path = window.location.pathname;
    
    // 如果是管理员页面且不在登录页，则检查登录状态
    if (path.includes('/admin/') && !path.endsWith('/admin/login.html')) {
        if (!isLoggedIn()) {
            // 未登录，跳转到登录页
            window.location.href = 'login.html';
        }
    }
}

/**
 * 检查用户是否已登录
 * @returns {boolean} - 是否已登录
 */
function isLoggedIn() {
    // 从localStorage获取登录状态
    const token = localStorage.getItem('adminToken');
    return !!token;
}

/**
 * 初始化登录表单
 */
function initLoginForm() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;
    
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // 获取表单数据
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const remember = document.getElementById('remember').checked;
        
        // 简单的登录验证（实际项目中应该调用API）
        if (username === 'admin' && password === 'admin123') {
            // 登录成功
            handleLoginSuccess(remember);
        } else {
            // 登录失败
            handleLoginFailure();
        }
    });
}

/**
 * 处理登录成功
 * @param {boolean} remember - 是否记住登录状态
 */
function handleLoginSuccess(remember) {
    // 生成模拟的token
    const token = 'mock-admin-token-' + Date.now();
    
    // 保存登录状态
    if (remember) {
        // 记住登录状态，保存7天
        const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
        localStorage.setItem('adminToken', token);
        localStorage.setItem('adminTokenExpires', expires.toISOString());
    } else {
        // 不记住登录状态，只保存到会话结束
        sessionStorage.setItem('adminToken', token);
    }
    
    // 显示成功提示
    showMessage('登录成功！正在跳转...', 'success');
    
    // 跳转到管理员首页
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

/**
 * 处理登录失败
 */
function handleLoginFailure() {
    // 显示错误信息
    const errorMessage = document.getElementById('errorMessage');
    if (errorMessage) {
        errorMessage.textContent = '用户名或密码错误，请重试！';
        errorMessage.classList.remove('hidden');
        
        // 3秒后隐藏错误信息
        setTimeout(() => {
            errorMessage.classList.add('hidden');
        }, 3000);
    }
}

/**
 * 初始化退出功能
 */
function initLogout() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (!logoutBtn) return;
    
    logoutBtn.addEventListener('click', () => {
        // 清除登录状态
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminTokenExpires');
        sessionStorage.removeItem('adminToken');
        
        // 显示退出提示
        showMessage('已退出登录！', 'success');
        
        // 跳转到登录页
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1000);
    });
}

/**
 * 初始化密码显示/隐藏功能
 */
function initPasswordToggle() {
    const toggleBtn = document.getElementById('togglePassword');
    if (!toggleBtn) return;
    
    toggleBtn.addEventListener('click', () => {
        const passwordInput = document.getElementById('password');
        const icon = toggleBtn.querySelector('i');
        
        if (passwordInput.type === 'password') {
            // 显示密码
            passwordInput.type = 'text';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            // 隐藏密码
            passwordInput.type = 'password';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    });
}

/**
 * 显示消息提示
 * @param {string} message - 消息内容
 * @param {string} type - 消息类型 (success, error, warning, info)
 */
function showMessage(message, type = 'info') {
    // 检查是否已有消息元素
    let messageElement = document.getElementById('messageToast');
    
    if (!messageElement) {
        // 创建消息元素
        messageElement = document.createElement('div');
        messageElement.id = 'messageToast';
        messageElement.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            color: white;
            font-weight: 500;
            z-index: 1000;
            animation: slideInRight 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
        `;
        document.body.appendChild(messageElement);
    }
    
    // 设置消息内容和样式
    messageElement.textContent = message;
    
    // 根据类型设置背景色
    switch (type) {
        case 'success':
            messageElement.style.backgroundColor = '#10b981';
            break;
        case 'error':
            messageElement.style.backgroundColor = '#ef4444';
            break;
        case 'warning':
            messageElement.style.backgroundColor = '#f59e0b';
            break;
        case 'info':
        default:
            messageElement.style.backgroundColor = '#3b82f6';
            break;
    }
    
    // 显示消息
    messageElement.style.display = 'block';
    
    // 3秒后隐藏消息
    setTimeout(() => {
        messageElement.style.display = 'none';
    }, 3000);
}

// 添加动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// 当DOM加载完成后初始化登录功能
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAuth);
} else {
    initAuth();
}
