# 组件化系统说明文档

## 概述

本组件化系统是为了优化网站代码结构，提高可维护性而设计的。通过将导航栏和页脚等公共元素抽离为独立组件，可以实现代码复用，避免重复编码，简化维护工作。

## 文件结构

- **components/header.html**: 公共导航栏组件
- **components/footer.html**: 公共页脚组件
- **js/components-loader.js**: 组件加载脚本

## 使用方法

要在页面中使用组件，只需要按照以下步骤操作：

1. 在HTML页面的`<body>`中添加占位符：
   ```html
   <!-- 导航栏占位符 -->
   <div id="header-placeholder"></div>
   
   <!-- 内容区域 -->
   <main>
     <!-- 页面内容 -->
   </main>
   
   <!-- 页脚占位符 -->
   <div id="footer-placeholder"></div>
   ```

2. 在页面末尾引入组件加载脚本：
   ```html
   <script src="js/components-loader.js"></script>
   ```

3. 在页面中定义`updatePageLanguage`函数，处理多语言文本：
   ```javascript
   window.updatePageLanguage = function(language) {
     const translations = {
       cn: {
         // 中文翻译
       },
       en: {
         // 英文翻译
       }
     };
     
     // 更新页面文本
     const texts = translations[language];
     // ...
   };
   ```

## 优势

1. **代码复用**：避免在多个HTML文件中重复编写相同的导航栏和页脚代码
2. **统一维护**：只需修改一处，所有页面自动更新
3. **减少错误**：避免复制粘贴可能导致的错误
4. **简化多语言支持**：语言切换逻辑集中处理

## 维护说明

### 1. 修改导航栏

如需修改导航栏结构，只需编辑 `components/header.html` 文件。修改后，所有页面的导航栏都会自动更新。

### 2. 修改页脚

如需修改页脚内容，只需编辑 `components/footer.html` 文件。修改后，所有页面的页脚都会自动更新。

### 3. 添加新页面

创建新页面时，按照以下模板：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <!-- 头部信息 -->
</head>
<body>
  <!-- 导航栏占位符 -->
  <div id="header-placeholder"></div>
  
  <!-- 主要内容 -->
  <main>
    <!-- 页面特定内容 -->
  </main>
  
  <!-- 页脚占位符 -->
  <div id="footer-placeholder"></div>
  
  <!-- 脚本 -->
  <script src="js/components-loader.js"></script>
  <script>
    document.addEventListener('DOMContentLoaded', function() {
      function updatePageLanguage(language) {
        // 定义语言翻译
        const translations = {
          cn: {
            // 中文翻译
          },
          en: {
            // 英文翻译
          }
        };
        
        // 更新页面文本
        const texts = translations[language];
        // ...
      }
      
      // 导出函数供组件加载器使用
      window.updatePageLanguage = updatePageLanguage;
    });
  </script>
</body>
</html>
```

## 注意事项

1. 确保每个页面都正确引入 `components-loader.js`
2. 确保每个页面都定义了 `updatePageLanguage` 函数并导出为全局函数
3. 在修改组件时，注意保持 ID 和类名的一致性 