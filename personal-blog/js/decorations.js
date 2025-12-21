// 装饰元素和氛围设计模块

/**
 * 初始化装饰元素
 */
function initDecorations() {
    // 添加浮动的心形
    createFloatingHearts();
    
    // 添加闪烁的星星
    createTwinklingStars();
    
    // 添加蝴蝶飞舞效果
    createFlyingButterflies();
    
    // 添加樱花飘落效果
    createSakuraFall();
}

/**
 * 创建浮动的心形
 */
function createFloatingHearts() {
    const heartCount = 10;
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = '<i class="fas fa-heart"></i>';
        
        // 随机位置和大小
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
        heart.style.color = `hsl(${Math.random() * 30 + 330}, 100%, 70%)`;
        heart.style.opacity = Math.random() * 0.7 + 0.3;
        heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
        heart.style.animationDelay = Math.random() * 5 + 's';
        
        document.body.appendChild(heart);
    }
}

/**
 * 创建闪烁的星星
 */
function createTwinklingStars() {
    const starCount = 20;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'twinkling-star';
        star.innerHTML = '<i class="fas fa-star"></i>';
        
        // 随机位置和大小
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 50 + '%';
        star.style.fontSize = (Math.random() * 15 + 5) + 'px';
        star.style.color = `hsl(${Math.random() * 60 + 40}, 100%, 80%)`;
        star.style.opacity = Math.random() * 0.5 + 0.2;
        star.style.animationDuration = (Math.random() * 3 + 2) + 's';
        star.style.animationDelay = Math.random() * 5 + 's';
        
        document.body.appendChild(star);
    }
}

/**
 * 创建蝴蝶飞舞效果
 */
function createFlyingButterflies() {
    const butterflyCount = 5;
    
    for (let i = 0; i < butterflyCount; i++) {
        const butterfly = document.createElement('div');
        butterfly.className = 'flying-butterfly';
        butterfly.innerHTML = '<i class="fas fa-butterfly"></i>';
        
        // 随机位置和大小
        butterfly.style.left = Math.random() * 100 + '%';
        butterfly.style.top = Math.random() * 100 + '%';
        butterfly.style.fontSize = (Math.random() * 20 + 15) + 'px';
        butterfly.style.color = `hsl(${Math.random() * 360}, 70%, 60%)`;
        butterfly.style.opacity = Math.random() * 0.8 + 0.2;
        butterfly.style.animationDuration = (Math.random() * 10 + 10) + 's';
        butterfly.style.animationDelay = Math.random() * 5 + 's';
        
        document.body.appendChild(butterfly);
    }
}

/**
 * 创建樱花飘落效果
 */
function createSakuraFall() {
    const sakuraCount = 15;
    
    for (let i = 0; i < sakuraCount; i++) {
        const sakura = document.createElement('div');
        sakura.className = 'falling-sakura';
        sakura.innerHTML = '<i class="fas fa-leaf"></i>';
        
        // 随机位置和大小
        sakura.style.left = Math.random() * 100 + '%';
        sakura.style.top = '-' + Math.random() * 50 + 'px';
        sakura.style.fontSize = (Math.random() * 15 + 10) + 'px';
        sakura.style.color = `hsl(${Math.random() * 20 + 340}, 80%, 80%)`;
        sakura.style.opacity = Math.random() * 0.8 + 0.2;
        sakura.style.animationDuration = (Math.random() * 15 + 10) + 's';
        sakura.style.animationDelay = Math.random() * 5 + 's';
        sakura.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        document.body.appendChild(sakura);
    }
}

