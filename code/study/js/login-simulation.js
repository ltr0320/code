/**
 * 登录模拟脚本 - 用于手动设置登录状态以测试用户头像和菜单功能
 * 版本: 1.3 - 增加多语言支持和个人资料页面语言自适应
 */

// 根据当前选择的语言设置模拟用户数据
function setUserDataBasedOnLanguage() {
    const currentLanguage = localStorage.getItem('preferredLanguage') || 'cn';
    
    // 模拟用户数据
    const mockUserData = {
        cn: {
            username: '测试用户',
            email: 'test@example.com',
            phone: '13800138000',
            bio: '这是一个测试用户账号，用于演示网站功能。'
        },
        en: {
            username: 'Test User',
            email: 'test@example.com',
            phone: '13800138000',
            bio: 'This is a test user account for website demonstration purposes.'
        }
    };
    
    // 保存对应语言的用户数据
    const userData = mockUserData[currentLanguage] || mockUserData.cn;
    localStorage.setItem('username', userData.username);
    localStorage.setItem('userData', JSON.stringify({
        email: userData.email,
        phone: userData.phone,
        bio: userData.bio,
        lastUpdated: new Date().toISOString()
    }));
    
    console.log('已根据语言设置模拟用户数据:', currentLanguage);
}

// 检查是否已存在模拟登录按钮
if (!document.getElementById('simulate-login-btn')) {
    // 创建模拟登录按钮
    const simulateButton = document.createElement('button');
    simulateButton.id = 'simulate-login-btn';
    simulateButton.textContent = '模拟登录状态';
    simulateButton.style.position = 'fixed';
    simulateButton.style.bottom = '20px';
    simulateButton.style.right = '20px';
    simulateButton.style.zIndex = '9999';
    simulateButton.style.padding = '10px 15px';
    simulateButton.style.backgroundColor = '#4CAF50';
    simulateButton.style.color = 'white';
    simulateButton.style.border = 'none';
    simulateButton.style.borderRadius = '5px';
    simulateButton.style.cursor = 'pointer';
    simulateButton.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)';
    
    // 添加悬停效果
    simulateButton.addEventListener('mouseover', function() {
        this.style.backgroundColor = '#3e8e41';
    });
    
    simulateButton.addEventListener('mouseout', function() {
        this.style.backgroundColor = '#4CAF50';
    });
    
    // 添加点击事件
    simulateButton.addEventListener('click', function() {
        const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
        const currentLanguage = localStorage.getItem('preferredLanguage') || 'cn';
        const buttonText = {
            cn: { login: '模拟登录状态', logout: '模拟退出登录' },
            en: { login: 'Simulate Login', logout: 'Simulate Logout' }
        };
        
        if (isLoggedIn) {
            // 如果已登录，则登出
            localStorage.removeItem('userLoggedIn');
            localStorage.removeItem('userToken');
            this.textContent = buttonText[currentLanguage].login;
            alert(currentLanguage === 'cn' ? '已模拟退出登录状态' : 'Logged out successfully (simulated)');
            
            // 立即更新UI，隐藏用户头像，显示登录按钮
            const userAvatar = document.querySelector('.user-avatar');
            const loginBtn = document.getElementById('login-btn');
            
            if (userAvatar) {
                userAvatar.style.display = 'none';
                userAvatar.style.visibility = 'hidden';
            }
            
            if (loginBtn) {
                loginBtn.style.display = 'inline-block';
                loginBtn.style.visibility = 'visible';
                loginBtn.removeAttribute('hidden');
            }
        } else {
            // 如果未登录，则登录
            localStorage.setItem('userLoggedIn', 'true');
            localStorage.setItem('userToken', 'mock-token-' + Date.now());
            this.textContent = buttonText[currentLanguage].logout;
            
            // 设置基于语言的用户数据
            setUserDataBasedOnLanguage();
            
            alert(currentLanguage === 'cn' ? '已模拟登录状态，请刷新页面查看效果' : 'Login successful (simulated), refresh to see changes');
            
            // 立即更新UI，显示用户头像，隐藏登录按钮
            const userAvatar = document.querySelector('.user-avatar');
            const loginBtn = document.getElementById('login-btn');
            
            if (userAvatar) {
                userAvatar.style.display = 'block';
                userAvatar.style.visibility = 'visible';
                userAvatar.removeAttribute('hidden');
            }
            
            if (loginBtn) {
                loginBtn.style.display = 'none';
                loginBtn.style.visibility = 'hidden';
            }
        }
        
        // 刷新页面以应用更改
        setTimeout(function() {
            window.location.reload();
        }, 500);
    });
    
    // 将按钮添加到页面
    document.body.appendChild(simulateButton);
    
    // 根据当前登录状态和语言更新按钮文本
    if (localStorage.getItem('userLoggedIn') === 'true') {
        const currentLanguage = localStorage.getItem('preferredLanguage') || 'cn';
        simulateButton.textContent = currentLanguage === 'cn' ? '模拟退出登录' : 'Simulate Logout';
    }
    
    console.log('登录模拟按钮已添加到页面');
} 

/**
 * 模拟登录脚本 - 用于测试用户登录状态
 * 版本: 1.2 - 添加默认头像支持并改进登录状态UI更新
 */

