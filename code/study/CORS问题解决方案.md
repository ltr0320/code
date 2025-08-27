# CORS问题解决方案

## 问题说明

我们的网站使用组件化结构，通过JavaScript的`fetch`API从单独的HTML文件中加载导航栏和页脚。然而，当直接从文件系统（使用`file://`协议）打开网页时，浏览器的同源策略（Same-Origin Policy）会阻止`fetch`请求，导致组件加载失败。

错误信息示例：
```
Access to fetch at 'file:///C:/Users/86183/Desktop/Nematology%20Web/code/study/components/header.html' from origin 'null' has been blocked by CORS policy: Cross origin requests are only supported for protocol schemes: chrome-extension, chrome-untrusted, data, edge, http, https, isolated-app.
```

## 解决方案

为了解决这个问题，我们已经修改了组件加载器（`components-loader.js`），不再使用`fetch`从外部文件加载组件，而是直接将组件内容内联到JavaScript文件中。这种方法消除了对跨域请求的需求，允许在本地文件系统中正常加载组件。

### 主要更改

1. `js/components-loader.js`文件已更新，现在包含内联的组件内容
2. 创建了`test-components.html`用于测试组件加载
3. 添加了`run-demo.bat`批处理文件，方便在Windows系统中测试

### 如何使用

1. 双击运行`run-demo.bat`脚本，它将在默认浏览器中打开测试页面
2. 测试页面将显示组件加载状态，验证解决方案是否有效
3. 如果测试成功，您可以继续使用其他页面

### 维护说明

如果需要修改导航栏或页脚的HTML结构，请遵循以下步骤：

1. 修改`components-loader.js`文件中的相应组件内容
2. 将更改应用到以下变量：
   - 导航栏：修改`components.header`变量
   - 页脚：修改`components.footer`变量

### 部署到Web服务器时

当网站部署到正式Web服务器（使用`http://`或`https://`协议）时，可以考虑恢复使用原始的文件加载方式，因为在那种环境中不会有CORS限制。需要进行以下修改：

1. 恢复使用`components`目录存放组件文件
2. 修改`components-loader.js`以使用`fetch`从外部文件加载组件

## 未来改进

长期解决方案可以考虑以下几种方式：

1. **使用简单的本地Web服务器**：如Python的SimpleHTTPServer或Node.js的http-server
2. **构建时组件合并**：使用构建工具（如Webpack、Gulp等）在构建时将组件合并到HTML中
3. **使用服务端渲染**：通过服务器端技术（如PHP、Node.js等）在服务器端组合HTML

## 技术支持

如有任何问题或需要进一步的技术支持，请联系网站开发团队。 