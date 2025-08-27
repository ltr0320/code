/**
 * 资源路径配置文件
 * 用于集中管理网站中使用的资源路径
 */
window.RESOURCE_PATHS = {
    // 图片资源
    images: {
        logo: "images/logo.png.png",
        nematode1: "images/nematode1.jpg",
        nematode2: "images/nematode2.jpg",
        nematode3: "images/nematode3.jpg",
        nematode4: "images/nematode4.jpg",
        nematode5: "images/nematode5.jpg",
        placeholder: "images/placeholder.jpg"
    },
    
    // 页面路径
    pages: {
        home: "index.html",
        taxonomy: "taxonomy.html",
        identification: "identification.html",
        help: "help.html",
        login: "login.html",
        register: "register.html",
        profile: "profile.html"
    },
    
    // 组件路径
    components: {
        header: "components/header.html",
        footer: "components/footer.html"
    },
    
    // 获取资源路径的函数
    getPath: function(type, name) {
        if (this[type] && this[type][name]) {
            return this[type][name];
        }
        console.warn(`未找到资源路径: ${type}.${name}`);
        return "";
    }
}; 