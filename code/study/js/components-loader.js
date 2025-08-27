/**
 * 组件加载器 - 用于动态加载公共组件（导航栏、页脚）
 * 版本: 2.3 - 修复所有潜在的 null 引用错误
 */
(function() {
    // 等待DOM完全加载
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize);
    } else {
        // 如果DOM已经加载完成，直接初始化
        initialize();
    }
    
    // 主初始化函数
    function initialize() {
        console.log('组件加载器初始化...');
        
        // 确保资源路径配置已加载
        if (!window.RESOURCE_PATHS) {
            console.warn('资源路径配置未加载，使用默认配置');
            window.RESOURCE_PATHS = {
                images: { logo: "images/logo.png.png" },
                pages: {
                    home: "index.html",
                    taxonomy: "taxonomy.html",
                    identification: "identification.html",
                    help: "help.html",
                    login: "login.html"
                }
            };
        }
        
        // 获取资源路径
        const logoPath = window.RESOURCE_PATHS.images.logo || "images/logo.png.png";
        const homePath = window.RESOURCE_PATHS.pages.home || "index.html";
        const taxonomyPath = window.RESOURCE_PATHS.pages.taxonomy || "taxonomy.html";
        const identificationPath = window.RESOURCE_PATHS.pages.identification || "identification.html";
        const helpPath = window.RESOURCE_PATHS.pages.help || "help.html";
        const loginPath = window.RESOURCE_PATHS.pages.login || "login.html";
        
        // 内联组件内容 - 解决本地文件CORS问题
        const components = {
            // 导航栏组件
            header: `<!-- 页面头部：包含logo、导航和用户设置 -->
<header id="common-header" class="login-page-header">
    <!-- Logo区域 -->
    <div class="logo-container">
        <img src="${logoPath}" alt="SINC Logo" class="logo">
    </div>
    
    <!-- 主导航菜单 -->
    <nav class="main-nav">
        <ul>
            <li><a href="T0 index.html" class="nav-item" id="nav-back-to-institute" target="_blank"><i class="fas fa-university"></i> 返回研究所网站首页</a></li>
            <li><a href="${homePath}" class="nav-item" id="nav-home"><i class="fas fa-home"></i> 首页</a></li>
            <li><a href="${taxonomyPath}" class="nav-item" id="nav-taxonomy"><i class="fas fa-list-ul"></i> 分类/索引</a></li>
            <li><a href="${identificationPath}" class="nav-item" id="nav-identification"><i class="fas fa-microscope"></i> 智能鉴定</a></li>
            <li><a href="${helpPath}" class="nav-item" id="nav-help"><i class="fas fa-question-circle"></i> 帮助</a></li>
        </ul>
    </nav>
    
    <!-- 用户设置区域：语言选择、登录和用户头像 -->
    <div class="user-settings">
        <select id="language-selector">
            <option value="cn">简体中文</option>
            <option value="en">English</option>
        </select>
        <a href="${loginPath}" class="login-btn" id="login-btn">登录</a>
        <div class="user-avatar">
            <!-- 使用SVG作为默认头像 -->
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='20' fill='%236fcf7c'/%3E%3Ccircle cx='20' cy='15' r='6' fill='white'/%3E%3Cpath d='M8 35 C 8 25 32 25 32 35' fill='white'/%3E%3C/svg%3E" alt="用户头像">
            <!-- 添加用户菜单 -->
            <div class="user-menu">
                <ul>
                    <li><i class="fas fa-user"></i> 个人资料</li>
                    <li><i class="fas fa-sign-out-alt"></i> 退出登录</li>
                </ul>
            </div>
        </div>
    </div>
</header>`,
            
            // 页脚组件
            footer: `<!-- 页脚信息 -->
<footer id="common-footer">
    <div class="footer-content">
        <p id="footer-line1">© 2025 沈阳农业大学植物保护学院</p> 
        <p id="footer-line2">© 2025 沈阳国际线虫标本保藏中心 (SINC)</p>
    </div>
</footer>`
        };
        
        // 加载组件并初始化功能
        safeLoadComponents();
        
        /**
         * 安全地加载所有组件
         */
        function safeLoadComponents() {
            try {
                // 加载导航栏
                safeLoadHeader();
                // 加载页脚
                safeLoadFooter();
                
                // 在DOM更新后初始化功能（使用较长的延迟确保组件已完全加载）
                setTimeout(() => {
                    safeInitializeFeatures();
                }, 300);
            } catch (error) {
                console.error('加载组件时出错:', error);
            }
        }
        
        /**
         * 安全地加载导航栏组件
         */
        function safeLoadHeader() {
            try {
                const headerPlaceholder = document.getElementById('header-placeholder');
                if (headerPlaceholder) {
                    headerPlaceholder.innerHTML = components.header;
                    console.log('成功加载导航栏组件');
                } else {
                    console.warn('找不到导航栏占位符元素');
                }
            } catch (error) {
                console.error('加载导航栏失败:', error);
            }
        }
        
        /**
         * 安全地加载页脚组件
         */
        function safeLoadFooter() {
            try {
                const footerPlaceholder = document.getElementById('footer-placeholder');
                if (footerPlaceholder) {
                    footerPlaceholder.innerHTML = components.footer;
                    console.log('成功加载页脚组件');
                } else {
                    console.warn('找不到页脚占位符元素');
                }
            } catch (error) {
                console.error('加载页脚失败:', error);
            }
        }
        
        /**
         * 安全地初始化所有功能
         */
        function safeInitializeFeatures() {
            console.log('初始化功能...');
            
            // 获取当前语言设置
            let currentLanguage;
            try {
                currentLanguage = localStorage.getItem('preferredLanguage') || 'cn';
            } catch (e) {
                console.warn('读取语言设置失败，使用默认中文:', e);
                currentLanguage = 'cn';
            }
            
            // 初始化导航栏文本
            try {
                if (typeof window.updateNavLanguage === 'function') {
                    window.updateNavLanguage(currentLanguage);
                    console.log('初始导航栏文本已设置为:', currentLanguage);
                }
            } catch (e) {
                console.error('初始化导航栏文本失败:', e);
            }
            
            // 检查用户登录状态并更新UI
            try {
                const loginBtn = document.getElementById('login-btn');
                const userAvatar = document.querySelector('.user-avatar');
                
                // 获取当前页面URL（使用更完整的信息）
                const currentUrl = window.location.href.toLowerCase();
                
                // 判断是否为登录或注册页面（多种检测方式）
                const isLoginPage = currentUrl.includes('login.html');
                const isRegisterPage = currentUrl.includes('register.html');
                
                // 添加特定页面的类标记
                const header = document.getElementById('common-header');
                if (header) {
                    if (isLoginPage) {
                        header.classList.add('login-page');
                    } else if (isRegisterPage) {
                        header.classList.add('register-page');
                    }
                }
                
                if (loginBtn && userAvatar) {
                    // 如果是登录页或注册页，隐藏登录按钮和用户头像
                    if (isLoginPage || isRegisterPage) {
                        // 使用多种方式确保元素被隐藏
                        loginBtn.style.display = 'none';
                        loginBtn.style.visibility = 'hidden';
                        loginBtn.setAttribute('hidden', 'hidden');
                        
                        userAvatar.style.display = 'none';
                        userAvatar.style.visibility = 'hidden';
                        userAvatar.setAttribute('hidden', 'hidden');
                        
                        console.log('在登录/注册页面，强制隐藏登录按钮和用户头像');
                    } else {
                        // 判断用户是否已登录
                        const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
                        
                        if (isLoggedIn) {
                            // 用户已登录，显示头像，隐藏登录按钮
                            loginBtn.style.display = 'none';
                            userAvatar.style.display = 'block';
                            userAvatar.removeAttribute('hidden');
                            userAvatar.style.visibility = 'visible';
                            console.log('用户已登录，显示头像');
                        } else {
                            // 用户未登录，隐藏头像，显示登录按钮
                            loginBtn.style.display = 'inline-block';
                            loginBtn.removeAttribute('hidden');
                            loginBtn.style.visibility = 'visible';
                            userAvatar.style.display = 'none';
                            console.log('用户未登录，显示登录按钮');
                        }
                    }
                }
            } catch (error) {
                console.error('更新用户登录状态UI失败:', error);
            }
            
            // 逐个初始化功能，确保错误不会中断整个初始化过程
            safeSetActiveNavItem();
            safeInitLanguageSelector();
            safeInitUserAvatarMenu();
            safeUpdateFooterText();
            
            console.log('所有功能初始化完成');
            
            // 添加500ms后的复查，确保DOM完全加载后修复可能的菜单问题
            setTimeout(function() {
                try {
                    // 重新检查用户菜单功能
                    safeInitUserAvatarMenu();
                    console.log("复查并重新初始化了用户菜单功能");
                } catch (e) {
                    console.error("复查用户菜单功能时出错:", e);
                }
            }, 500);
        }
        
        /**
         * 安全地设置当前页面导航高亮
         */
        function safeSetActiveNavItem() {
            try {
                // 获取当前页面文件名
                const pathname = window.location.pathname || '';
                const parts = pathname.split('/');
                const currentPage = parts.length > 0 ? parts[parts.length - 1] : '';
                
                console.log('当前页面:', currentPage);
                
                // 移除所有导航项的active类
                try {
                    const navItems = document.querySelectorAll('.nav-item');
                    if (navItems && navItems.length > 0) {
                        for (let i = 0; i < navItems.length; i++) {
                            const item = navItems[i];
                            if (item && item.classList) {
                                item.classList.remove('active');
                            }
                        }
                    }
                } catch (e) {
                    console.warn('清除导航高亮状态时出错:', e);
                }
                
                // 根据当前页面设置对应导航项的active类
                let navElement = null;
                
                if (currentPage === '' || currentPage === 'index.html') {
                    navElement = document.getElementById('nav-home');
                    console.log('应高亮首页导航');
                } else if (currentPage === 'taxonomy.html') {
                    navElement = document.getElementById('nav-taxonomy');
                    console.log('应高亮分类导航');
                } else if (currentPage === 'identification.html') {
                    navElement = document.getElementById('nav-identification');
                    console.log('应高亮鉴定导航');
                } else if (currentPage === 'help.html') {
                    navElement = document.getElementById('nav-help');
                    console.log('应高亮帮助导航');
                } else if (currentPage === 'login.html') {
                    navElement = document.getElementById('login-btn');
                    console.log('应高亮登录按钮');
                }
                
                if (navElement && navElement.classList) {
                    navElement.classList.add('active');
                    console.log('导航高亮设置完成:', currentPage, '元素ID:', navElement.id);
                } else {
                    console.warn('找不到当前页面对应的导航元素，或元素没有classList属性');
                    console.log('当前页面:', currentPage);
                    
                    // 尝试直接匹配页面和导航项的关系
                    const pageToNavMap = {
                        '': 'nav-home',
                        'index.html': 'nav-home',
                        'taxonomy.html': 'nav-taxonomy',
                        'identification.html': 'nav-identification',
                        'help.html': 'nav-help',
                        'login.html': 'login-btn'
                    };
                    
                    const navId = pageToNavMap[currentPage];
                    if (navId) {
                        const element = document.getElementById(navId);
                        if (element && element.classList) {
                            element.classList.add('active');
                            console.log('通过映射成功设置导航高亮:', navId);
                        } else {
                            console.warn(`找不到ID为${navId}的导航元素`);
                        }
                    }
                }
            } catch (error) {
                console.error('设置导航高亮时出错:', error);
            }
        }
        
        /**
         * 安全地初始化语言选择器
         */
        function safeInitLanguageSelector() {
            try {
                const languageSelector = document.getElementById('language-selector');
                if (!languageSelector) {
                    console.warn('找不到语言选择器元素');
                    return;
                }
                
                // 页面加载时检查本地存储中的语言偏好
                let savedLanguage;
                try {
                    savedLanguage = localStorage.getItem('preferredLanguage');
                } catch (e) {
                    console.warn('读取本地存储语言设置失败:', e);
                }
                
                if (!savedLanguage) {
                    savedLanguage = 'cn'; // 默认语言
                }
                
                // 设置选择器的值为保存的语言
                try {
                    languageSelector.value = savedLanguage;
                } catch (e) {
                    console.warn('设置语言选择器值失败:', e);
                }
                
                // 安全地添加事件监听器
                if (languageSelector && typeof languageSelector.addEventListener === 'function') {
                    try {
                        languageSelector.addEventListener('change', function(e) {
                            try {
                                if (!e || !e.target) return;
                                
                                const selectedLanguage = e.target.value;
                                
                                // 保存所选语言到本地存储
                                try {
                                    localStorage.setItem('preferredLanguage', selectedLanguage);
                                } catch (e) {
                                    console.warn('保存语言设置到本地存储失败:', e);
                                }
                                
                                // 添加切换动画效果
                                try {
                                    const selectedOption = e.target.options[e.target.selectedIndex];
                                    if (selectedOption) {
                                        selectedOption.style.animation = 'none';
                                        setTimeout(() => {
                                            selectedOption.style.animation = 'selectFade 0.2s ease-out';
                                        }, 0);
                                    }
                                } catch (e) {
                                    console.warn('设置语言选择动画失败:', e);
                                }
                                
                                // 更新导航栏文本
                                try {
                                    if (typeof window.updateNavLanguage === 'function') {
                                        window.updateNavLanguage(selectedLanguage);
                                        console.log('已调用通用导航栏翻译函数');
                                    }
                                } catch (e) {
                                    console.warn('调用导航栏翻译函数失败:', e);
                                }
                                
                                // 更新页面文本
                                try {
                                    if (window.updatePageLanguage && typeof window.updatePageLanguage === 'function') {
                                        window.updatePageLanguage(selectedLanguage);
                                    }
                                } catch (e) {
                                    console.warn('调用页面语言更新函数失败:', e);
                                }
                            } catch (error) {
                                console.error('语言选择器change事件处理错误:', error);
                            }
                        });
                        console.log('语言选择器事件绑定成功');
                    } catch (e) {
                        console.error('添加语言选择器事件监听器失败:', e);
                    }
                } else {
                    console.warn('语言选择器元素不完整或缺少addEventListener方法');
                }
            } catch (error) {
                console.error('初始化语言选择器时出错:', error);
            }
        }
        
        /**
         * 安全地初始化用户头像菜单
         */
        function safeInitUserAvatarMenu() {
            try {
                const userAvatar = document.querySelector('.user-avatar');
                if (!userAvatar) {
                    console.warn('找不到用户头像元素');
                    return;
                }
                
                const userMenu = document.querySelector('.user-menu');
                if (!userMenu) {
                    console.warn('找不到用户菜单元素');
                    return;
                }
                
                // 检查用户是否已登录
                const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
                if (!isLoggedIn) {
                    // 用户未登录，确保头像隐藏
                    userAvatar.style.display = 'none';
                    userAvatar.style.visibility = 'hidden';
                    userAvatar.setAttribute('hidden', 'hidden');
                    console.log('用户未登录，确保头像隐藏');
                    return;
                }
                
                // 从localStorage加载用户头像
                try {
                    const userAvatarImg = userAvatar.querySelector('img');
                    if (userAvatarImg) {
                        // 获取保存的头像URL
                        const savedAvatar = localStorage.getItem('userAvatar');
                        if (savedAvatar) {
                            userAvatarImg.src = savedAvatar;
                            console.log('已加载用户自定义头像');
                        } else {
                            // 使用默认头像
                            userAvatarImg.src = 'images/default-avatar.svg';
                            
                            // 添加错误处理，如果SVG加载失败则使用PNG备份
                            userAvatarImg.onerror = function() {
                                console.warn('SVG头像加载失败，使用PNG备份');
                                this.src = 'images/default-avatar.png';
                                // 移除错误处理器以避免循环
                                this.onerror = null;
                            };
                            
                            console.log('使用默认头像');
                        }
                    }
                } catch (avatarError) {
                    console.error('加载用户头像时出错:', avatarError);
                }
                
                // 确保显示与隐藏功能正常
                userAvatar.style.position = 'relative';
                userMenu.style.position = 'absolute';
                userMenu.style.zIndex = '1000';
                
                // 初始化用户菜单项的点击事件
                try {
                    const userMenuItems = userMenu.querySelectorAll('li');
                    if (userMenuItems && userMenuItems.length >= 2) {
                        // 个人资料按钮
                        userMenuItems[0].addEventListener('click', function() {
                            // 跳转到个人资料页面
                            window.location.href = window.RESOURCE_PATHS?.pages?.profile || 'profile.html';
                            console.log('点击了个人资料菜单项');
                        });
                        
                        // 退出登录按钮
                        userMenuItems[1].addEventListener('click', function() {
                            // 处理登出操作
                            try {
                                // 清除用户登录状态
                                localStorage.removeItem('userLoggedIn');
                                localStorage.removeItem('userToken');
                                
                                // 显示退出成功的消息
                                alert('您已成功退出登录');
                                
                                // 重定向到首页
                                window.location.href = window.RESOURCE_PATHS?.pages?.home || 'index.html';
                            } catch (e) {
                                console.error('退出登录失败:', e);
                                alert('退出登录时出现错误，请重试');
                            }
                            console.log('点击了退出登录菜单项');
                        });
                        
                        console.log('用户菜单项事件绑定成功');
                    }
                } catch (error) {
                    console.error('初始化用户菜单项点击事件失败:', error);
                }
                
                // 清除并重新绑定头像点击事件
                if (typeof userAvatar.addEventListener === 'function') {
                    try {
                        // 确保头像可见且可点击
                        userAvatar.style.pointerEvents = 'auto';
                        userAvatar.style.cursor = 'pointer';
                        
                        // 添加点击事件
                        userAvatar.onclick = function(e) {
                            if (e) e.stopPropagation();
                            userMenu.classList.toggle('active');
                            console.log('用户菜单状态切换:', userMenu.classList.contains('active'));
                            return false;
                        };
                        console.log('用户头像点击事件重新绑定成功');
                    } catch (e) {
                        console.error('添加用户头像点击事件失败:', e);
                    }
                }
                
                // 添加全局点击事件（关闭菜单）
                document.addEventListener('click', function() {
                    try {
                        if (userMenu && userMenu.classList) {
                            userMenu.classList.remove('active');
                        }
                    } catch (error) {
                        console.error('文档点击事件处理错误:', error);
                    }
                });
                
                console.log('用户菜单初始化成功');
            } catch (error) {
                console.error('初始化用户菜单时出错:', error);
            }
        }
        
        /**
         * 安全地更新页脚文本
         */
        function safeUpdateFooterText() {
            try {
                // 获取当前语言设置
                let savedLanguage;
                try {
                    savedLanguage = localStorage.getItem('preferredLanguage');
                } catch (e) {
                    console.warn('读取本地存储语言设置失败:', e);
                }
                
                if (!savedLanguage) {
                    savedLanguage = 'cn'; // 默认语言
                }
                
                // 更新页脚文本
                const footerLine1 = document.getElementById('footer-line1');
                const footerLine2 = document.getElementById('footer-line2');
                
                if (footerLine1 && footerLine2) {
                    if (savedLanguage === 'cn') {
                        footerLine1.textContent = '© 2025 沈阳农业大学植物保护学院';
                        footerLine2.textContent = '© 2025 沈阳国际线虫标本保藏中心 (SINC)';
                    } else {
                        footerLine1.textContent = '© 2025 Shenyang Agricultural University, College of Plant Protection';
                        footerLine2.textContent = '© 2025 ShanYang International Nematode Collection (SINC)';
                    }
                    console.log('页脚文本更新完成');
                } else {
                    console.warn('找不到页脚文本元素');
                }
            } catch (error) {
                console.error('更新页脚文本时出错:', error);
            }
        }
        
        // 将函数暴露到全局作用域，以便其他脚本可以调用
        window.setActiveNavItem = safeSetActiveNavItem;
        window.initLanguageSelector = safeInitLanguageSelector;
        window.initUserAvatarMenu = safeInitUserAvatarMenu;
        window.updateFooterText = safeUpdateFooterText;
    }

    /**
     * 更新导航栏文本（根据当前语言）
     * 此函数可以被任何页面调用，确保导航栏的翻译一致性
     */
    function updateNavLanguage(language) {
        try {
            const translations = {
                cn: {
                    home: '首页',
                    taxonomy: '分类/索引',
                    identification: '智能鉴定',
                    help: '帮助',
                    login: '登录',
                    userMenu: {
                        profile: '个人资料',
                        logout: '退出登录'
                    }
                },
                en: {
                    home: 'Home',
                    taxonomy: 'Taxonomy',
                    identification: 'Identification',
                    help: 'Help',
                    login: 'Login',
                    userMenu: {
                        profile: 'Profile',
                        logout: 'Log Out'
                    }
                }
            };
            
            const texts = translations[language] || translations.cn;
            
            // 更新导航文本
            const navHome = document.getElementById('nav-home');
            const navTaxonomy = document.getElementById('nav-taxonomy');
            const navIdentification = document.getElementById('nav-identification');
            const navHelp = document.getElementById('nav-help');
            const loginBtn = document.getElementById('login-btn');
            
            if (navHome) navHome.innerHTML = `<i class="fas fa-home"></i> ${texts.home}`;
            if (navTaxonomy) navTaxonomy.innerHTML = `<i class="fas fa-list-ul"></i> ${texts.taxonomy}`;
            if (navIdentification) navIdentification.innerHTML = `<i class="fas fa-microscope"></i> ${texts.identification}`;
            if (navHelp) navHelp.innerHTML = `<i class="fas fa-question-circle"></i> ${texts.help}`;
            if (loginBtn) loginBtn.textContent = texts.login;
            
            // 更新用户菜单文本
            try {
                const userMenuItems = document.querySelectorAll('.user-menu li');
                if (userMenuItems && userMenuItems.length >= 2) {
                    userMenuItems[0].innerHTML = `<i class="fas fa-user"></i> ${texts.userMenu.profile}`;
                    userMenuItems[1].innerHTML = `<i class="fas fa-sign-out-alt"></i> ${texts.userMenu.logout}`;
                    console.log('用户菜单文本已更新为:', language);
                }
            } catch (error) {
                console.error('更新用户菜单文本失败:', error);
            }
            
            console.log('导航文本已更新为:', language);
            
            // 更新后重设高亮状态 - 使用全局函数而不是私有函数
            if (window.setActiveNavItem && typeof window.setActiveNavItem === 'function') {
                window.setActiveNavItem();
            } else {
                console.log('高亮设置函数不可用，跳过高亮设置');
            }
        } catch (error) {
            console.error('更新导航文本失败:', error);
        }
    }

    // 将函数暴露到全局作用域
    window.updateNavLanguage = updateNavLanguage;
})(); 