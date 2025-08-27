/**
 * 个人资料头像上传和同步处理脚本
 * 版本: 1.0
 * 功能：实现个人资料页面头像上传并同步到导航栏
 */

// 等待DOM完全加载
document.addEventListener('DOMContentLoaded', function() {
    // 初始化头像上传功能
    initAvatarUpload();
    
    // 如果是个人资料页面，显示当前头像
    if (window.location.href.includes('profile.html')) {
        displayCurrentAvatar();
    }
});

/**
 * 初始化头像上传功能
 */
function initAvatarUpload() {
    // 获取头像上传元素
    const avatarUpload = document.getElementById('avatar-upload');
    const profileAvatar = document.getElementById('profile-avatar');
    
    // 如果找不到元素，可能不在个人资料页面
    if (!avatarUpload || !profileAvatar) {
        console.log('不在个人资料页面，跳过头像上传初始化');
        return;
    }
    
    console.log('初始化头像上传功能');
    
    // 为头像上传按钮添加点击事件
    avatarUpload.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        // 检查文件类型是否为图片
        if (!file.type.match('image.*')) {
            alert('请选择图片文件！');
            return;
        }
        
        // 读取文件并转换为Data URL
        const reader = new FileReader();
        reader.onload = function(event) {
            const dataUrl = event.target.result;
            
            // 更新个人资料页面显示的头像
            profileAvatar.src = dataUrl;
            profileAvatar.style.display = 'block';
            
            // 保存头像到本地存储
            saveAvatarToLocalStorage(dataUrl);
            
            // 同步更新导航栏头像
            updateNavbarAvatar(dataUrl);
            
            console.log('头像已更新并同步到导航栏');
        };
        
        // 读取文件
        reader.readAsDataURL(file);
    });
}

/**
 * 保存头像URL到本地存储
 */
function saveAvatarToLocalStorage(dataUrl) {
    try {
        localStorage.setItem('userAvatar', dataUrl);
        console.log('头像已保存到本地存储');
    } catch (error) {
        console.error('保存头像到本地存储失败:', error);
        // 如果本地存储空间不足，可能会失败
        alert('头像保存失败，请尝试使用较小的图片');
    }
}

/**
 * 更新导航栏头像
 */
function updateNavbarAvatar(avatarUrl) {
    const navbarAvatar = document.querySelector('.user-avatar img');
    if (navbarAvatar) {
        navbarAvatar.src = avatarUrl;
        console.log('导航栏头像已更新');
    } else {
        console.error('找不到导航栏头像元素');
    }
}

/**
 * 显示当前保存的头像
 */
function displayCurrentAvatar() {
    const profileAvatar = document.getElementById('profile-avatar');
    if (!profileAvatar) return;
    
    // 从本地存储获取头像
    const savedAvatar = localStorage.getItem('userAvatar');
    if (savedAvatar) {
        profileAvatar.src = savedAvatar;
        profileAvatar.style.display = 'block';
        console.log('已显示保存的头像');
    } else {
        // 如果没有保存的头像，显示默认头像
        profileAvatar.src = 'images/default-avatar.png';
        console.log('显示默认头像');
    }
}

/**
 * 公共函数：获取当前用户头像URL
 * 可以被其他脚本调用
 */
window.getUserAvatarUrl = function() {
    return localStorage.getItem('userAvatar') || 'images/default-avatar.png';
}; 