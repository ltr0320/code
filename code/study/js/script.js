// 等待DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 确保内容区域可见
    const contentContainer = document.querySelector('.content-container');
    if (contentContainer) {
        // 强制显示内容区域
        contentContainer.style.cssText = `
            visibility: visible !important;
            opacity: 1 !important;
            display: flex !important;
            position: relative !important;
            z-index: 10 !important;
        `;
        
        // 确保子元素也可见
        const infoBox = contentContainer.querySelector('.info-box');
        const imageSlider = contentContainer.querySelector('.image-slider');
        
        if (infoBox) {
            infoBox.style.cssText = `
                visibility: visible !important;
                opacity: 1 !important;
                display: block !important;
                position: relative !important;
                z-index: 11 !important;
            `;
        }
        
        if (imageSlider) {
            imageSlider.style.cssText = `
                visibility: visible !important;
                opacity: 1 !important;
                display: block !important;
                position: relative !important;
                z-index: 11 !important;
            `;
        }
    }
    
    // 创建并显示加载遮罩
    const loadingOverlay = document.createElement('div');
    loadingOverlay.className = 'loading-overlay';
    const spinner = document.createElement('div');
    spinner.className = 'loading-spinner';
    loadingOverlay.appendChild(spinner);
    document.body.appendChild(loadingOverlay);
    
    // 需要预加载的图片列表
    const imagesToPreload = [
        'images/logo.svg',
        'images/logo.png.png',
        'images/nematode1.jpg',
        'images/nematode2.jpg',
        'images/nematode3.jpg',
        'images/nematode4.jpg',
        'images/nematode5.jpg'
    ];
    
    let loadedImages = 0;
    const totalImages = imagesToPreload.length;
    
    // 更新logo显示并处理加载失败情况
    const logoImg = document.querySelector('.logo');
    if (logoImg) {
        logoImg.onerror = function() {
            this.src = 'images/logo.svg';
            console.warn('PNG logo加载失败，使用SVG替代');
        };
        logoImg.src = 'images/logo.png.png';
    }
    
    // 图片预加载函数
    function preloadImage(src) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
                loadedImages++;
                resolve();
            };
            img.onerror = () => {
                console.warn(`图片加载失败: ${src}`);
                loadedImages++;
                resolve(); // 即使加载失败也继续
            };
            img.src = src;
        });
    }
    
    // 预加载所有图片
    Promise.all(imagesToPreload.map(src => preloadImage(src)))
        .then(() => {
            // 隐藏加载遮罩
            setTimeout(() => {
                loadingOverlay.classList.add('hidden');
                setTimeout(() => {
                    loadingOverlay.remove();
                }, 500);
            }, 800);
        });
    
    // 初始化轮播图
    const slider = document.querySelector('.image-slider');
    
    // 检查轮播图元素是否存在
    if (!slider) {
        console.warn('找不到轮播图元素，跳过轮播图初始化');
        // 移除加载遮罩
        setTimeout(() => {
            loadingOverlay.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(loadingOverlay);
            }, 500);
        }, 200);
    } else {
        // 轮播图配置
        let currentSlide = 0;
        const slides = [
            {
                image: 'images/nematode1.jpg',
                fallback: 'images/placeholder.jpg',
                alt: '线虫显微图片1',
                caption: '杆形线虫 (Rhabditis spp.) 近端视图'
            },
            {
                image: 'images/nematode2.jpg',
                fallback: 'images/placeholder.jpg',
                alt: '线虫显微图片2',
                caption: '针线虫 (Xiphinema spp.) 口针特写'
            },
            {
                image: 'images/nematode3.jpg',
                fallback: 'images/placeholder.jpg',
                alt: '线虫显微图片3',
                caption: '根结线虫 (Meloidogyne spp.) 成体'
            },
            {
                image: 'images/nematode4.jpg',
                fallback: 'images/placeholder.jpg',
                alt: '线虫显微图片4',
                caption: '螺旋线虫 (Helicotylenchus spp.) 特写'
            },
            {
                image: 'images/nematode5.jpg',
                fallback: 'images/placeholder.jpg',
                alt: '线虫显微图片5',
                caption: '根腐线虫 (Pratylenchus spp.) 全身像'
            }
        ];
        
        // 预加载所有图片 - 查找加载指示器元素
        const sliderLoading = document.querySelector('.slider-loading');
        let loadedSlideImages = 0;
        const totalSlideImages = slides.length;

        function preloadSlideImages() {
            slides.forEach(slide => {
                const img = new Image();
                img.onload = () => {
                    loadedSlideImages++;
                    // 当所有轮播图图片加载完成后，隐藏加载指示器
                    if (loadedSlideImages === totalSlideImages) {
                        if (sliderLoading) {
                            sliderLoading.classList.add('hidden');
                            setTimeout(() => {
                                sliderLoading.style.display = 'none';
                            }, 300);
                        }
                    }
                };
                img.onerror = () => {
                    console.warn(`轮播图图片加载失败: ${slide.image}`);
                    loadedSlideImages++;
                    // 即使图片加载失败，也继续处理
                    if (loadedSlideImages === totalSlideImages) {
                        if (sliderLoading) {
                            sliderLoading.classList.add('hidden');
                            setTimeout(() => {
                                sliderLoading.style.display = 'none';
                            }, 300);
                        }
                    }
                };
                img.src = slide.image;
            });
        }

        // 先预加载轮播图图片
        preloadSlideImages();

        // 创建导航按钮
        const prevButton = document.createElement('button');
        prevButton.className = 'slider-nav prev';
        prevButton.innerHTML = '<i class="fas fa-chevron-left"></i>';
        prevButton.addEventListener('click', () => {
            clearInterval(slideInterval);
            prevSlide();
            slideInterval = setInterval(nextSlide, 5000);
        });

        const nextButton = document.createElement('button');
        nextButton.className = 'slider-nav next';
        nextButton.innerHTML = '<i class="fas fa-chevron-right"></i>';
        nextButton.addEventListener('click', () => {
            clearInterval(slideInterval);
            nextSlide();
            slideInterval = setInterval(nextSlide, 5000);
        });

        slider.appendChild(prevButton);
        slider.appendChild(nextButton);

        // 创建所有幻灯片
        slider.innerHTML = ''; // 清空轮播图容器，保留加载指示器
        slides.forEach((slide, index) => {
            const slideElement = document.createElement('div');
            slideElement.className = `slide ${index === 0 ? 'current' : ''}`;
            
            const img = document.createElement('img');
            img.src = slide.image;
            img.alt = slide.alt;
            img.loading = "lazy";
            
            // 图片加载错误处理
            img.onerror = function() {
                console.warn(`无法加载图片: ${slide.image}，已使用占位图替代`);
                this.src = slide.fallback;
            };
            
            // 图片加载成功处理
            img.onload = function() {
                this.style.opacity = "0";
                setTimeout(() => {
                    this.style.transition = "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)";
                    this.style.opacity = "1";
                }, 50);
            };
            
            slideElement.appendChild(img);
            
            slider.appendChild(slideElement);
        });
        
        // 创建导航点容器
        const dotsContainer = document.createElement('div');
        dotsContainer.className = 'dots';
        slides.forEach((_, i) => {
            const dot = document.createElement('span');
            dot.className = `dot ${i === 0 ? 'active' : ''}`;
            dot.setAttribute('data-index', i.toString());
            dot.addEventListener('click', function() {
                const dotIndex = parseInt(this.getAttribute('data-index'));
                if (dotIndex === currentSlide) return;
                
                clearInterval(slideInterval);
                currentSlide = dotIndex;
                updateSlide();
                slideInterval = setInterval(nextSlide, 5000);
            });
            dotsContainer.appendChild(dot);
        });
        
        slider.appendChild(dotsContainer);
        
        // 更新轮播图状态
        function updateSlide() {
            const allSlides = slider.querySelectorAll('.slide');
            const allDots = slider.querySelectorAll('.dot');
            
            allSlides.forEach((slide, index) => {
                if (index === currentSlide) {
                    slide.classList.add('current');
                    slide.style.zIndex = '12';
                } else {
                    slide.classList.remove('current');
                    slide.style.zIndex = '11';
                }
            });
            
            allDots.forEach((dot, index) => {
                if (index === currentSlide) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }
        
        // 初始化加载轮播图
        updateSlide();
        
        // 上一张/下一张按钮事件
        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            updateSlide();
        }
        
        function prevSlide() {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            updateSlide();
        }
        
        // 触摸滑动支持
        let touchStartX = 0;
        let touchEndX = 0;
        let isSwiping = false;
        
        slider.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
            isSwiping = true;
        }, { passive: true });
        
        slider.addEventListener('touchmove', (e) => {
            if (!isSwiping) return;
            
            const currentX = e.changedTouches[0].screenX;
            const diff = currentX - touchStartX;
            const allSlides = slider.querySelectorAll('.slide');
            
            allSlides.forEach(slide => {
                slide.style.transition = 'none';
                slide.style.transform = `translateX(${diff}px)`;
            });
        }, { passive: true });
        
        slider.addEventListener('touchend', (e) => {
            if (!isSwiping) return;
            
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchEndX - touchStartX;
            const allSlides = slider.querySelectorAll('.slide');
            
            allSlides.forEach(slide => {
                slide.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
                slide.style.transform = '';
            });
            
            handleSwipe(diff);
            isSwiping = false;
        }, { passive: true });
        
        function handleSwipe(diff) {
            const swipeThreshold = 50;
            if (Math.abs(diff) < swipeThreshold) return;
            
            clearInterval(slideInterval);
            if (diff < 0) {
                nextSlide();
            } else {
                prevSlide();
            }
            slideInterval = setInterval(nextSlide, 5000);
        }
        
        // 自动轮播
        let slideInterval = setInterval(nextSlide, 5000);
        
        // 鼠标悬停时暂停轮播
        if (slider) {
            slider.addEventListener('mouseenter', () => {
                clearInterval(slideInterval);
            });
            
            slider.addEventListener('mouseleave', () => {
                slideInterval = setInterval(nextSlide, 5000);
            });
        }
        
        // 键盘支持
        document.addEventListener('keydown', (e) => {
            if (!slider) return; // 如果轮播图不存在，不处理键盘事件
            
            if (e.key === 'ArrowRight') {
                clearInterval(slideInterval);
                nextSlide();
                slideInterval = setInterval(nextSlide, 5000);
            } else if (e.key === 'ArrowLeft') {
                clearInterval(slideInterval);
                prevSlide();
                slideInterval = setInterval(nextSlide, 5000);
            }
        });
        
        // 搜索框交互效果
        const searchInput = document.querySelector('.search-input');
        const searchButton = document.querySelector('.search-button');
        const searchWrapper = document.querySelector('.search-wrapper');
        
        // 如果搜索元素不存在，跳过搜索相关功能
        if (!searchInput || !searchButton || !searchWrapper) {
            console.warn('搜索元素未找到，跳过搜索功能初始化');
        } else {
            // 添加涟漪动画效果
            function addRippleEffect(element, event) {
                const ripple = document.createElement('span');
                ripple.className = 'ripple';
                element.appendChild(ripple);
                
                const rect = element.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                
                ripple.style.width = ripple.style.height = `${size}px`;
                ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
                ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
                
                ripple.classList.add('active');
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            }
            
            searchButton.addEventListener('click', (e) => {
                addRippleEffect(searchButton, e);
                
                const searchTerm = searchInput.value.trim();
                const searchFilter = document.querySelector('.search-filter')?.value || '';
                
                if (searchTerm) {
                    // 显示搜索结果动画
                    searchWrapper.classList.add('searching');
                    
                    setTimeout(() => {
                        console.log(`执行搜索: ${searchTerm}, 筛选条件: ${searchFilter}`);
                        // 此处可添加实际搜索功能
                        alert(`搜索: ${searchTerm}\n筛选条件: ${searchFilter || '全部'}`);
                        searchWrapper.classList.remove('searching');
                    }, 800);
                } else {
                    // 显示错误效果
                    searchInput.classList.add('error');
                    searchWrapper.classList.add('shake');
                    
                    setTimeout(() => {
                        searchInput.classList.remove('error');
                        searchWrapper.classList.remove('shake');
                        searchInput.focus();
                    }, 600);
                    
                    alert('请输入搜索关键词');
                }
            });
            
            // 输入时实时提示效果
            searchInput.addEventListener('input', () => {
                if (searchInput.value.trim()) {
                    searchButton.classList.add('active');
                } else {
                    searchButton.classList.remove('active');
                }
            });
            
            // 支持回车搜索
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    searchButton.click();
                }
            });
            
            // 焦点效果
            searchInput.addEventListener('focus', () => {
                searchWrapper.classList.add('focused');
            });
            
            searchInput.addEventListener('blur', () => {
                searchWrapper.classList.remove('focused');
            });
        }
        
        // 语言选择器功能
        const languageSelector = document.getElementById('language-selector');
        if (languageSelector) {
            languageSelector.addEventListener('change', () => {
                const selectedLang = languageSelector.value;
                console.log(`切换语言到: ${selectedLang}`);
                
                // 显示语言切换动画
                document.body.classList.add('language-changing');
                
                setTimeout(() => {
                    document.body.classList.remove('language-changing');
                    // 实际应用中这里应该有语言切换的逻辑
                }, 800);
            });
        } else {
            console.warn('语言选择器元素未找到，跳过事件绑定');
        }
        
        // 导航栏滚动效果
        const header = document.querySelector('header');
        if (header) {
            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });
        } else {
            console.warn('导航栏元素未找到，跳过滚动效果');
        }
        
        // 滚动显示动画
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };
        
        const handleIntersect = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        };
        
        const observer = new IntersectionObserver(handleIntersect, observerOptions);
        const fadeElements = document.querySelectorAll('.fade-in-element');
        
        fadeElements.forEach(el => {
            observer.observe(el);
        });
        
        // 添加内容元素的滚动显示类
        document.querySelector('.info-box').classList.add('fade-in-element');
        document.querySelector('.image-slider').classList.add('fade-in-element');
        
        // 隐藏的图片上传功能（仅管理员可见）
        const imageUploadForm = document.getElementById('image-upload-form');
        if (imageUploadForm) {
            imageUploadForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const uploadButton = this.querySelector('button');
                const originalText = uploadButton.innerHTML;
                
                // 显示上传中状态
                uploadButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 上传中...';
                uploadButton.disabled = true;
                
                setTimeout(() => {
                    uploadButton.innerHTML = '<i class="fas fa-check"></i> 上传成功';
                    
                    setTimeout(() => {
                        uploadButton.innerHTML = originalText;
                        uploadButton.disabled = false;
                        // 此处在实际应用中应该有图片上传的逻辑
                        alert('图片上传功能需要后端支持，此处为前端界面示例');
                    }, 1500);
                }, 2000);
            });
        }
        
        // 添加导航项的悬停动画
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                if (!item.classList.contains('active')) {
                    item.querySelector('i').classList.add('fa-bounce');
                }
            });
            
            item.addEventListener('mouseleave', () => {
                item.querySelector('i').classList.remove('fa-bounce');
            });
        });
        
        // 为用户头像添加点击事件
        const userAvatar = document.querySelector('.user-avatar');
        if (userAvatar) {
            userAvatar.addEventListener('click', () => {
                // 创建一个简单的用户菜单
                let userMenu = document.querySelector('.user-menu');
                
                if (userMenu) {
                    userMenu.remove();
                } else {
                    userMenu = document.createElement('div');
                    userMenu.className = 'user-menu fade-in-element visible';
                    userMenu.innerHTML = `
                        <ul>
                            <li><i class="fas fa-user"></i> 个人资料</li>
                            <li><i class="fas fa-sign-out-alt"></i> 退出登录</li>
                        </ul>
                    `;
                    userAvatar.appendChild(userMenu);
                    
                    // 点击其他区域关闭菜单
                    document.addEventListener('click', function closeMenu(e) {
                        if (!userAvatar.contains(e.target)) {
                            userMenu.remove();
                            document.removeEventListener('click', closeMenu);
                        }
                    });
                }
            });
        }
    }
}); 