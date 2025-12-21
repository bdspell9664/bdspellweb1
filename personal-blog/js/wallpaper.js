// 壁纸功能模块

/**
 * 初始化壁纸功能
 */
function initWallpaper() {
    // 初始化壁纸筛选功能
    initWallpaperFilter();
    
    // 初始化壁纸排序功能
    initWallpaperSort();
    
    // 初始化壁纸分页功能
    initWallpaperPagination();
    
    // 初始化壁纸预览功能
    initWallpaperPreview();
    
    // 初始化壁纸操作功能（下载、设为桌面等）
    initWallpaperActions();
    
    // 初始化自动切换壁纸功能
    initAutoChangeWallpaper();
}

/**
 * 初始化壁纸筛选功能
 */
function initWallpaperFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const wallpaperItems = document.querySelectorAll('.wallpaper-item');
    
    if (!filterBtns.length || !wallpaperItems.length) return;
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // 更新筛选按钮状态
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const category = btn.dataset.category;
            
            // 筛选壁纸项
            wallpaperItems.forEach(item => {
                const itemCategory = item.dataset.category;
                if (category === 'all' || itemCategory === category) {
                    item.style.display = 'block';
                    // 添加淡入动画
                    item.style.opacity = '0';
                    setTimeout(() => {
                        item.style.opacity = '1';
                    }, 10);
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

/**
 * 初始化壁纸排序功能
 */
function initWallpaperSort() {
    const sortSelect = document.getElementById('sort');
    const wallpaperContainer = document.querySelector('.wallpaper-item')?.parentElement;
    
    if (!sortSelect || !wallpaperContainer) return;
    
    sortSelect.addEventListener('change', () => {
        const sortValue = sortSelect.value;
        const wallpaperItems = Array.from(wallpaperContainer.querySelectorAll('.wallpaper-item'));
        
        // 根据选择的排序方式对壁纸项进行排序
        let sortedItems;
        switch (sortValue) {
            case 'latest':
                // 最新上传（假设日期在项的data-date属性中）
                sortedItems = wallpaperItems.sort((a, b) => {
                    const dateA = new Date(a.dataset.date || '0000-00-00');
                    const dateB = new Date(b.dataset.date || '0000-00-00');
                    return dateB - dateA;
                });
                break;
            case 'popular':
                // 最受欢迎（假设下载量在项的data-downloads属性中）
                sortedItems = wallpaperItems.sort((a, b) => {
                    const downloadsA = parseInt(a.dataset.downloads || '0');
                    const downloadsB = parseInt(b.dataset.downloads || '0');
                    return downloadsB - downloadsA;
                });
                break;
            case 'random':
                // 随机排序
                sortedItems = [...wallpaperItems].sort(() => Math.random() - 0.5);
                break;
            default:
                sortedItems = wallpaperItems;
        }
        
        // 重新渲染壁纸项
        sortedItems.forEach(item => {
            wallpaperContainer.appendChild(item);
        });
    });
}

/**
 * 初始化壁纸分页功能
 */
function initWallpaperPagination() {
    const pageBtns = document.querySelectorAll('.page-btn');
    
    if (!pageBtns.length) return;
    
    pageBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // 跳过禁用的按钮
            if (btn.disabled) return;
            
            // 更新分页按钮状态
            pageBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // 模拟加载新页面内容
            // 实际项目中这里会发送请求获取对应页的壁纸数据
            console.log('切换到页面:', btn.textContent || '上一页/下一页');
        });
    });
}

/**
 * 初始化壁纸预览功能
 */
function initWallpaperPreview() {
    const wallpaperItems = document.querySelectorAll('.wallpaper-item');
    const wallpaperModal = document.getElementById('wallpaperModal');
    const modalWallpaper = document.getElementById('modalWallpaper');
    const closeModal = document.getElementById('closeModal');
    
    if (!wallpaperItems.length || !wallpaperModal || !modalWallpaper || !closeModal) return;
    
    // 打开预览模态框
    wallpaperItems.forEach(item => {
        const img = item.querySelector('img');
        if (!img) return;
        
        item.addEventListener('click', () => {
            modalWallpaper.src = img.src.replace('/400/300', '/1200/800'); // 替换为大图URL
            wallpaperModal.classList.remove('hidden');
            // 防止背景滚动
            document.body.style.overflow = 'hidden';
        });
    });
    
    // 关闭预览模态框
    closeModal.addEventListener('click', () => {
        wallpaperModal.classList.add('hidden');
        // 恢复背景滚动
        document.body.style.overflow = 'auto';
    });
    
    // 点击模态框外部关闭
    wallpaperModal.addEventListener('click', (e) => {
        if (e.target === wallpaperModal) {
            wallpaperModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    });
    
    // ESC键关闭模态框
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !wallpaperModal.classList.contains('hidden')) {
            wallpaperModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    });
}

