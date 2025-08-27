/**
 * 测试脚本 - 用于模拟用户登录状态和填充示例用户数据
 */

// 设置用户登录状态
localStorage.setItem('userLoggedIn', 'true');

// 设置示例用户数据
const userData = {
    username: "线虫专家",
    email: "professor@example.com",
    phone: "13987654321",
    institution: "沈阳农业大学植物保护学院",
    position: "教授",
    researchInterest: "植物线虫学、线虫生态学、生物防治"
};

// 保存用户数据到localStorage
localStorage.setItem('userData', JSON.stringify(userData));

// 设置偏好
localStorage.setItem('preferredLanguage', 'cn');
localStorage.setItem('notificationPreference', 'all');

// 模拟头像（实际使用中这里会存储一个base64编码的图像数据）
// 这里我们使用默认的SVG头像
const defaultAvatar = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='150' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='20' fill='%236fcf7c'/%3E%3Ccircle cx='20' cy='15' r='6' fill='white'/%3E%3Cpath d='M8 35 C 8 25 32 25 32 35' fill='white'/%3E%3C/svg%3E";
localStorage.setItem('userAvatar', defaultAvatar);

console.log("测试数据已成功加载到localStorage");
console.log("现在可以打开profile.html页面查看模拟的用户个人资料。");

// 页面加载完成后自动重定向到个人资料页面
if (window.location.pathname.includes('test-profile.js')) {
    setTimeout(() => {
        window.location.href = 'profile.html';
    }, 1000);
} 