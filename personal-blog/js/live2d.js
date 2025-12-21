// Live2D板娘功能模块 - 可爱少女模型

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
    
    // 设置Live2D容器样式
    live2dContainer.style.cssText = `
        position: fixed;
        bottom: 0;
        right: 0;
        z-index: 40;
        width: 250px;
        height: 350px;
        pointer-events: none;
    `;
    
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
    // 使用live2d-widget.js库加载真实Live2D模型
    const modelUrl = 'https://fastly.jsdelivr.net/gh/Eikanya/Live2d-model/%E6%9C%BA%E5%8A%A8%E6%88%98%E9%98%9F/siluokayi/model.model.json';
    
    // 首先加载live2d-widget.js库
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/live2d-widget@3.1.4/lib/L2Dwidget.min.js';
    script.onload = () => {
        // 初始化Live2D模型
        if (window.L2Dwidget) {
            window.L2Dwidget.init({
                model: {
                    jsonPath: modelUrl,
                    scale: 1
                },
                display: {
                    superSample: 2,
                    width: 250,
                    height: 350,
                    position: 'right',
                    hOffset: 0,
                    vOffset: 0
                },
                mobile: {
                    show: true,
                    scale: 0.8
                },
                react: {
                    opacityDefault: 0.9,
                    opacityOnHover: 1.0
                },
                dialog: {
                    enable: true,
                    script: {
                        'tap body': '你好呀！',
                        'tap face': '哎呀，不要乱摸人家的脸啦~',
                        'tap head': '你在看什么呢？',
                        'tap breast': '讨厌！不要碰那里！',
                        'tap stomach': '肚子有点饿了呢...',
                        'tap leg': '我的腿很可爱吧？'
                    }
                }
            });
            console.log('Live2D模型加载完成');
        } else {
            console.error('L2Dwidget未找到，无法加载Live2D模型');
        }
    };
    script.onerror = () => {
        console.error('live2d-widget.js库加载失败');
        // 加载失败时绘制占位符
        drawFallbackModel(container);
    };
    document.head.appendChild(script);
}

/**
 * 绘制可爱的少女角色
 * @param {CanvasRenderingContext2D} ctx - Canvas上下文
 */
