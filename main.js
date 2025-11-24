// 全局变量
let currentPage = 1;
let currentCategory = 'all';
let currentTab = 'themes';

// 模拟数据
const themesData = [
    {
        id: 1,
        title: '星空漫步',
        category: 'nature',
        author: '设计师小王',
        rating: 4.8,
        downloads: 1250,
        image: './resources/hero-phone.png',
        description: '深邃的星空主题，带你探索宇宙的奥秘。包含精美的星空壁纸和配套的图标设计。',
        updateTime: '2024-01-15',
        version: '2.1.0',
        compatible: 'EMUI 12+',
        tags: ['星空', '宇宙', '深色']
    },
    {
        id: 2,
        title: '几何抽象',
        category: 'abstract',
        author: '艺术家小李',
        rating: 4.6,
        downloads: 890,
        image: './resources/theme-previews.png',
        description: '现代几何抽象艺术主题，简约而不简单。适合追求个性的用户。',
        updateTime: '2024-01-10',
        version: '1.5.0',
        compatible: 'EMUI 11+',
        tags: ['几何', '抽象', '现代']
    },
    {
        id: 3,
        title: '科技未来',
        category: 'tech',
        author: '极客小张',
        rating: 4.9,
        downloads: 2100,
        image: './resources/hero-phone.png',
        description: '充满科技感的未来主题，蓝色渐变搭配科幻元素，让你的手机焕然一新。',
        updateTime: '2024-01-20',
        version: '3.0.0',
        compatible: 'EMUI 12+',
        tags: ['科技', '未来', '蓝色']
    },
    {
        id: 4,
        title: '极简主义',
        category: 'minimal',
        author: '简约大师',
        rating: 4.7,
        downloads: 1560,
        image: './resources/theme-previews.png',
        description: '极简设计风格，去除一切不必要的元素，专注于核心功能。',
        updateTime: '2024-01-12',
        version: '1.8.0',
        compatible: 'EMUI 10+',
        tags: ['极简', '白色', '干净']
    },
    {
        id: 5,
        title: '动漫世界',
        category: 'game',
        author: '二次元爱好者',
        rating: 4.5,
        downloads: 980,
        image: './resources/hero-phone.png',
        description: '精美的动漫主题，包含多个热门动漫角色，动漫迷的最爱。',
        updateTime: '2024-01-18',
        version: '2.0.0',
        compatible: 'EMUI 11+',
        tags: ['动漫', '卡通', '彩色']
    },
    {
        id: 6,
        title: '自然风光',
        category: 'nature',
        author: '摄影师老王',
        rating: 4.8,
        downloads: 1890,
        image: './resources/theme-previews.png',
        description: '美丽的自然风光主题，包含山川、河流、森林等自然元素。',
        updateTime: '2024-01-14',
        version: '1.9.0',
        compatible: 'EMUI 12+',
        tags: ['自然', '风景', '绿色']
    }
];

const forumPostsData = [
    {
        id: 1,
        title: '如何制作自己的华为主题？',
        category: 'tutorial',
        author: '主题新手',
        replies: 23,
        views: 1560,
        time: '2小时前',
        lastReply: '30分钟前',
        content: '我想学习如何制作自己的华为主题，有没有详细的教程？需要用到什么工具？',
        likes: 45
    },
    {
        id: 2,
        title: '分享几款精美的抽象艺术主题',
        category: 'share',
        author: '艺术爱好者',
        replies: 15,
        views: 890,
        time: '5小时前',
        lastReply: '1小时前',
        content: '最近收集了一些很好看的抽象艺术主题，分享给大家，希望大家喜欢。',
        likes: 67
    },
    {
        id: 3,
        title: '主题安装失败怎么办？',
        category: 'help',
        author: '求助用户',
        replies: 8,
        views: 456,
        time: '1天前',
        lastReply: '6小时前',
        content: '下载的主题无法安装，总是提示安装失败，有遇到同样问题的吗？',
        likes: 12
    },
    {
        id: 4,
        title: '对主题社区的建议和意见',
        category: 'feedback',
        author: '热心用户',
        replies: 12,
        views: 678,
        time: '2天前',
        lastReply: '1天前',
        content: '使用社区一段时间了，有一些建议和意见希望能够采纳...',
        likes: 34
    },
    {
        id: 5,
        title: '华为Mate60主题推荐',
        category: 'share',
        author: 'Mate60用户',
        replies: 18,
        views: 1234,
        time: '3天前',
        lastReply: '1天前',
        content: '刚入手Mate60，求推荐适合的主题，最好是比较炫酷的那种。',
        likes: 56
    }
];

// DOM加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    setupEventListeners();
    startAnimations();
    disableCopy();
});

