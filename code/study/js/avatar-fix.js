/**
 * 用户头像功能修复脚本 - 确保用户头像点击后显示菜单
 * 版本: 1.2 - 添加登录状态检查，未登录时不显示头像
 */

// 等待DOM完全加载
document.addEventListener('DOMContentLoaded', function() {
    // 等待一段时间确保components-loader.js初始化完成
    setTimeout(function() {
        console.log('开始修复用户头像功能...');
        // 检查登录状态
        const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
        if (isLoggedIn) {
            fixUserAvatar();
            // 加载用户头像
            loadUserAvatar();
        } else {
            console.log('用户未登录，不执行头像修复和加载');
            ensureAvatarHidden();
        }
    }, 800);
});

/**
 * 确保用户头像在未登录状态下隐藏
 */
function ensureAvatarHidden() {
    try {
        const userAvatar = document.querySelector('.user-avatar');
        if (userAvatar) {
            userAvatar.style.display = 'none';
            userAvatar.style.visibility = 'hidden';
            userAvatar.setAttribute('hidden', 'hidden');
            console.log('已确保用户头像在未登录状态下隐藏');
        }
    } catch (error) {
        console.error('隐藏未登录用户头像时出错:', error);
    }
}

/**
 * 加载用户自定义头像
 */
function loadUserAvatar() {
    try {
        // 首先检查用户是否已登录
        const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
        if (!isLoggedIn) {
            console.log('用户未登录，不加载用户头像');
            return;
        }
        
        // 获取用户头像元素
        const userAvatarImg = document.querySelector('.user-avatar img');
        if (!userAvatarImg) {
            console.error('找不到用户头像图片元素，无法加载自定义头像');
            return;
        }
        
        // 从本地存储获取头像URL
        const savedAvatar = localStorage.getItem('userAvatar');
        if (savedAvatar) {
            console.log('找到保存的头像，正在加载...');
            userAvatarImg.src = savedAvatar;
            console.log('用户自定义头像加载完成');
        } else {
            console.log('未找到保存的头像，使用默认头像');
        }
    } catch (error) {
        console.error('加载用户头像时出错:', error);
    }
}

/**
 * 修复用户头像功能
 */
function fixUserAvatar() {
    try {
        // 首先检查用户是否已登录
        const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
        if (!isLoggedIn) {
            console.log('用户未登录，不修复用户头像功能');
            return;
        }
        
        // 获取用户头像元素
        const userAvatar = document.querySelector('.user-avatar');
        if (!userAvatar) {
            console.error('找不到用户头像元素，无法修复');
            return;
        }
        
        // 获取用户菜单元素
        const userMenu = document.querySelector('.user-menu');
        if (!userMenu) {
            console.error('找不到用户菜单元素，无法修复');
            return;
        }
        
        console.log('找到用户头像和菜单元素，准备修复...');
        
        // 修复样式，确保正确显示
        userAvatar.style.position = 'relative';
        userAvatar.style.cursor = 'pointer';
        userAvatar.style.display = 'block';
        userAvatar.style.zIndex = '1000';
        
        userMenu.style.position = 'absolute';
        userMenu.style.top = '100%';
        userMenu.style.right = '0';
        userMenu.style.zIndex = '1001';
        userMenu.style.backgroundColor = 'white';
        userMenu.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.15)';
        userMenu.style.borderRadius = '8px';
        userMenu.style.minWidth = '180px';
        userMenu.style.overflow = 'hidden';
        
        // 移除所有现有的事件监听器
        const newUserAvatar = userAvatar.cloneNode(true);
        userAvatar.parentNode.replaceChild(newUserAvatar, userAvatar);
        
        // 添加调试标记，便于识别
        newUserAvatar.dataset.fixed = 'true';
        
        // 重新绑定点击事件
        newUserAvatar.onclick = function(e) {
            console.log('用户头像被点击');
            if (e) e.stopPropagation();
            
            // 切换菜单显示状态
            const isVisible = userMenu.style.display === 'block';
            console.log('当前菜单状态:', isVisible ? '显示' : '隐藏');
            
            if (isVisible) {
                userMenu.style.display = 'none';
            } else {
                // 强制显示菜单
                userMenu.style.display = 'block';
                
                // 确保菜单位置正确
                const avatarRect = newUserAvatar.getBoundingClientRect();
                userMenu.style.top = (avatarRect.height + 5) + 'px';
                
                // 确保菜单内容可见
                const menuItems = userMenu.querySelectorAll('li');
                menuItems.forEach(item => {
                    item.style.display = 'block';
                    item.style.padding = '10px 15px';
                    item.style.cursor = 'pointer';
                });
            }
            
            console.log('菜单显示状态已切换为:', !isVisible ? '显示' : '隐藏');
            return false;
        };
        
        // 重新绑定菜单项事件
        const userMenuItems = userMenu.querySelectorAll('li');
        if (userMenuItems && userMenuItems.length >= 2) {
            // 个人资料按钮
            const profileItem = userMenuItems[0];
            const newProfileItem = profileItem.cloneNode(true);
            profileItem.parentNode.replaceChild(newProfileItem, profileItem);
            
            newProfileItem.onclick = function() {
                console.log('点击了个人资料菜单项');
                window.location.href = 'profile.html';
            };
            
            // 退出登录按钮
            const logoutItem = userMenuItems[1];
            const newLogoutItem = logoutItem.cloneNode(true);
            logoutItem.parentNode.replaceChild(newLogoutItem, logoutItem);
            
            newLogoutItem.onclick = function() {
                console.log('点击了退出登录菜单项');
                try {
                    localStorage.removeItem('userLoggedIn');
                    localStorage.removeItem('userToken');
                    alert('您已成功退出登录');
                    window.location.href = 'index.html';
                } catch (e) {
                    console.error('退出登录失败:', e);
                    alert('退出登录时出现错误，请重试');
                }
            };
        }
        
        // 点击页面其他地方关闭菜单
        document.addEventListener('click', function(e) {
            if (!newUserAvatar.contains(e.target) && !userMenu.contains(e.target)) {
                userMenu.style.display = 'none';
            }
        });
        
        // 添加视觉反馈
        newUserAvatar.addEventListener('mouseover', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
        });
        
        newUserAvatar.addEventListener('mouseout', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
        
        console.log('用户头像功能修复完成!');
    } catch (error) {
        console.error('修复用户头像功能时出错:', error);
    }
}

// 如果页面已加载完成，立即执行
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    console.log('页面已加载，立即修复用户头像功能...');
    setTimeout(function() {
        // 检查登录状态
        const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
        if (isLoggedIn) {
            fixUserAvatar();
            loadUserAvatar();
        } else {
            console.log('用户未登录，不执行头像修复和加载');
            ensureAvatarHidden();
        }
    }, 500);
} 