// 添加装饰元素的CSS样式
const decorationStyle = document.createElement('style');
decorationStyle.textContent = `
    /* 浮动心形样式 */
    .floating-heart {
        position: fixed;
        pointer-events: none;
        z-index: 1;
        animation: floatHeart 5s ease-in-out infinite;
        transform-origin: center;
    }
    
    @keyframes floatHeart {
        0%, 100% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.3;
        }
        25% {
            transform: translateY(-20px) rotate(10deg);
            opacity: 0.6;
        }
        50% {
            transform: translateY(-40px) rotate(0deg);
            opacity: 0.8;
        }
        75% {
            transform: translateY(-20px) rotate(-10deg);
            opacity: 0.6;
        }
    }
    
    /* 闪烁星星样式 */
    .twinkling-star {
        position: fixed;
        pointer-events: none;
        z-index: 1;
        animation: twinkle 3s ease-in-out infinite;
    }
    
    @keyframes twinkle {
        0%, 100% {
            opacity: 0.2;
            transform: scale(1);
        }
        50% {
            opacity: 1;
            transform: scale(1.2);
        }
    }
    
    /* 蝴蝶飞舞样式 */
    .flying-butterfly {
        position: fixed;
        pointer-events: none;
        z-index: 1;
        animation: flyButterfly 15s linear infinite;
        transform-origin: center;
    }
    
    @keyframes flyButterfly {
        0% {
            transform: translateX(-100px) translateY(0) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateX(calc(100vw + 100px)) translateY(-50px) rotate(360deg);
            opacity: 0;
        }
    }
    
    /* 樱花飘落样式 */
    .falling-sakura {
        position: fixed;
        pointer-events: none;
        z-index: 1;
        animation: fallSakura 20s linear infinite;
        transform-origin: center;
    }
    
    @keyframes fallSakura {
        0% {
            transform: translateY(-50px) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(calc(100vh + 50px)) rotate(360deg);
            opacity: 0;
        }
    }
    
    /* 装饰性边框 */
    .decorative-border {
        position: relative;
        padding: 1rem;
        background: rgba(255, 255, 255, 0.8);
        border-radius: 1.5rem;
        overflow: hidden;
    }
    
    .decorative-border::before {
        content: '';
        position: absolute;
        top: -2px;
        left: -2px;
        right: -2px;
        bottom: -2px;
        background: linear-gradient(45deg, #ec4899, #a855f7, #3b82f6, #ec4899);
        border-radius: 1.5rem;
        z-index: -1;
        animation: borderGlow 3s ease-in-out infinite;
    }
    
    @keyframes borderGlow {
        0%, 100% {
            opacity: 0.6;
        }
        50% {
            opacity: 1;
        }
    }
    
    /* 可爱的按钮装饰 */
    .btn-cute {
        position: relative;
        overflow: hidden;
        transition: all 0.3s ease;
    }
    
    .btn-cute::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
        transition: left 0.5s ease;
    }
    
    .btn-cute:hover::before {
        left: 100%;
    }
    
    /* 卡片装饰 */
    .card-cute {
        position: relative;
        overflow: hidden;
    }
    
    .card-cute::after {
        content: '';
        position: absolute;
        top: 0;
        right: 0;
        width: 80px;
        height: 80px;
        background: radial-gradient(circle, rgba(236, 72, 153, 0.1) 0%, transparent 70%);
        pointer-events: none;
    }
    
    /* 标题装饰 */
    .title-cute {
        position: relative;
        display: inline-block;
    }
    
    .title-cute::before,
    .title-cute::after {
        content: '✨';
        margin: 0 0.5rem;
        animation: sparkle 2s ease-in-out infinite;
    }
    
    @keyframes sparkle {
        0%, 100% {
            transform: scale(1) rotate(0deg);
            opacity: 0.5;
        }
        50% {
            transform: scale(1.2) rotate(180deg);
            opacity: 1;
        }
    }
    
    /* 滚动条美化 */
    ::-webkit-scrollbar {
        width: 8px;
        height: 8px;
    }
    
    ::-webkit-scrollbar-track {
        background: linear-gradient(180deg, #ffe4e6, #fce7f3, #e0f2fe);
        border-radius: 4px;
    }
    
    ::-webkit-scrollbar-thumb {
        background: linear-gradient(180deg, #ec4899, #a855f7, #3b82f6);
        border-radius: 4px;
        transition: all 0.3s ease;
    }
    
    ::-webkit-scrollbar-thumb:hover {
        transform: scale(1.1);
        box-shadow: 0 0 10px rgba(236, 72, 153, 0.5);
    }
    
    /* 选择文本样式 */
    ::selection {
        background: rgba(236, 72, 153, 0.3);
        color: #be185d;
    }
    
    ::-moz-selection {
        background: rgba(236, 72, 153, 0.3);
        color: #be185d;
    }
}
`;
document.head.appendChild(decorationStyle);

// 当DOM加载完成后初始化装饰元素
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDecorations);
} else {
    initDecorations();
}
