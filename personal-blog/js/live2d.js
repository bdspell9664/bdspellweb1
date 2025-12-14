// Live2D板娘功能模块

/**
 * 初始化Live2D板娘
 */
function initLive2D() {
    // 检查是否支持WebGL
    if (!isWebGLSupported()) {
        console.log('当前浏览器不支持WebGL，无法加载Live2D');
        return;
    }
    
    // 创建Live2D容器
    const live2dContainer = document.getElementById('live2d-container');
    if (!live2dContainer) return;
    
    // 加载Live2D模型
    loadLive2DModel(live2dContainer);
    
    // 添加鼠标交互
    addMouseInteraction(live2dContainer);
    
    // 添加简单的对话功能
    addDialogueFunction();
}

/**
 * 检查浏览器是否支持WebGL
 * @returns {boolean} - 是否支持WebGL
 */
function isWebGLSupported() {
    try {
        const canvas = document.createElement('canvas');
        return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
    } catch (e) {
        return false;
    }
}

/**
 * 加载Live2D模型
 * @param {HTMLElement} container - Live2D容器元素
 */
function loadLive2DModel(container) {
    // 注意：这里使用的是简化版的Live2D实现，实际项目中需要引入官方SDK或第三方库
    
    // 创建canvas元素
    const canvas = document.createElement('canvas');
    canvas.id = 'live2d-canvas';
    canvas.width = 200;
    canvas.height = 300;
    canvas.style.borderRadius = '8px';
    canvas.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    container.appendChild(canvas);
    
    // 绘制一个简单的角色占位符
    const ctx = canvas.getContext('2d');
    drawLive2DPlaceholder(ctx);
    
    // 实际项目中，这里会使用Live2D SDK加载模型
    // 例如：
    // Live2D.init();
    // const model = Live2D.Model.fromPath('live2d/model.json');
    // model.setCanvas(canvas);
    // model.startAnimation();
    
    console.log('Live2D模型加载完成');
}

/**
 * 绘制Live2D占位符
 * @param {CanvasRenderingContext2D} ctx - Canvas上下文
 */
function drawLive2DPlaceholder(ctx) {
    const canvas = ctx.canvas;
    
    // 清空画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 绘制背景
    ctx.fillStyle = '#f0f9ff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 绘制头发
    ctx.fillStyle = '#374151';
    ctx.beginPath();
    ctx.arc(100, 120, 60, 0, Math.PI * 2);
    ctx.fill();
    
    // 绘制脸部
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.arc(100, 140, 45, 0, Math.PI * 2);
    ctx.fill();
    
    // 绘制眼睛
    ctx.fillStyle = '#1f2937';
    // 左眼
    ctx.beginPath();
    ctx.arc(80, 130, 8, 0, Math.PI * 2);
    ctx.fill();
    // 右眼
    ctx.beginPath();
    ctx.arc(120, 130, 8, 0, Math.PI * 2);
    ctx.fill();
    
    // 绘制嘴巴
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(100, 155, 8, 0, Math.PI);
    ctx.fill();
    
    // 绘制身体
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(70, 180, 60, 80);
    
    // 绘制手臂
    ctx.fillStyle = '#fef3c7';
    // 左臂
    ctx.fillRect(50, 180, 20, 60);
    // 右臂
    ctx.fillRect(130, 180, 20, 60);
    
    // 绘制文字
    ctx.fillStyle = '#374151';
    ctx.font = '14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Live2D板娘', 100, 280);
}

/**
 * 添加鼠标交互
 * @param {HTMLElement} container - Live2D容器元素
 */
function addMouseInteraction(container) {
    const canvas = document.getElementById('live2d-canvas');
    if (!canvas) return;
    
    // 鼠标跟随效果
    document.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // 计算鼠标在canvas中的位置比例
        const ratioX = x / rect.width;
        const ratioY = y / rect.height;
        
        // 简单的鼠标跟随效果（实际项目中会控制模型的头部转动）
        canvas.style.transform = `translate(${ratioX * 10 - 5}px, ${ratioY * 10 - 5}px)`;
    });
    
    // 鼠标点击效果
    canvas.addEventListener('click', (e) => {
        // 简单的点击反馈（实际项目中会触发模型动画或对话）
        canvas.style.transform = 'scale(1.05)';
        setTimeout(() => {
            canvas.style.transform = 'scale(1)';
        }, 200);
        
        // 显示随机对话
        showRandomDialogue();
    });
    
    // 鼠标悬停效果
    canvas.addEventListener('mouseenter', () => {
        canvas.style.transform = 'scale(1.05)';
    });
    
    canvas.addEventListener('mouseleave', () => {
        canvas.style.transform = 'scale(1)';
    });
}

/**
 * 添加简单的对话功能
 */
function addDialogueFunction() {
    // 创建对话容器
    const dialogueContainer = document.createElement('div');
    dialogueContainer.id = 'live2d-dialogue';
    dialogueContainer.style.cssText = `
        position: fixed;
        bottom: 310px;
        right: 20px;
        max-width: 250px;
        padding: 12px 16px;
        background-color: rgba(255, 255, 255, 0.9);
        border: 1px solid #e5e7eb;
        border-radius: 18px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        font-size: 14px;
        color: #374151;
        z-index: 45;
        opacity: 0;
        transition: opacity 0.3s ease;
        pointer-events: none;
    `;
    document.body.appendChild(dialogueContainer);
    
    // 初始化时显示欢迎对话
    setTimeout(() => {
        showDialogue('你好呀！欢迎来到我的个人博客~');
    }, 1000);
}

/**
 * 显示对话
 * @param {string} text - 对话文本
 */
function showDialogue(text) {
    const dialogueContainer = document.getElementById('live2d-dialogue');
    if (!dialogueContainer) return;
    
    dialogueContainer.textContent = text;
    dialogueContainer.style.opacity = '1';
    
    // 3秒后自动隐藏
    setTimeout(() => {
        dialogueContainer.style.opacity = '0';
    }, 3000);
}

/**
 * 显示随机对话
 */
function showRandomDialogue() {
    const dialogues = [
        '你好呀！',
        '很高兴见到你~',
        '欢迎来到我的博客！',
        '有什么可以帮你的吗？',
        '今天天气真好呀！',
        '喜欢我的博客吗？',
        '记得常来看看哦~',
        '谢谢你的支持！',
        '一起加油吧！',
        '你是最棒的！'
    ];
    
    const randomIndex = Math.floor(Math.random() * dialogues.length);
    showDialogue(dialogues[randomIndex]);
}

/**
 * 根据时间显示不同的问候语
 */
function showTimeGreeting() {
    const now = new Date();
    const hour = now.getHours();
    let greeting = '';
    
    if (hour < 6) {
        greeting = '这么晚了还没睡吗？要注意休息哦~';
    } else if (hour < 12) {
        greeting = '早上好！今天也要元气满满哦~';
    } else if (hour < 14) {
        greeting = '中午好！记得吃午饭哦~';
    } else if (hour < 18) {
        greeting = '下午好！工作辛苦了~';
    } else if (hour < 22) {
        greeting = '晚上好！今天过得怎么样？';
    } else {
        greeting = '夜深了，早点休息吧~';
    }
    
    showDialogue(greeting);
}

// 当DOM加载完成后初始化Live2D
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLive2D);
} else {
    initLive2D();
}
