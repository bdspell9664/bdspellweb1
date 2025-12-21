// 主应用模块

/**
 * 初始化应用
 */
function initApp() {
    // 初始化主题切换功能
    initThemeToggle();
    
    // 初始化移动端菜单
    initMobileMenu();
    
    // 初始化页面加载动画
    initPageLoad();
    
    // 初始化平滑滚动
    initSmoothScroll();
    
    // 初始化导航栏滚动效果
    initNavbarScroll();
    
    // 初始化返回顶部按钮
    initBackToTop();
    
    // 初始化滚动进度条
    initScrollProgress();
    
    // 初始化图片懒加载
    initLazyLoading();
    
    // 初始化代码高亮
    initCodeHighlight();
    
    // 初始化天气显示（可选）
    initWeather();
}

/**
 * 初始化主题切换功能
 */
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;
    
    // 检查用户偏好主题
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = localStorage.getItem('theme');
    
    // 设置初始主题
    if (savedTheme) {
        document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    } else {
        document.documentElement.classList.toggle('dark', prefersDark);
    }
    
    // 主题切换按钮点击事件
    themeToggle.addEventListener('click', () => {
        // 切换主题类
        document.documentElement.classList.toggle('dark');
        
        // 保存主题偏好
        const currentTheme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
        localStorage.setItem('theme', currentTheme);
    });
    
    // 监听系统主题变化
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            document.documentElement.classList.toggle('dark', e.matches);
        }
    });
}

/**
 * 初始化移动端菜单
 */
function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (!mobileMenuToggle || !mobileMenu) return;
    
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        mobileMenuToggle.classList.toggle('active');
    });
    
    // 点击菜单外部关闭菜单
    document.addEventListener('click', (e) => {
        if (!mobileMenu.contains(e.target) && e.target !== mobileMenuToggle) {
            mobileMenu.classList.add('hidden');
            mobileMenuToggle.classList.remove('active');
        }
    });
    
    // 点击导航链接后关闭菜单
    const navLinks = mobileMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            mobileMenuToggle.classList.remove('active');
        });
    });
}

/**
 * 初始化页面加载动画
 */
function initPageLoad() {
    // 添加页面加载完成类
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });
    
    // 初始淡入动画
    const fadeElements = document.querySelectorAll('.blog-card, .wallpaper-item, .hobby-item');
    fadeElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        // 延迟显示元素，创建瀑布流效果
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    // 元素进入视口动画
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // 观察所有需要动画的元素
    const animatedElements = document.querySelectorAll('.section, .fade-in, .scale-in, .slide-in-up, .slide-in-left, .slide-in-right');
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

/**
 * 初始化平滑滚动
 */
function initSmoothScroll() {
    // 为所有锚点链接添加平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // 计算滚动位置（考虑导航栏高度）
                const navbarHeight = document.querySelector('nav').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                // 平滑滚动
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * 初始化导航栏滚动效果
 */
function initNavbarScroll() {
    const navbar = document.querySelector('nav');
    if (!navbar) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('bg-white/95', 'backdrop-blur-md', 'shadow-xl', 'py-2');
            navbar.classList.remove('bg-white/80', 'shadow-md', 'py-4');
        } else {
            navbar.classList.remove('bg-white/95', 'backdrop-blur-md', 'shadow-xl', 'py-2');
            navbar.classList.add('bg-white/80', 'shadow-md', 'py-4');
        }
    });
}

/**
 * 初始化返回顶部按钮
 */
function initBackToTop() {
    // 使用HTML中已添加的返回顶部按钮
    const backToTopBtn = document.getElementById('backToTop');
    if (!backToTopBtn) return;
    
    // 显示/隐藏返回顶部按钮
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.remove('opacity-0', 'invisible');
            backToTopBtn.classList.add('opacity-100', 'visible');
        } else {
            backToTopBtn.classList.remove('opacity-100', 'visible');
            backToTopBtn.classList.add('opacity-0', 'invisible');
        }
    });
    
    // 点击返回顶部
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * 初始化图片懒加载
 */
