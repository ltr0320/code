# 线虫学网站 (SINC)

这是一个线虫学数据库网站的前端界面实现，基于ShanYang International Nematode Collection (SINC)设计。

## 项目结构

```
study/
│
├── css/
│   └── style.css      # 网站样式文件
│
├── images/            # 图片资源目录
│   ├── logo.png.png   # 网站徽标（PNG格式）
│   ├── logo.svg       # 网站徽标（SVG格式，作为PNG的备用）
│   ├── nematode1.jpg  # 线虫图片1
│   ├── nematode2.jpg  # 线虫图片2
│   ├── nematode3.jpg  # 线虫图片3
│   ├── nematode4.jpg  # 线虫图片4
│   ├── nematode5.jpg  # 线虫图片5
│   └── default-avatar.svg # 默认用户头像
│
├── js/                # JavaScript脚本目录
│   ├── components-loader.js  # 组件加载管理器（加载导航栏和页脚）
│   ├── resource-paths.js     # 资源路径管理
│   ├── script.js             # 主要功能脚本
│   ├── avatar-fix.js         # 用户头像功能修复脚本
│   ├── profile-avatar.js     # 个人资料页头像处理
│   └── login-simulation.js   # 登录模拟脚本（测试用）
│
├── components/        # 组件目录（用于备用）
│
├── index.html         # 主页面
├── taxonomy.html      # 分类/索引页面
├── identification.html # 智能鉴定页面
├── help.html          # 帮助页面
├── login.html         # 登录页面
├── register.html      # 注册页面
└── profile.html       # 个人资料页面
```

## 功能特性

- 响应式网页设计，适配不同屏幕尺寸
- 完整的导航系统：分类/索引、智能鉴定、帮助
- 用户账户管理：登录、注册、个人资料
- 多语言支持：简体中文和英文
- 搜索功能，支持不同的搜索筛选条件
- 轮播图展示线虫图片
- 图片资源加载失败处理（自动使用占位图）
- 模块化代码结构，便于维护和扩展

## 核心JavaScript模块

- **resource-paths.js**: 集中管理所有资源路径
- **components-loader.js**: 加载器，负责加载导航栏和页脚组件
- **script.js**: 主要功能实现，包括界面交互和数据处理
- **avatar-fix.js**: 提供用户头像功能的修复和增强
- **login-simulation.js**: 模拟登录功能（用于开发测试）

## 图片资源管理

网站需要以下图片资源才能正常显示：

1. **logo.png.png/logo.svg** - SINC徽标
   - 推荐尺寸: 200x100像素
   - 系统会优先使用PNG格式，如果加载失败则尝试使用SVG格式

2. **nematode1.jpg - nematode5.jpg** - 线虫显微图像
   - 推荐尺寸: 800x500像素
   - 如果图片不存在，将自动使用在线占位图替代

3. **default-avatar.svg** - 默认用户头像
   - 提供SVG矢量格式，确保各种尺寸下的清晰显示
   - 系统支持用户上传自定义头像

### 图片资源获取建议

- 线虫显微图像可从科学图库网站下载，如Science Photo Library、Shutterstock等
- 用户头像可使用通用的用户图标，可从Flaticon、Icons8等图标网站获取
- 如需临时使用，网站已实现自动使用在线占位图功能

## 使用方法

1. 确保已经添加所有必要的图片资源到`images`目录
2. 直接在浏览器中打开`index.html`文件即可预览网站
3. 如需测试用户功能，可使用以下方法：
   - 打开控制台，使用`localStorage.setItem('userLoggedIn', 'true')`模拟登录状态
   - 或直接使用登录页面进行测试登录
4. 如需部署到服务器，只需将整个`study`目录上传到服务器即可

## 已实现功能

- 完整的前端界面实现
- 导航栏和页脚的统一管理
- 响应式设计，支持多种设备
- 多语言支持（中英文切换）
- 用户登录和注册界面
- 用户头像与个人资料管理
- 图片资源的灵活管理和错误处理

## 后续开发计划

- 实现后端API接口对接
- 完善搜索功能
- 完善智能鉴定模块
- 添加线虫数据库的CRUD功能
- 实现更完善的用户权限管理
- 优化性能和加载速度
- 增强移动端体验

## 常见问题解决方案

项目包含`CORS问题解决方案.md`文件，为本地开发环境中可能遇到的跨域问题提供解决方案。

## 鸣谢

- ShanYang International Nematode Collection (SINC)提供设计灵感和数据支持 