// 禁用复制功能
function disableCopy() {
    // 禁用右键菜单
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        return false;
    });
    
    // 禁用文本选择
    document.addEventListener('selectstart', function(e) {
        e.preventDefault();
        return false;
    });
    
    // 禁用复制快捷键
    document.addEventListener('keydown', function(e) {
        // Ctrl+C, Ctrl+A, Ctrl+U, F12
        if ((e.ctrlKey && (e.key === 'c' || e.key === 'a' || e.key === 'u')) || 
            e.key === 'F12') {
            e.preventDefault();
            return false;
        }
    });
    
    // 禁用拖拽
    document.addEventListener('dragstart', function(e) {
        e.preventDefault();
        return false;
    });
    
    // 添加CSS样式来禁用文本选择
    const style = document.createElement('style');
    style.textContent = `
        * {
            -webkit-user-select: none !important;
            -moz-user-select: none !important;
            -ms-user-select: none !important;
            user-select: none !important;
        }
        
        input, textarea {
            -webkit-user-select: text !important;
            -moz-user-select: text !important;
            -ms-user-select: text !important;
            user-select: text !important;
        }
    `;
    document.head.appendChild(style);
}

// 初始化页面
function initializePage() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    switch(currentPage) {
        case 'index.html':
        case '':
            initHomePage();
            break;
        case 'themes.html':
            initThemesPage();
            break;
        case 'forum.html':
            initForumPage();
            break;
        case 'profile.html':
            initProfilePage();
            break;
    }
}

// 初始化首页
function initHomePage() {
    // 初始化轮播
    if (document.getElementById('hero-carousel')) {
        new Splide('#hero-carousel', {
            type: 'loop',
            autoplay: true,
            interval: 3000,
            arrows: false,
            pagination: false,
        }).mount();
    }
    
    // 统计数字动画
    animateCounters();
    
    // 生成热门主题
    generateHotThemes();
    
    // 生成最新讨论
    generateLatestPosts();
    
    // 初始化粒子背景
    initParticles();
}

// 初始化主题页面
function initThemesPage() {
    generateThemesGrid();
    setupThemeFilters();
    setupThemeModal();
}

// 初始化论坛页面
function initForumPage() {
    generateForumPosts();
    setupForumFilters();
    setupPostModal();
}

// 初始化个人中心页面
function initProfilePage() {
    setupProfileTabs();
    generateUserThemes();
    generateUserPosts();
    generateUserFavorites();
    setupEditModal();
}

// 设置事件监听器
function setupEventListeners() {
    // 搜索功能
    const searchInputs = document.querySelectorAll('#search-input');
    searchInputs.forEach(input => {
        input.addEventListener('input', handleSearch);
    });
    
    // 导航链接
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') {
                e.preventDefault();
                showComingSoon();
            }
        });
    });
    
    // 按钮点击效果
    const buttons = document.querySelectorAll('.btn-primary');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (!this.getAttribute('onclick') && !this.getAttribute('href')) {
                e.preventDefault();
                showComingSoon();
            }
        });
    });
}

// 开始动画
function startAnimations() {
    // 页面元素入场动画
    anime({
        targets: '.theme-card, .post-card, .profile-card',
        translateY: [50, 0],
        opacity: [0, 1],
        delay: anime.stagger(100),
        duration: 800,
        easing: 'easeOutQuart'
    });
    
    // 统计卡片动画
    anime({
        targets: '.stats-card, .stat-card',
        scale: [0.8, 1],
        opacity: [0, 1],
        delay: anime.stagger(150),
        duration: 600,
        easing: 'easeOutBack'
    });
}

// 统计数字动画
function animateCounters() {
    const counters = [
        { element: 'users-count', target: 12580 },
        { element: 'themes-count', target: 2680 },
        { element: 'posts-count', target: 15890 },
        { element: 'downloads-count', target: 56800 }
    ];
    
    counters.forEach(counter => {
        const element = document.getElementById(counter.element);
        if (element) {
            anime({
                targets: { count: 0 },
                count: counter.target,
                duration: 2000,
                easing: 'easeOutQuart',
                update: function(anim) {
                    element.textContent = Math.floor(anim.animatables[0].target.count).toLocaleString();
                }
            });
        }
    });
}

// 生成热门主题
function generateHotThemes() {
    const themesGrid = document.getElementById('themes-grid');
    if (!themesGrid) return;
    
    const hotThemes = themesData.slice(0, 6);
    themesGrid.innerHTML = hotThemes.map(theme => `
        <div class="theme-card rounded-xl p-6 cursor-pointer" onclick="openThemeModal(${theme.id})">
            <div class="w-full h-48 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mb-4 flex items-center justify-center">
                <div class="text-center text-white">
                    <div class="text-4xl mb-2">${getThemeIcon(theme.category)}</div>
                    <p class="text-sm">${theme.title}</p>
                </div>
            </div>
            <h3 class="text-xl font-bold mb-2 gradient-text">${theme.title}</h3>
            <p class="text-gray-300 text-sm mb-3">${theme.description.substring(0, 60)}...</p>
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                    <span class="text-yellow-400">★</span>
                    <span class="text-sm">${theme.rating}</span>
                </div>
                <span class="text-sm text-gray-400">${theme.downloads} 次下载</span>
            </div>
            <div class="mt-3">
                <span class="inline-block bg-blue-600 text-white text-xs px-2 py-1 rounded">${getCategoryName(theme.category)}</span>
            </div>
        </div>
    `).join('');
}