// 当用户登录时调用此函数
function handleUserLogin() {
    // 设置登录状态
    localStorage.setItem('userLoggedIn', 'true');
    localStorage.setItem('userToken', 'mock_token_' + Math.random().toString(36).substring(2));
    
    // 设置模拟用户数据
    setUserDataBasedOnLanguage();
    
    // 监听语言变化，更新用户数据
    window.addEventListener('languageChanged', function(e) {
        if (localStorage.getItem('userLoggedIn') === 'true') {
            setUserDataBasedOnLanguage();
        }
    });
    
    console.log('用户已登录，模拟数据已加载');
}

// 检查页面加载时是否已登录
document.addEventListener('DOMContentLoaded', function() {
    // 添加自定义事件，用于语言切换通知
    if (typeof CustomEvent === 'function') {
        window.languageChangedEvent = new CustomEvent('languageChanged', {
            detail: { language: localStorage.getItem('preferredLanguage') || 'cn' }
        });
    }
    
    // 监听语言选择器变化
    const languageSelector = document.getElementById('language-selector');
    if (languageSelector) {
        languageSelector.addEventListener('change', function(e) {
            if (typeof window.languageChangedEvent === 'object') {
                window.languageChangedEvent.detail.language = e.target.value;
                window.dispatchEvent(window.languageChangedEvent);
            }
        });
    }
    
    // 如果用户已登录，加载模拟数据
    if (localStorage.getItem('userLoggedIn') === 'true') {
        console.log('检测到用户已登录');
        
        // 如果未设置用户数据，则设置
        if (!localStorage.getItem('userData')) {
            setUserDataBasedOnLanguage();
        }
    } else {
        // 模拟测试登录
        // handleUserLogin(); // 取消注释此行以自动设置登录状态
    }
});

/**
 * 初始化模拟登录功能
 */
function initLoginSimulation() {
    // 获取登录按钮
    const loginBtn = document.getElementById('login-btn');
    
    // 如果找到登录按钮，添加点击事件来模拟登录
    if (loginBtn) {
        loginBtn.addEventListener('click', function(e) {
            // 如果不是在登录页面上，阻止默认行为并模拟登录
            if (!window.location.href.includes('login.html')) {
                e.preventDefault();
                simulateLogin();
            }
        });
    }
}

/**
 * 模拟登录过程
 */
function simulateLogin() {
    try {
        // 设置默认头像（如果用户尚未上传自定义头像）
        if (!localStorage.getItem('userAvatar')) {
            // 使用默认头像URL
            const defaultAvatarUrl = 'images/default-avatar.png';
            localStorage.setItem('userAvatar', defaultAvatarUrl);
        }
        
        // 设置登录状态
        localStorage.setItem('userLoggedIn', 'true');
        localStorage.setItem('userToken', 'simulated_token_' + Date.now());
        
        // 设置基于语言的用户数据
        setUserDataBasedOnLanguage();
        
        console.log('模拟登录成功');
        
        // 刷新页面以应用登录状态
        window.location.reload();
    } catch (error) {
        console.error('模拟登录失败:', error);
        const currentLanguage = localStorage.getItem('preferredLanguage') || 'cn';
        alert(currentLanguage === 'cn' ? '登录时出现错误，请重试' : 'Login error, please try again');
    }
}

/**
 * 设置已登录用户的UI
 */
function setupLoggedInUI() {
    // 隐藏登录按钮
    const loginBtn = document.getElementById('login-btn');
    if (loginBtn) {
        loginBtn.style.display = 'none';
    }
    
    // 显示用户头像
    const userAvatar = document.querySelector('.user-avatar');
    if (userAvatar) {
        userAvatar.style.display = 'block';
        userAvatar.style.visibility = 'visible';
    }
    
    // 如果是首次登录，设置用户数据
    if (!localStorage.getItem('userData')) {
        setUserDataBasedOnLanguage();
    }
}

// 添加自定义事件，用于语言切换通知
document.addEventListener('DOMContentLoaded', function() {
    // 创建自定义事件对象
    if (typeof CustomEvent === 'function') {
        window.languageChangedEvent = new CustomEvent('languageChanged', {
            detail: { language: localStorage.getItem('preferredLanguage') || 'cn' }
        });
    }
    
    // 监听语言选择器变化
    const languageSelector = document.getElementById('language-selector');
    if (languageSelector) {
        languageSelector.addEventListener('change', function(e) {
            // 发送语言变化事件
            if (typeof window.languageChangedEvent === 'object') {
                window.languageChangedEvent.detail.language = e.target.value;
                window.dispatchEvent(window.languageChangedEvent);
                
                // 如果用户已登录，更新用户数据以匹配新语言
                if (localStorage.getItem('userLoggedIn') === 'true') {
                    setUserDataBasedOnLanguage();
                    
                    // 更新模拟登录按钮文本
                    const simulateButton = document.getElementById('simulate-login-btn');
                    if (simulateButton) {
                        simulateButton.textContent = e.target.value === 'cn' ? '模拟退出登录' : 'Simulate Logout';
                    }
                }
            }
        });
    }
    
    // 检查是否已经登录
    const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
    
    console.log('检查登录状态:', isLoggedIn ? '已登录' : '未登录');
    
    // 如果未登录，初始化模拟登录功能
    if (!isLoggedIn) {
        initLoginSimulation();
    } else {
        console.log('用户已登录，显示用户菜单');
        setupLoggedInUI();
        
        // 监听语言变化事件，更新用户数据
        window.addEventListener('languageChanged', function(e) {
            if (localStorage.getItem('userLoggedIn') === 'true') {
                setUserDataBasedOnLanguage();
            }
        });
    }
}); 