function drawCuteGirlModel(ctx) {
    const canvas = ctx.canvas;
    
    // 清空画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 绘制背景
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#ffe4e6');
    gradient.addColorStop(1, '#e0f2fe');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 绘制头发（粉色渐变）
    const hairGradient = ctx.createLinearGradient(125, 80, 125, 180);
    hairGradient.addColorStop(0, '#f472b6');
    hairGradient.addColorStop(1, '#ec4899');
    
    // 头发主体
    ctx.fillStyle = hairGradient;
    ctx.beginPath();
    ctx.arc(125, 120, 80, 0, Math.PI * 2);
    ctx.fill();
    
    // 头发刘海
    ctx.beginPath();
    ctx.moveTo(50, 100);
    ctx.quadraticCurveTo(80, 60, 125, 80);
    ctx.quadraticCurveTo(170, 60, 200, 100);
    ctx.lineTo(200, 140);
    ctx.quadraticCurveTo(160, 120, 125, 150);
    ctx.quadraticCurveTo(90, 120, 50, 140);
    ctx.closePath();
    ctx.fill();
    
    // 绘制脸部
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.arc(125, 140, 55, 0, Math.PI * 2);
    ctx.fill();
    
    // 绘制耳朵
    // 左耳
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.arc(70, 130, 12, 0, Math.PI * 2);
    ctx.fill();
    // 右耳
    ctx.beginPath();
    ctx.arc(180, 130, 12, 0, Math.PI * 2);
    ctx.fill();
    
    // 绘制眼睛（闪亮效果）
    // 左眼
    // 眼白
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.ellipse(100, 135, 12, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    // 瞳孔
    ctx.fillStyle = '#1e40af';
    ctx.beginPath();
    ctx.arc(100, 135, 6, 0, Math.PI * 2);
    ctx.fill();
    // 高光
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(97, 132, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(103, 138, 1.5, 0, Math.PI * 2);
    ctx.fill();
    
    // 右眼
    // 眼白
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.ellipse(150, 135, 12, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    // 瞳孔
    ctx.fillStyle = '#1e40af';
    ctx.beginPath();
    ctx.arc(150, 135, 6, 0, Math.PI * 2);
    ctx.fill();
    // 高光
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(147, 132, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(153, 138, 1.5, 0, Math.PI * 2);
    ctx.fill();
    
    // 绘制眉毛
    ctx.strokeStyle = '#f472b6';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    // 左眉毛
    ctx.beginPath();
    ctx.moveTo(85, 120);
    ctx.quadraticCurveTo(100, 115, 115, 120);
    ctx.stroke();
    // 右眉毛
    ctx.beginPath();
    ctx.moveTo(135, 120);
    ctx.quadraticCurveTo(150, 115, 165, 120);
    ctx.stroke();
    
    // 绘制腮红
    ctx.fillStyle = '#fbcfe8';
    ctx.globalAlpha = 0.6;
    // 左腮红
    ctx.beginPath();
    ctx.arc(80, 155, 15, 0, Math.PI * 2);
    ctx.fill();
    // 右腮红
    ctx.beginPath();
    ctx.arc(170, 155, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    
    // 绘制嘴巴（微笑）
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(125, 165, 10, 0, Math.PI);
    ctx.fill();
    
    // 绘制身体和衣服
    // 身体
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(100, 200, 50, 80);
    
    // 衣服（蓝色连衣裙）
    const dressGradient = ctx.createLinearGradient(100, 200, 150, 280);
    dressGradient.addColorStop(0, '#93c5fd');
    dressGradient.addColorStop(1, '#3b82f6');
    
    ctx.fillStyle = dressGradient;
    ctx.beginPath();
    ctx.moveTo(100, 200);
    ctx.lineTo(80, 280);
    ctx.lineTo(170, 280);
    ctx.lineTo(150, 200);
    ctx.closePath();
    ctx.fill();
    
    // 衣服装饰
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(125, 200);
    ctx.lineTo(125, 280);
    ctx.stroke();
    
    // 绘制手臂
    // 左臂
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(75, 200, 25, 60);
    // 右臂
    ctx.fillRect(150, 200, 25, 60);
    
    // 绘制手部
    // 左手
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.arc(87, 260, 10, 0, Math.PI * 2);
    ctx.fill();
    // 右手
    ctx.beginPath();
    ctx.arc(162, 260, 10, 0, Math.PI * 2);
    ctx.fill();
    
    // 绘制文字标签
    ctx.fillStyle = '#ec4899';
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('可爱少女', 125, 320);
    
    // 绘制小爱心装饰
    drawHeart(ctx, 50, 50, 8, '#ef4444');
    drawHeart(ctx, 200, 60, 6, '#ec4899');
    drawHeart(ctx, 125, 30, 5, '#f472b6');
}

/**
 * 绘制备选模型（当Live2D库加载失败时使用）
 * @param {HTMLElement} container - Live2D容器元素
 */
function drawFallbackModel(container) {
    // 创建canvas元素
    const canvas = document.createElement('canvas');
    canvas.id = 'live2d-canvas';
    canvas.width = 250;
    canvas.height = 350;
    canvas.style.cssText = `
        width: 250px;
        height: 350px;
        border-radius: 16px;
        box-shadow: 0 8px 30px rgba(236, 72, 153, 0.2);
        pointer-events: all;
        transition: all 0.3s ease;
    `;
    container.appendChild(canvas);
    
    // 绘制可爱的少女角色
    const ctx = canvas.getContext('2d');
    drawCuteGirlModel(ctx);
    
    // 添加简单的交互效果
    canvas.addEventListener('mouseenter', () => {
        canvas.style.transform = 'scale(1.05) translateY(-10px)';
        canvas.style.boxShadow = '0 12px 40px rgba(236, 72, 153, 0.3)';
    });
    
    canvas.addEventListener('mouseleave', () => {
        canvas.style.transform = 'scale(1) translateY(0)';
        canvas.style.boxShadow = '0 8px 30px rgba(236, 72, 153, 0.2)';
    });
    
    canvas.addEventListener('click', () => {
        canvas.style.transform = 'scale(1.05)';
        setTimeout(() => {
            canvas.style.transform = 'scale(1)';
        }, 200);
        showRandomDialogue();
    });
}

/**
 * 绘制爱心
 * @param {CanvasRenderingContext2D} ctx - Canvas上下文
 * @param {number} x - 爱心中心点X坐标
 * @param {number} y - 爱心中心点Y坐标
 * @param {number} size - 爱心大小
 * @param {string} color - 爱心颜色
 */
function drawHeart(ctx, x, y, size, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y + size / 2);
    ctx.quadraticCurveTo(x - size / 2, y - size / 2, x - size, y + size / 2);
    ctx.quadraticCurveTo(x - size, y + size, x, y + size * 1.5);
    ctx.quadraticCurveTo(x + size, y + size, x + size, y + size / 2);
    ctx.quadraticCurveTo(x + size / 2, y - size / 2, x, y + size / 2);
    ctx.closePath();
    ctx.fill();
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