/**
 * 初始化壁纸操作功能（下载、设为桌面等）
 */
function initWallpaperActions() {
    const wallpaperItems = document.querySelectorAll('.wallpaper-item');
    
    if (!wallpaperItems.length) return;
    
    wallpaperItems.forEach(item => {
        const actions = item.querySelectorAll('.wallpaper-action-btn');
        const img = item.querySelector('img');
        
        if (!actions.length || !img) return;
        
        actions.forEach(action => {
            action.addEventListener('click', (e) => {
                e.stopPropagation(); // 阻止冒泡，避免触发预览
                
                const title = action.title;
                const imgUrl = img.src;
                
                switch (title) {
                    case '查看大图':
                        // 触发预览
                        item.click();
                        break;
                    case '下载壁纸':
                        downloadWallpaper(imgUrl);
                        break;
                    case '设为桌面':
                        setAsDesktop(imgUrl);
                        break;
                    case '收藏壁纸':
                        toggleFavorite(item);
                        break;
                    default:
                        console.log('未知操作:', title);
                }
            });
        });
    });
}

/**
 * 下载壁纸
 * @param {string} url - 壁纸URL
 */
function downloadWallpaper(url) {
    // 创建下载链接
    const link = document.createElement('a');
    link.href = url;
    link.download = `wallpaper-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    console.log('下载壁纸:', url);
}

/**
 * 设为桌面（浏览器中无法直接实现，需要提示用户）
 * @param {string} url - 壁纸URL
 */
function setAsDesktop(url) {
    // 浏览器中无法直接设置桌面背景，需要提示用户手动下载并设置
    alert('请先下载壁纸，然后手动设置为桌面背景');
    // 自动触发下载
    downloadWallpaper(url);
}

/**
 * 切换壁纸收藏状态
 * @param {HTMLElement} item - 壁纸项元素
 */
function toggleFavorite(item) {
    const favoriteBtn = item.querySelector('.wallpaper-action-btn[title="收藏壁纸"] i');
    if (!favoriteBtn) return;
    
    if (favoriteBtn.classList.contains('far')) {
        // 添加收藏
        favoriteBtn.classList.remove('far');
        favoriteBtn.classList.add('fas');
        favoriteBtn.style.color = '#ef4444';
        console.log('添加收藏');
    } else {
        // 取消收藏
        favoriteBtn.classList.remove('fas');
        favoriteBtn.classList.add('far');
        favoriteBtn.style.color = '';
        console.log('取消收藏');
    }
}

/**
 * 初始化自动切换壁纸功能
 */
function initAutoChangeWallpaper() {
    const autoChangeToggle = document.getElementById('autoChangeToggle');
    
    if (!autoChangeToggle) return;
    
    let isAutoChanging = false;
    let autoChangeInterval = null;
    
    autoChangeToggle.addEventListener('click', () => {
        isAutoChanging = !isAutoChanging;
        const icon = autoChangeToggle.querySelector('i');
        const text = autoChangeToggle.querySelector('span');
        
        if (isAutoChanging) {
            // 开始自动切换
            icon.classList.remove('fa-play');
            icon.classList.add('fa-pause');
            text.textContent = '暂停切换';
            
            // 每隔5秒切换一次壁纸（实际项目中可以让用户设置间隔时间）
            autoChangeInterval = setInterval(() => {
                console.log('自动切换壁纸');
                // 实际项目中这里会实现壁纸切换逻辑
            }, 5000);
        } else {
            // 停止自动切换
            icon.classList.remove('fa-pause');
            icon.classList.add('fa-play');
            text.textContent = '自动切换';
            
            if (autoChangeInterval) {
                clearInterval(autoChangeInterval);
                autoChangeInterval = null;
            }
        }
    });
}

// 当DOM加载完成后初始化壁纸功能
document.addEventListener('DOMContentLoaded', initWallpaper);
