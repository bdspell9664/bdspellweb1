// 博客功能模块

/**
 * 初始化博客功能
 */
function initBlog() {
    // 初始化博客筛选功能
    initBlogFilter();
    
    // 初始化博客排序功能
    initBlogSort();
    
    // 初始化博客分页功能
    initBlogPagination();
    
    // 初始化博客搜索功能
    initBlogSearch();
    
    // 初始化博客详情页功能
    initBlogDetail();
    
    // 初始化评论功能
    initComments();
}

/**
 * 初始化博客筛选功能
 */
function initBlogFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const blogCards = document.querySelectorAll('.blog-card');
    
    if (!filterBtns.length || !blogCards.length) return;
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // 更新筛选按钮状态
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const category = btn.dataset.category;
            
            // 筛选博客卡片
            blogCards.forEach(card => {
                const cardCategory = card.dataset.category;
                if (category === 'all' || cardCategory === category) {
                    card.style.display = 'block';
                    // 添加淡入动画
                    card.style.opacity = '0';
                    setTimeout(() => {
                        card.style.opacity = '1';
                    }, 10);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

/**
 * 初始化博客排序功能
 */
function initBlogSort() {
    const sortSelect = document.getElementById('sort');
    const blogCardsContainer = document.querySelector('.blog-card')?.parentElement;
    
    if (!sortSelect || !blogCardsContainer) return;
    
    sortSelect.addEventListener('change', () => {
        const sortValue = sortSelect.value;
        const blogCards = Array.from(blogCardsContainer.querySelectorAll('.blog-card'));
        
        // 根据选择的排序方式对博客卡片进行排序
        let sortedCards;
        switch (sortValue) {
            case 'latest':
                // 最新发布（假设日期在卡片的data-date属性中）
                sortedCards = blogCards.sort((a, b) => {
                    const dateA = new Date(a.dataset.date || '0000-00-00');
                    const dateB = new Date(b.dataset.date || '0000-00-00');
                    return dateB - dateA;
                });
                break;
            case 'oldest':
                // 最早发布
                sortedCards = blogCards.sort((a, b) => {
                    const dateA = new Date(a.dataset.date || '0000-00-00');
                    const dateB = new Date(b.dataset.date || '0000-00-00');
                    return dateA - dateB;
                });
                break;
            case 'popular':
                // 最受欢迎（假设阅读量在卡片的data-views属性中）
                sortedCards = blogCards.sort((a, b) => {
                    const viewsA = parseInt(a.dataset.views || '0');
                    const viewsB = parseInt(b.dataset.views || '0');
                    return viewsB - viewsA;
                });
                break;
            default:
                sortedCards = blogCards;
        }
        
        // 重新渲染博客卡片
        sortedCards.forEach(card => {
            blogCardsContainer.appendChild(card);
        });
    });
}

/**
 * 初始化博客分页功能
 */
function initBlogPagination() {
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
            // 实际项目中这里会发送请求获取对应页的博客数据
            console.log('切换到页面:', btn.textContent || '上一页/下一页');
        });
    });
}

/**
 * 初始化博客搜索功能
 */
function initBlogSearch() {
    const searchToggle = document.getElementById('searchToggle');
    const searchContainer = document.getElementById('searchContainer');
    const closeSearch = document.getElementById('closeSearch');
    
    if (!searchToggle || !searchContainer || !closeSearch) return;
    
    // 打开搜索框
    searchToggle.addEventListener('click', () => {
        searchContainer.classList.remove('hidden');
        // 自动聚焦搜索输入框
        const searchInput = searchContainer.querySelector('input');
        if (searchInput) {
            setTimeout(() => {
                searchInput.focus();
            }, 100);
        }
    });
    
    // 关闭搜索框
    closeSearch.addEventListener('click', () => {
        searchContainer.classList.add('hidden');
    });
    
    // 点击搜索框外部关闭搜索框
    document.addEventListener('click', (e) => {
        if (!searchContainer.contains(e.target) && e.target !== searchToggle) {
            searchContainer.classList.add('hidden');
        }
    });
    
    // 搜索功能
    const searchInput = searchContainer.querySelector('input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            // 这里实现搜索逻辑
            console.log('搜索:', searchTerm);
        });
    }
}

/**
 * 初始化博客详情页功能
 */
function initBlogDetail() {
    // 检查是否为博客详情页
    if (!document.querySelector('.blog-detail')) return;
    
    // 实现博客详情页的功能，如分享、点赞等
    
    // 分享按钮功能
    const shareBtns = document.querySelectorAll('.share-btn');
    shareBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const platform = btn.title;
            const url = window.location.href;
            const title = document.title;
            
            console.log(`分享到${platform}:`, url, title);
            // 实际项目中这里会调用对应平台的分享API
        });
    });
}

/**
 * 初始化评论功能
 */
function initComments() {
    const commentForm = document.querySelector('.comment-form');
    
    if (!commentForm) return;
    
    commentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // 获取表单数据
        const name = commentForm.querySelector('#name')?.value;
        const email = commentForm.querySelector('#email')?.value;
        const comment = commentForm.querySelector('#comment')?.value;
        
        // 简单的表单验证
        if (!name || !email || !comment) {
            alert('请填写完整的评论信息');
            return;
        }
        
        // 模拟提交评论
        console.log('提交评论:', { name, email, comment });
        
        // 清空表单
        commentForm.reset();
        
        // 显示提交成功提示
        alert('评论提交成功，感谢您的参与！');
        
        // 实际项目中这里会发送请求到服务器保存评论
    });
}

/**
 * 从URL获取参数
 * @param {string} name - 参数名
 * @returns {string|null} - 参数值
 */
function getUrlParam(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

/**
 * 动态加载博客详情
 * @param {string} id - 博客ID
 */
function loadBlogDetail(id) {
    // 模拟从服务器获取博客详情
    console.log('加载博客详情:', id);
    
    // 实际项目中这里会发送请求到服务器获取博客详情数据
    // 然后动态渲染到页面上
}

// 当DOM加载完成后初始化博客功能
document.addEventListener('DOMContentLoaded', initBlog);