// 生成最新讨论
function generateLatestPosts() {
    const forumPosts = document.getElementById('forum-posts');
    if (!forumPosts) return;
    
    const latestPosts = forumPostsData.slice(0, 4);
    forumPosts.innerHTML = latestPosts.map(post => `
        <div class="post-card rounded-xl p-6 cursor-pointer" onclick="openPostDetail(${post.id})">
            <div class="flex items-start gap-4">
                <div class="avatar">${post.author.charAt(0)}</div>
                <div class="flex-1">
                    <h3 class="text-lg font-semibold mb-2 text-blue-300">${post.title}</h3>
                    <p class="text-gray-300 text-sm mb-3">${post.content}</p>
                    <div class="flex items-center justify-between text-sm text-gray-400">
                        <span>${post.author} · ${post.time}</span>
                        <div class="flex items-center gap-4">
                            <span>👍 ${post.likes}</span>
                            <span>💬 ${post.replies}</span>
                            <span>👁 ${post.views}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// 生成主题网格
function generateThemesGrid() {
    const themesGrid = document.getElementById('themes-grid');
    if (!themesGrid) return;
    
    const filteredThemes = filterThemes();
    const startIndex = (currentPage - 1) * 12;
    const endIndex = startIndex + 12;
    const pageThemes = filteredThemes.slice(startIndex, endIndex);
    
    themesGrid.innerHTML = pageThemes.map(theme => `
        <div class="theme-card rounded-xl p-6 cursor-pointer" onclick="openThemeModal(${theme.id})">
            <div class="w-full h-48 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mb-4 flex items-center justify-center">
                <div class="text-center text-white">
                    <div class="text-4xl mb-2">${getThemeIcon(theme.category)}</div>
                    <p class="text-sm">${theme.title}</p>
                </div>
            </div>
            <h3 class="text-lg font-bold mb-2 gradient-text">${theme.title}</h3>
            <p class="text-gray-300 text-sm mb-3">${theme.description.substring(0, 80)}...</p>
            <div class="flex items-center justify-between mb-3">
                <div class="flex items-center gap-2">
                    <span class="text-yellow-400 text-sm">★</span>
                    <span class="text-sm">${theme.rating}</span>
                </div>
                <span class="text-sm text-gray-400">${theme.downloads} 次下载</span>
            </div>
            <div class="flex items-center justify-between">
                <span class="text-xs bg-blue-600 text-white px-2 py-1 rounded">${getCategoryName(theme.category)}</span>
                <span class="text-xs text-gray-400">${theme.author}</span>
            </div>
        </div>
    `).join('');
    
    // 生成分页
    generatePagination(filteredThemes.length);
}

// 生成论坛帖子
function generateForumPosts() {
    const postsList = document.getElementById('posts-list');
    if (!postsList) return;
    
    const filteredPosts = filterPosts();
    const startIndex = (currentPage - 1) * 10;
    const endIndex = startIndex + 10;
    const pagePosts = filteredPosts.slice(startIndex, endIndex);
    
    postsList.innerHTML = pagePosts.map(post => `
        <div class="post-card rounded-xl p-6 cursor-pointer" onclick="openPostDetail(${post.id})">
            <div class="flex items-start gap-4">
                <div class="avatar">${post.author.charAt(0)}</div>
                <div class="flex-1">
                    <div class="flex items-center gap-3 mb-2">
                        <h3 class="text-lg font-semibold text-blue-300 hover:text-blue-200">${post.title}</h3>
                        <span class="text-xs bg-purple-600 text-white px-2 py-1 rounded">${getCategoryName(post.category)}</span>
                    </div>
                    <p class="text-gray-300 text-sm mb-3">${post.content}</p>
                    <div class="flex items-center justify-between text-sm text-gray-400">
                        <div class="flex items-center gap-4">
                            <span>${post.author}</span>
                            <span>${post.time}</span>
                            <span>最后回复: ${post.lastReply}</span>
                        </div>
                        <div class="flex items-center gap-4">
                            <span class="like-btn" onclick="toggleLike(event, ${post.id})">👍 ${post.likes}</span>
                            <span>💬 ${post.replies}</span>
                            <span>👁 ${post.views}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    // 生成分页
    generatePagination(filteredPosts.length);
}

// 生成用户主题
function generateUserThemes() {
    const userThemes = document.getElementById('user-themes');
    if (!userThemes) return;
    
    const userThemesData = themesData.filter(theme => theme.author === '张三');
    if (userThemesData.length === 0) {
        userThemes.innerHTML = `
            <div class="col-span-full text-center py-12">
                <p class="text-gray-400 text-lg">你还没有上传任何主题</p>
                <button class="btn-primary px-6 py-3 rounded-lg text-white font-semibold mt-4">
                    上传新主题
                </button>
            </div>
        `;
        return;
    }
    
    userThemes.innerHTML = userThemesData.map(theme => `
        <div class="theme-item rounded-xl p-6">
            <div class="w-full h-40 bg-gradient-to-br from-green-500 to-blue-500 rounded-lg mb-4 flex items-center justify-center">
                <div class="text-center text-white">
                    <div class="text-3xl mb-2">${getThemeIcon(theme.category)}</div>
                    <p class="text-sm">${theme.title}</p>
                </div>
            </div>
            <h3 class="text-lg font-bold mb-2 gradient-text">${theme.title}</h3>
            <div class="flex items-center justify-between mb-3">
                <div class="flex items-center gap-2">
                    <span class="text-yellow-400 text-sm">★</span>
                    <span class="text-sm">${theme.rating}</span>
                </div>
                <span class="text-sm text-gray-400">${theme.downloads} 次下载</span>
            </div>
            <div class="flex gap-2">
                <button class="btn-primary px-4 py-2 rounded text-sm flex-1">编辑</button>
                <button class="border border-red-500 text-red-500 px-4 py-2 rounded text-sm hover:bg-red-500 hover:text-white transition-all">删除</button>
            </div>
        </div>
    `).join('');
}

// 生成用户帖子
function generateUserPosts() {
    const userPosts = document.getElementById('user-posts');
    if (!userPosts) return;
    
    const userPostsData = forumPostsData.filter(post => post.author === '张三');
    if (userPostsData.length === 0) {
        userPosts.innerHTML = `
            <div class="text-center py-12">
                <p class="text-gray-400 text-lg">你还没有发布任何帖子</p>
                <button class="btn-primary px-6 py-3 rounded-lg text-white font-semibold mt-4">
                    发布新帖
                </button>
            </div>
        `;
        return;
    }
    
    userPosts.innerHTML = userPostsData.map(post => `
        <div class="post-item rounded-xl p-6">
            <div class="flex items-start gap-4">
                <div class="flex-1">
                    <div class="flex items-center gap-3 mb-2">
                        <h3 class="text-lg font-semibold text-blue-300">${post.title}</h3>
                        <span class="text-xs bg-purple-600 text-white px-2 py-1 rounded">${getCategoryName(post.category)}</span>
                    </div>
                    <p class="text-gray-300 text-sm mb-3">${post.content}</p>
                    <div class="flex items-center justify-between text-sm text-gray-400">
                        <span>${post.time}</span>
                        <div class="flex items-center gap-4">
                            <span>👍 ${post.likes}</span>
                            <span>💬 ${post.replies}</span>
                            <span>👁 ${post.views}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// 生成用户收藏
function generateUserFavorites() {
    const userFavorites = document.getElementById('user-favorites');
    if (!userFavorites) return;
    
    const favoritesData = themesData.slice(0, 4);
    userFavorites.innerHTML = favoritesData.map(item => `
        <div class="theme-item rounded-xl p-6">
            <div class="w-full h-32 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg mb-4 flex items-center justify-center">
                <div class="text-center text-white">
                    <div class="text-2xl mb-1">${getThemeIcon(item.category)}</div>
                    <p class="text-xs">${item.title}</p>
                </div>
            </div>
            <h3 class="text-lg font-bold mb-2 gradient-text">${item.title}</h3>
            <div class="flex items-center justify-between mb-3">
                <span class="text-sm text-gray-400">${item.author}</span>
                <button class="text-red-500 hover:text-red-400 transition-colors">❤️</button>
            </div>
        </div>
    `).join('');
}

// 设置主题筛选器
function setupThemeFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentCategory = this.dataset.category;
            currentPage = 1;
            generateThemesGrid();
        });
    });
    
    // 搜索功能
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const filteredThemes = themesData.filter(theme => 
                theme.title.toLowerCase().includes(searchTerm) ||
                theme.description.toLowerCase().includes(searchTerm) ||
                theme.author.toLowerCase().includes(searchTerm)
            );
            displayFilteredThemes(filteredThemes);
        });
    }
}

// 设置论坛筛选器
function setupForumFilters() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentCategory = this.dataset.category;
            currentPage = 1;
            generateForumPosts();
        });
    });
}

// 设置主题模态框
function setupThemeModal() {
    const modal = document.getElementById('theme-modal');
    const closeBtn = modal.querySelector('.close');
    
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// 设置发帖模态框
function setupPostModal() {
    const modal = document.getElementById('post-modal');
    const newPostBtn = document.getElementById('new-post-btn');
    const closeBtn = modal.querySelector('.close');
    const closeBtn2 = modal.querySelector('.close-btn');
    const form = document.getElementById('post-form');
    
    newPostBtn.addEventListener('click', function() {
        modal.style.display = 'block';
    });
    
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    closeBtn2.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const title = document.getElementById('post-title').value;
        const category = document.getElementById('post-category').value;
        const content = document.getElementById('post-content').value;
        
        if (title && content) {
            alert('帖子发布成功！');
            modal.style.display = 'none';
            form.reset();
        } else {
            alert('请填写完整的帖子信息！');
        }
    });
}

// 设置个人中心标签页
function setupProfileTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabName = this.dataset.tab;
            
            // 更新按钮状态
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // 显示对应内容
            tabContents.forEach(content => {
                content.style.display = 'none';
            });
            
            const targetTab = document.getElementById(tabName + '-tab');
            if (targetTab) {
                targetTab.style.display = 'block';
                currentTab = tabName;
                
                // 根据标签页生成相应内容
                switch(tabName) {
                    case 'themes':
                        generateUserThemes();
                        break;
                    case 'posts':
                        generateUserPosts();
                        break;
                    case 'favorites':
                        generateUserFavorites();
                        break;
                }
            }
        });
    });
}

// 设置编辑模态框
function setupEditModal() {
    const modal = document.getElementById('edit-modal');
    const editBtn = document.getElementById('edit-profile-btn');
    const closeBtn = modal.querySelector('.close');
    const closeBtn2 = modal.querySelector('.close-btn');
    
    if (editBtn) {
        editBtn.addEventListener('click', function() {
            modal.style.display = 'block';
        });
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }
    
    if (closeBtn2) {
        closeBtn2.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }
}

// 初始化粒子背景
function initParticles() {
    const particleContainer = document.getElementById('particles');
    if (!particleContainer) return;
    
    // 使用p5.js创建粒子效果
    new p5(function(p) {
        let particles = [];
        
        p.setup = function() {
            const canvas = p.createCanvas(p.windowWidth, p.windowHeight);
            canvas.parent('particles');
            
            // 创建粒子
            for (let i = 0; i < 50; i++) {
                particles.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    vx: p.random(-1, 1),
                    vy: p.random(-1, 1),
                    size: p.random(2, 4)
                });
            }
        };
        
        p.draw = function() {
            p.clear();
            
            // 绘制粒子
            particles.forEach(particle => {
                p.fill(100, 150, 255, 100);
                p.noStroke();
                p.circle(particle.x, particle.y, particle.size);
                
                // 更新位置
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // 边界检测
                if (particle.x < 0 || particle.x > p.width) particle.vx *= -1;
                if (particle.y < 0 || particle.y > p.height) particle.vy *= -1;
            });
        };
        
        p.windowResized = function() {
            p.resizeCanvas(p.windowWidth, p.windowHeight);
        };
    });
}

// 工具函数
function filterThemes() {
    if (currentCategory === 'all') {
        return themesData;
    }
    return themesData.filter(theme => theme.category === currentCategory);
}

function filterPosts() {
    if (currentCategory === 'all') {
        return forumPostsData;
    }
    return forumPostsData.filter(post => post.category === currentCategory);
}

function displayFilteredThemes(themes) {
    const themesGrid = document.getElementById('themes-grid');
    if (!themesGrid) return;
    
    themesGrid.innerHTML = themes.map(theme => `
        <div class="theme-card rounded-xl p-6 cursor-pointer" onclick="openThemeModal(${theme.id})">
            <img src="${theme.image}" alt="${theme.title}" class="w-full h-48 object-cover rounded-lg mb-4">
            <h3 class="text-lg font-bold mb-2 gradient-text">${theme.title}</h3>
            <p class="text-gray-300 text-sm mb-3">${theme.description.substring(0, 80)}...</p>
            <div class="flex items-center justify-between mb-3">
                <div class="flex items-center gap-2">
                    <span class="text-yellow-400 text-sm">★</span>
                    <span class="text-sm">${theme.rating}</span>
                </div>
                <span class="text-sm text-gray-400">${theme.downloads} 次下载</span>
            </div>
            <div class="flex items-center justify-between">
                <span class="text-xs bg-blue-600 text-white px-2 py-1 rounded">${getCategoryName(theme.category)}</span>
                <span class="text-xs text-gray-400">${theme.author}</span>
            </div>
        </div>
    `).join('');
}

function generatePagination(totalItems) {
    const pagination = document.getElementById('pagination');
    if (!pagination) return;
    
    const itemsPerPage = window.location.pathname.includes('themes.html') ? 12 : 10;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    
    let paginationHTML = '';
    
    // 上一页
    if (currentPage > 1) {
        paginationHTML += `<button onclick="changePage(${currentPage - 1})">上一页</button>`;
    }
    
    // 页码
    for (let i = 1; i <= totalPages; i++) {
        if (i === currentPage) {
            paginationHTML += `<button class="active" onclick="changePage(${i})">${i}</button>`;
        } else if (Math.abs(i - currentPage) <= 2 || i === 1 || i === totalPages) {
            paginationHTML += `<button onclick="changePage(${i})">${i}</button>`;
        } else if (Math.abs(i - currentPage) === 3) {
            paginationHTML += `<span class="text-gray-400">...</span>`;
        }
    }
    
    // 下一页
    if (currentPage < totalPages) {
        paginationHTML += `<button onclick="changePage(${currentPage + 1})">下一页</button>`;
    }
    
    pagination.innerHTML = paginationHTML;
}

function changePage(page) {
    currentPage = page;
    const currentLocation = window.location.pathname.split('/').pop() || 'index.html';
    
    if (currentLocation === 'themes.html') {
        generateThemesGrid();
    } else if (currentLocation === 'forum.html') {
        generateForumPosts();
    }
    
    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openThemeModal(themeId) {
    const theme = themesData.find(t => t.id === themeId);
    if (!theme) return;
    
    const modal = document.getElementById('theme-modal');
    const title = document.getElementById('modal-title');
    const image = document.getElementById('modal-image');
    const rating = document.getElementById('modal-rating');
    const downloads = document.getElementById('modal-downloads');
    const description = document.getElementById('modal-description');
    const author = document.getElementById('modal-author');
    const category = document.getElementById('modal-category');
    const updateTime = document.getElementById('modal-update');
    const version = document.getElementById('modal-version');
    const compatible = document.getElementById('modal-compatible');
    
    title.textContent = theme.title;
    image.src = theme.image;
    downloads.textContent = `${theme.downloads} 次下载`;
    description.textContent = theme.description;
    author.textContent = theme.author;
    category.textContent = getCategoryName(theme.category);
    updateTime.textContent = theme.updateTime;
    version.textContent = theme.version;
    compatible.textContent = theme.compatible;
    
    // 生成星级评分
    rating.innerHTML = '';
    for (let i = 1; i <= 5; i++) {
        const star = document.createElement('span');
        star.className = i <= theme.rating ? 'text-yellow-400' : 'text-gray-400';
        star.textContent = '★';
        rating.appendChild(star);
    }
    
    modal.style.display = 'block';
}

function openPostDetail(postId) {
    const post = forumPostsData.find(p => p.id === postId);
    if (!post) return;
    
    // 创建帖子详情页面内容
    const postContent = `
        <div class="post-detail">
            <div class="flex items-center gap-4 mb-6">
                <div class="avatar">${post.author.charAt(0)}</div>
                <div>
                    <h2 class="text-2xl font-bold text-blue-300">${post.title}</h2>
                    <p class="text-gray-400">${post.author} · ${post.time}</p>
                </div>
            </div>
            
            <div class="bg-gray-800 rounded-lg p-6 mb-6">
                <p class="text-white leading-relaxed">${post.content}</p>
            </div>
            
            <div class="flex items-center gap-6 mb-8">
                <button class="like-btn flex items-center gap-2" onclick="toggleLike(event, ${post.id})">
                    👍 <span>${post.likes}</span>
                </button>
                <span class="flex items-center gap-2">💬 ${post.replies} 回复</span>
                <span class="flex items-center gap-2">👁 ${post.views} 浏览</span>
            </div>
            
            <div class="border-t border-gray-600 pt-6">
                <h3 class="text-lg font-semibold mb-4">回复 (${post.replies})</h3>
                <div class="space-y-4">
                    <div class="reply-box">
                        <div class="flex items-center gap-3 mb-2">
                            <div class="avatar text-sm">李</div>
                            <span class="font-medium">李四</span>
                            <span class="text-gray-400 text-sm">1小时前</span>
                        </div>
                        <p class="text-gray-300">很好的问题！我可以帮你解答。</p>
                    </div>
                    <div class="reply-box">
                        <div class="flex items-center gap-3 mb-2">
                            <div class="avatar text-sm">王</div>
                            <span class="font-medium">王五</span>
                            <span class="text-gray-400 text-sm">30分钟前</span>
                        </div>
                        <p class="text-gray-300">我也遇到同样的问题，求解决方案。</p>
                    </div>
                </div>
                
                <div class="mt-6">
                    <textarea class="w-full bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-400 focus:outline-none" 
                              rows="4" placeholder="写下你的回复..."></textarea>
                    <button class="btn-primary px-6 py-2 rounded-lg text-white font-medium mt-3" 
                            onclick="addReply(${post.id})">发布回复</button>
                </div>
            </div>
        </div>
    `;
    
    // 显示在模态框中
    const modal = document.getElementById('post-detail-modal');
    const content = document.getElementById('post-detail-content');
    content.innerHTML = postContent;
    modal.style.display = 'block';
}

function toggleLike(event, postId) {
    event.stopPropagation();
    const btn = event.target;
    btn.classList.toggle('liked');
    
    const currentLikes = parseInt(btn.textContent.match(/\d+/)[0]);
    const newLikes = btn.classList.contains('liked') ? currentLikes + 1 : currentLikes - 1;
    btn.textContent = `👍 ${newLikes}`;
}

function handleSearch(event) {
    const searchTerm = event.target.value.toLowerCase();
    const currentLocation = window.location.pathname.split('/').pop() || 'index.html';
    
    if (currentLocation === 'themes.html') {
        const filteredThemes = themesData.filter(theme => 
            theme.title.toLowerCase().includes(searchTerm) ||
            theme.description.toLowerCase().includes(searchTerm) ||
            theme.author.toLowerCase().includes(searchTerm)
        );
        displayFilteredThemes(filteredThemes);
    } else if (currentLocation === 'forum.html') {
        const filteredPosts = forumPostsData.filter(post => 
            post.title.toLowerCase().includes(searchTerm) ||
            post.content.toLowerCase().includes(searchTerm) ||
            post.author.toLowerCase().includes(searchTerm)
        );
        displayFilteredPosts(filteredPosts);
    }
}

function displayFilteredPosts(posts) {
    const postsList = document.getElementById('posts-list');
    if (!postsList) return;
    
    postsList.innerHTML = posts.map(post => `
        <div class="post-card rounded-xl p-6 cursor-pointer" onclick="openPostDetail(${post.id})">
            <div class="flex items-start gap-4">
                <div class="avatar">${post.author.charAt(0)}</div>
                <div class="flex-1">
                    <div class="flex items-center gap-3 mb-2">
                        <h3 class="text-lg font-semibold text-blue-300">${post.title}</h3>
                        <span class="text-xs bg-purple-600 text-white px-2 py-1 rounded">${getCategoryName(post.category)}</span>
                    </div>
                    <p class="text-gray-300 text-sm mb-3">${post.content}</p>
                    <div class="flex items-center justify-between text-sm text-gray-400">
                        <div class="flex items-center gap-4">
                            <span>${post.author}</span>
                            <span>${post.time}</span>
                            <span>最后回复: ${post.lastReply}</span>
                        </div>
                        <div class="flex items-center gap-4">
                            <span class="like-btn" onclick="toggleLike(event, ${post.id})">👍 ${post.likes}</span>
                            <span>💬 ${post.replies}</span>
                            <span>👁 ${post.views}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function getCategoryName(category) {
    const categoryNames = {
        'nature': '自然风景',
        'abstract': '抽象艺术',
        'tech': '科技未来',
        'minimal': '简约设计',
        'game': '游戏动漫',
        'share': '主题分享',
        'tutorial': '使用教程',
        'help': '问题求助',
        'feedback': '建议反馈'
    };
    return categoryNames[category] || category;
}

function getThemeIcon(category) {
    const icons = {
        'nature': '🌿',
        'abstract': '🎨',
        'tech': '🚀',
        'minimal': '⚪',
        'game': '🎮'
    };
    return icons[category] || '📱';
}

// 保存个人资料
function saveProfile() {
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const bio = document.getElementById('bio').value;
    const password = document.getElementById('password').value;
    
    // 表单验证
    if (!username.trim()) {
        alert('用户名不能为空');
        return;
    }
    
    if (!email.trim() || !email.includes('@')) {
        alert('请输入有效的邮箱地址');
        return;
    }
    
    // 保存到本地存储
    const userProfile = {
        username: username,
        email: email,
        bio: bio,
        lastUpdated: new Date().toISOString()
    };
    
    localStorage.setItem('userProfile', JSON.stringify(userProfile));
    
    if (password) {
        // 这里应该发送到服务器，现在只是模拟
        alert('密码修改功能需要服务器支持，这里只是演示');
    }
    
    alert('个人资料保存成功！');
}

// 保存编辑后的个人资料
function saveEditProfile() {
    const username = document.getElementById('edit-username').value;
    const signature = document.getElementById('edit-signature').value;
    const bio = document.getElementById('edit-bio').value;
    
    if (!username.trim()) {
        alert('用户名不能为空');
        return;
    }
    
    // 更新页面显示
    document.querySelector('.avatar').textContent = username.charAt(0);
    document.querySelector('h2').textContent = username;
    
    // 保存到本地存储
    const userProfile = JSON.parse(localStorage.getItem('userProfile') || '{}');
    userProfile.username = username;
    userProfile.signature = signature;
    userProfile.bio = bio;
    userProfile.lastUpdated = new Date().toISOString();
    
    localStorage.setItem('userProfile', JSON.stringify(userProfile));
    
    // 关闭模态框
    document.getElementById('edit-modal').style.display = 'none';
    
    alert('个人资料更新成功！');
}

// 删除账户
function deleteAccount() {
    if (confirm('确定要删除账户吗？此操作不可恢复！')) {
        // 清除本地存储
        localStorage.removeItem('userProfile');
        localStorage.removeItem('userPosts');
        localStorage.removeItem('userThemes');
        
        alert('账户已删除，即将返回首页');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }
}

// 发布帖子
function publishPost() {
    const title = document.getElementById('post-title').value.trim();
    const category = document.getElementById('post-category').value;
    const content = document.getElementById('post-content').value.trim();
    
    // 表单验证
    if (!title) {
        alert('请输入帖子标题');
        return;
    }
    
    if (!content) {
        alert('请输入帖子内容');
        return;
    }
    
    if (title.length < 5) {
        alert('标题至少需要5个字符');
        return;
    }
    
    if (content.length < 10) {
        alert('内容至少需要10个字符');
        return;
    }
    
    // 创建新帖子对象
    const newPost = {
        id: forumPostsData.length + 1,
        title: title,
        category: category,
        author: '张三', // 当前用户
        content: content,
        replies: 0,
        views: 0,
        likes: 0,
        time: '刚刚',
        lastReply: '暂无回复'
    };
    
    // 添加到帖子数据
    forumPostsData.unshift(newPost);
    
    // 保存到本地存储
    const userPosts = JSON.parse(localStorage.getItem('userPosts') || '[]');
    userPosts.unshift(newPost);
    localStorage.setItem('userPosts', JSON.stringify(userPosts));
    
    // 刷新帖子列表
    generateForumPosts();
    
    // 关闭模态框
    document.getElementById('post-modal').style.display = 'none';
    
    // 清空表单
    document.getElementById('post-title').value = '';
    document.getElementById('post-content').value = '';
    
    alert('帖子发布成功！');
}

// 加载用户数据
function loadUserData() {
    const userProfile = JSON.parse(localStorage.getItem('userProfile') || '{}');
    
    if (userProfile.username) {
        // 更新页面显示
        document.getElementById('username').value = userProfile.username || '张三';
        document.getElementById('email').value = userProfile.email || 'zhangsan@example.com';
        document.getElementById('bio').value = userProfile.bio || '热爱华为主题设计，喜欢分享创意作品';
        
        // 更新编辑模态框
        document.getElementById('edit-username').value = userProfile.username || '张三';
        document.getElementById('edit-signature').value = userProfile.signature || '热爱设计，分享创意';
        document.getElementById('edit-bio').value = userProfile.bio || '热爱华为主题设计，喜欢分享创意作品';
        
        // 更新页面标题
        document.querySelector('.avatar').textContent = userProfile.username.charAt(0);
        document.querySelector('h2').textContent = userProfile.username;
    }
    
    // 加载用户帖子
    const userPosts = JSON.parse(localStorage.getItem('userPosts') || '[]');
    if (userPosts.length > 0) {
        // 将用户帖子合并到论坛数据中
        userPosts.forEach(post => {
            if (!forumPostsData.find(p => p.id === post.id)) {
                forumPostsData.unshift(post);
            }
        });
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    setupEventListeners();
    startAnimations();
    disableCopy();
    loadUserData(); // 加载用户数据
});

function addReply(postId) {
    const textarea = document.querySelector(`#post-detail-modal textarea`);
    const replyText = textarea.value.trim();
    
    if (!replyText) {
        alert('请输入回复内容');
        return;
    }
    
    // 添加新回复到页面
    const repliesContainer = document.querySelector('#post-detail-modal .space-y-4');
    const newReply = document.createElement('div');
    newReply.className = 'reply-box';
    newReply.innerHTML = `
        <div class="flex items-center gap-3 mb-2">
            <div class="avatar text-sm">张</div>
            <span class="font-medium">张三</span>
            <span class="text-gray-400 text-sm">刚刚</span>
        </div>
        <p class="text-gray-300">${replyText}</p>
    `;
    
    repliesContainer.appendChild(newReply);
    textarea.value = '';
    
    // 更新回复数量
    const replyCount = document.querySelector('#post-detail-modal h3');
    const currentCount = parseInt(replyCount.textContent.match(/\d+/)[0]);
    replyCount.textContent = `回复 (${currentCount + 1})`;
    
    alert('回复发布成功！');
}