function initLazyLoading() {
    // 检查浏览器是否支持Intersection Observer
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img.lazy');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const image = entry.target;
                    
                    // 设置图片src
                    image.src = image.dataset.src;
                    if (image.dataset.srcset) {
                        image.srcset = image.dataset.srcset;
                    }
                    
                    // 添加加载完成类
                    image.addEventListener('load', () => {
                        image.classList.add('loaded');
                    });
                    
                    // 停止观察该图片
                    observer.unobserve(image);
                }
            });
        }, {
            // 提前50px加载
            rootMargin: '50px 0px',
            threshold: 0.1
        });
        
        // 观察所有懒加载图片
        lazyImages.forEach(image => {
            imageObserver.observe(image);
        });
    } else {
        // 降级方案：使用传统的滚动监听
        const lazyImages = document.querySelectorAll('img.lazy');
        
        const loadImages = () => {
            lazyImages.forEach(image => {
                if (image.getBoundingClientRect().top < window.innerHeight) {
                    image.src = image.dataset.src;
                    if (image.dataset.srcset) {
                        image.srcset = image.dataset.srcset;
                    }
                    image.addEventListener('load', () => {
                        image.classList.add('loaded');
                    });
                    // 移除lazy类，避免重复加载
                    image.classList.remove('lazy');
                }
            });
            
            // 如果所有图片都加载完成，移除滚动事件监听
            if (document.querySelectorAll('img.lazy').length === 0) {
                window.removeEventListener('scroll', loadImages);
                window.removeEventListener('resize', loadImages);
                window.removeEventListener('orientationchange', loadImages);
            }
        };
        
        // 监听滚动和窗口变化事件
        window.addEventListener('scroll', loadImages);
        window.addEventListener('resize', loadImages);
        window.addEventListener('orientationchange', loadImages);
        
        // 初始加载
        loadImages();
    }
}

/**
 * 初始化代码高亮
 */
function initCodeHighlight() {
    // 检查highlight.js是否已加载
    if (window.hljs) {
        // 高亮所有代码块
        window.hljs.highlightAll();
        
        // 监听新添加的代码块，动态高亮
        const observer = new MutationObserver((mutations) => {
            mutations.forEach(mutation => {
                mutation.addedNodes.forEach(node => {
                    if (node.nodeType === 1) {
                        const codeBlocks = node.querySelectorAll('pre code');
                        codeBlocks.forEach(block => {
                            window.hljs.highlightElement(block);
                        });
                    }
                });
            });
        });
        
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }
}

/**
 * 初始化滚动进度条
 */
function initScrollProgress() {
    const scrollProgress = document.getElementById('scrollProgress');
    if (!scrollProgress) return;
    
    // 监听滚动事件，更新进度条
    window.addEventListener('scroll', () => {
        const totalHeight = document.body.scrollHeight - window.innerHeight;
        const progress = (window.pageYOffset / totalHeight) * 100;
        scrollProgress.style.transform = `scaleX(${progress / 100})`;
    });
}

/**
 * 初始化天气显示（可选功能）
 */
function initWeather() {
    // 实际项目中，这里会调用天气API获取当前天气信息
    // 例如：
    // fetch('https://api.weatherapi.com/v1/current.json?key=YOUR_API_KEY&q=auto:ip')
    //     .then(response => response.json())
    //     .then(data => {
    //         // 显示天气信息
    //         console.log('当前天气:', data);
    //     })
    //     .catch(error => {
    //         console.error('获取天气失败:', error);
    //     });
    
    console.log('天气功能已初始化');
}

/**
 * 显示通知
 * @param {string} message - 通知消息
 * @param {string} type - 通知类型 (success, error, warning, info)
 */
function showNotification(message, type = 'info') {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    // 通知图标映射
    const icons = {
        success: '<i class="fas fa-check-circle notification-icon"></i>',
        error: '<i class="fas fa-exclamation-circle notification-icon"></i>',
        warning: '<i class="fas fa-exclamation-triangle notification-icon"></i>',
        info: '<i class="fas fa-info-circle notification-icon"></i>'
    };
    
    notification.innerHTML = `
        ${icons[type] || icons.info}
        <span class="notification-message">${message}</span>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // 添加到页面
    document.body.appendChild(notification);
    
    // 触发显示动画
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // 关闭按钮事件
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        closeNotification(notification);
    });
    
    // 自动关闭
    setTimeout(() => {
        closeNotification(notification);
    }, 3000);
}

/**
 * 关闭通知
 * @param {HTMLElement} notification - 通知元素
 */
function closeNotification(notification) {
    notification.classList.remove('show');
    notification.classList.add('fade-out');
    setTimeout(() => {
        notification.remove();
    }, 350);
}

// 当DOM加载完成后初始化应用
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// 导出全局函数（可选）
window.showNotification = showNotification;
