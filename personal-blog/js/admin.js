// 管理员功能模块

/**
 * 初始化管理员功能
 */
function initAdmin() {
    // 初始化当前日期显示
    initCurrentDate();
    
    // 初始化博客管理功能
    initBlogManagement();
    
    // 初始化设置功能
    initSettings();
    
    // 初始化统计数据
    initStats();
}

/**
 * 初始化当前日期显示
 */
function initCurrentDate() {
    const currentDateElement = document.getElementById('currentDate');
    if (!currentDateElement) return;
    
    // 获取当前日期
    const now = new Date();
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long'
    };
    const formattedDate = now.toLocaleDateString('zh-CN', options);
    
    // 更新日期显示
    currentDateElement.textContent = formattedDate;
}

/**
 * 初始化博客管理功能
 */
function initBlogManagement() {
    // 博客编辑功能
    const blogForm = document.getElementById('blogForm');
    if (blogForm) {
        blogForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // 获取表单数据
            const title = document.getElementById('title').value;
            const category = document.getElementById('category').value;
            const tags = document.getElementById('tags').value;
            const content = document.getElementById('content').value;
            const status = document.getElementById('status').value;
            const publishDate = document.getElementById('publishDate').value;
            
            // 简单的表单验证
            if (!title || !content) {
                showMessage('标题和内容不能为空！', 'error');
                return;
            }
            
            // 模拟提交数据（实际项目中应该调用API）
            console.log('提交博客数据:', {
                title,
                category,
                tags,
                content,
                status,
                publishDate
            });
            
            // 显示成功消息
            showMessage('博客发布成功！', 'success');
            
            // 重置表单
            blogForm.reset();
            // 设置默认日期为今天
            document.getElementById('publishDate').value = new Date().toISOString().split('T')[0];
        });
    }
    
    // 博客删除功能
    const deleteButtons = document.querySelectorAll('.btn-delete');
    deleteButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            if (confirm('确定要删除这篇博客吗？')) {
                // 模拟删除操作
                console.log('删除博客');
                showMessage('博客删除成功！', 'success');
                // 移除博客项
                btn.closest('.blog-item').remove();
            }
        });
    });
}

/**
 * 初始化设置功能
 */
function initSettings() {
    const settingsForm = document.getElementById('settingsForm');
    if (!settingsForm) return;
    
    settingsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // 获取表单数据
        const siteTitle = document.getElementById('siteTitle').value;
        const siteDescription = document.getElementById('siteDescription').value;
        const nickname = document.getElementById('nickname').value;
        const bio = document.getElementById('bio').value;
        const currentPassword = document.getElementById('currentPassword').value;
        const newPassword = document.getElementById('newPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        // 简单的表单验证
        if (!siteTitle || !nickname) {
            showMessage('网站标题和昵称不能为空！', 'error');
            return;
        }
        
        // 密码修改验证
        if (newPassword || confirmPassword) {
            if (!currentPassword) {
                showMessage('修改密码需要输入当前密码！', 'error');
                return;
            }
            
            if (newPassword !== confirmPassword) {
                showMessage('新密码和确认密码不一致！', 'error');
                return;
            }
        }
        
        // 模拟保存设置（实际项目中应该调用API）
        console.log('保存设置:', {
            siteTitle,
            siteDescription,
            nickname,
            bio,
            hasPasswordChange: !!newPassword
        });
        
        // 显示成功消息
        showMessage('设置保存成功！', 'success');
    });
}

/**
 * 初始化统计数据
 */
function initStats() {
    // 模拟更新统计数据
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        const statNumber = card.querySelector('h3');
        if (statNumber) {
            // 简单的数字动画效果
            const targetNumber = parseInt(statNumber.textContent);
            animateNumber(statNumber, 0, targetNumber, 1000);
        }
    });
}

/**
 * 数字动画效果
 * @param {HTMLElement} element - 要动画的元素
 * @param {number} start - 起始值
 * @param {number} end - 结束值
 * @param {number} duration - 动画持续时间（毫秒）
 */
function animateNumber(element, start, end, duration) {
    const startTime = performance.now();
    
    function updateNumber(currentTime) {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        const currentNumber = Math.floor(start + (end - start) * progress);
        
        element.textContent = currentNumber;
        
        if (progress < 1) {
            requestAnimationFrame(updateNumber);
        }
    }
    
    requestAnimationFrame(updateNumber);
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

// 当DOM加载完成后初始化管理员功能
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAdmin);
} else {
    initAdmin();
}
