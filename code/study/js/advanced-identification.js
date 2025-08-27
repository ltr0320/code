/**
 * 高级分类鉴定 - JavaScript功能实现
 * 
 * 此文件实现高级分类鉴定页面的所有交互功能，包括：
 * 1. 形态特征的滑块控制
 * 2. 多选组件
 * 3. 筛选功能和结果显示
 */

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 初始化各个组件
    initRangeSliders();
    initMultiSelect();
    initFilterActions();
    initResultsControls();
    initStyletButtons();
    initEsophagusButtons();
    
    // 多语言支持
    applyLanguage(localStorage.getItem('preferredLanguage') || 'cn');
    
    // 初始化分类地位指示器级联选择
    initTaxonomyStatusSelectors();
    
    // 初始化多选下拉菜单
    initMultiSelectDropdowns();
    
    // 初始化视图切换功能
    initViewToggle();
    
    console.log('高级分类鉴定页面初始化完成');
});

/**
 * 初始化范围滑块
 * 改为只使用数值输入框
 */
function initRangeSliders() {
    // 体长范围输入框
    const minBodyLength = document.getElementById('min-body-length');
    const maxBodyLength = document.getElementById('max-body-length');
    
    // 监听输入框变化事件
    minBodyLength.addEventListener('change', function() {
        // 确保最小值不大于最大值
        if (parseInt(this.value) > parseInt(maxBodyLength.value)) {
            this.value = maxBodyLength.value;
        }
        updateResults();
    });
    
    maxBodyLength.addEventListener('change', function() {
        // 确保最大值不小于最小值
        if (parseInt(this.value) < parseInt(minBodyLength.value)) {
            this.value = minBodyLength.value;
        }
        updateResults();
    });
    
    // 口针长度输入框
    const minStyletLength = document.getElementById('min-stylet-length');
    const maxStyletLength = document.getElementById('max-stylet-length');
    
    // 监听输入框变化事件
    minStyletLength.addEventListener('change', function() {
        // 确保最小值不大于最大值
        if (parseInt(this.value) > parseInt(maxStyletLength.value)) {
            this.value = maxStyletLength.value;
        }
        updateResults();
    });
    
    maxStyletLength.addEventListener('change', function() {
        // 确保最大值不小于最小值
        if (parseInt(this.value) < parseInt(minStyletLength.value)) {
            this.value = minStyletLength.value;
        }
        updateResults();
    });
    
    // 监听口针形状选择变化
    const styletShapeRadios = document.querySelectorAll('input[name="stylet-shape"]');
    styletShapeRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            updateResults();
        });
    });
}

/**
 * 初始化多选组件
 * 自定义实现寄主植物多选功能
 */
function initMultiSelect() {
    const hostPlantInput = document.getElementById('host-plant-input');
    const hostPlantDropdown = document.getElementById('host-plant-dropdown');
    const hostPlantSearch = document.getElementById('host-plant-search');
    const hostPlantOptions = hostPlantDropdown.querySelectorAll('.multi-select-option');
    
    // 已选择的植物列表
    let selectedPlants = [];
    
    // 点击输入框显示下拉框
    hostPlantInput.addEventListener('click', function() {
        hostPlantDropdown.style.display = 'block';
        hostPlantSearch.focus();
    });
    
    // 点击页面其他区域关闭下拉框
    document.addEventListener('click', function(e) {
        if (!hostPlantInput.contains(e.target) && !hostPlantDropdown.contains(e.target)) {
            hostPlantDropdown.style.display = 'none';
        }
    });
    
    // 搜索框输入事件
    hostPlantSearch.addEventListener('input', function() {
        const searchText = this.value.toLowerCase();
        
        // 根据搜索文本筛选选项
        hostPlantOptions.forEach(option => {
            const text = option.textContent.toLowerCase();
            if (text.includes(searchText)) {
                option.style.display = 'block';
            } else {
                option.style.display = 'none';
            }
        });
    });
    
    // 点击选项添加到选择列表
    hostPlantOptions.forEach(option => {
        option.addEventListener('click', function() {
            const value = this.getAttribute('data-value');
            const text = this.textContent;
            
            // 检查是否已经选择
            if (!selectedPlants.some(plant => plant.value === value)) {
                // 添加到选择列表
                selectedPlants.push({ value, text });
                updateSelectedItems();
                
                // 如果选择"其他"，显示自定义输入框
                if (value === 'other') {
                    const customPlant = prompt('请输入自定义寄主植物名称：');
                    if (customPlant && customPlant.trim() !== '') {
                        selectedPlants.push({ 
                            value: 'custom-' + Date.now(),
                            text: customPlant.trim(),
                            isCustom: true
                        });
                        updateSelectedItems();
                    }
                }
                
                // 清空搜索框
                hostPlantSearch.value = '';
                hostPlantOptions.forEach(opt => opt.style.display = 'block');
                
                // 触发结果更新
                updateResults();
            }
        });
    });
    
    // 更新选择项显示
    function updateSelectedItems() {
        // 清除现有的选择项
        const placeholder = hostPlantInput.querySelector('.input-placeholder');
        if (placeholder) {
            hostPlantInput.removeChild(placeholder);
        }
        
        // 清除所有现有选择项
        const existingItems = hostPlantInput.querySelectorAll('.selected-item');
        existingItems.forEach(item => hostPlantInput.removeChild(item));
        
        // 如果没有选择项，显示占位符
        if (selectedPlants.length === 0) {
            const placeholder = document.createElement('span');
            placeholder.className = 'input-placeholder';
            placeholder.textContent = '点击选择寄主植物...';
            hostPlantInput.appendChild(placeholder);
            return;
        }
        
        // 添加新的选择项
        selectedPlants.forEach(plant => {
            const item = document.createElement('span');
            item.className = 'selected-item';
            item.innerHTML = `${plant.text} <i class="fas fa-times"></i>`;
            
            // 点击删除图标移除选择项
            const removeIcon = item.querySelector('i');
            removeIcon.addEventListener('click', function(e) {
                e.stopPropagation();
                
                // 从选择列表中移除
                selectedPlants = selectedPlants.filter(p => p.value !== plant.value);
                updateSelectedItems();
                
                // 触发结果更新
                updateResults();
            });
            
            hostPlantInput.appendChild(item);
        });
    }
}

/**
 * 初始化筛选操作
 * 设置筛选按钮和结果显示区域的交互
 */
function initFilterActions() {
    const filterButton = document.getElementById('filter-button');
    const resetButton = document.getElementById('reset-button');
    const resultsContainer = document.getElementById('results-container');
    
    // 点击筛选按钮执行筛选
    filterButton.addEventListener('click', function() {
        // 收集所有筛选条件
        const filterData = collectFilterData();
        
        // 显示加载状态
        resultsContainer.innerHTML = '<div class="loading"><i class="fas fa-spinner fa-spin"></i> 正在筛选结果...</div>';
        
        // 模拟API调用延迟
        setTimeout(() => {
            // 执行筛选（在真实环境中应该调用API）
            const results = performFilter(filterData);
            
            // 显示结果
            displayResults(results);
        }, 1000);
    });
    
    // 点击重置按钮重置所有筛选条件
    resetButton.addEventListener('click', function() {
        // 调用完整的重置函数
        resetFilters();
    });
    
    // 辅助函数：收集所有筛选条件
    function collectFilterData() {
        // 质量特征
        const qualitative = {
            styletShape: window.getSelectedStyletType() || 'all',
            esophagusShape: window.getSelectedEsophagusType() || 'all'
        };
        
        // 形态特征
        const morphology = {
            bodyLength: {
                min: parseInt(document.getElementById('min-body-length').value),
                max: parseInt(document.getElementById('max-body-length').value)
            },
            styletLength: {
                min: parseInt(document.getElementById('min-stylet-length').value),
                max: parseInt(document.getElementById('max-stylet-length').value)
            }
        };
        
        // 寄主植物
        const hostPlants = Array.from(document.querySelectorAll('#host-plant-input .selected-item'))
            .map(item => item.textContent.trim().replace(' ×', ''));
        
        return {
            qualitative,
            morphology,
            hostPlants
        };
    }
    
    // 辅助函数：根据筛选条件执行筛选
    function performFilter(filterData) {
        // 模拟数据（真实环境中应从后端API获取）
        return [
            {
                id: 1,
                name: '南方根结线虫',
                scientificName: 'Meloidogyne incognita',
                morphology: {
                    bodyLength: '420-670 µm',
                    styletLength: '10-15 µm'
                },
                qualitative: {
                    styletShape: 'stylet'
                },
                hostPlants: ['番茄', '黄瓜', '辣椒', '棉花'],
                distribution: '全球热带和亚热带地区',
                imageUrl: 'images/nematode-1.jpg',
                discoveryYear: 1949
            },
            {
                id: 2,
                name: '大豆胞囊线虫',
                scientificName: 'Heterodera glycines',
                morphology: {
                    bodyLength: '750-1200 µm',
                    styletLength: '23-30 µm'
                },
                qualitative: {
                    styletShape: 'stylet'
                },
                hostPlants: ['大豆', '豌豆'],
                distribution: '北美、南美、亚洲',
                imageUrl: 'images/nematode-2.jpg',
                discoveryYear: 1952
            },
            {
                id: 3,
                name: '葡萄剑线虫',
                scientificName: 'Xiphinema index',
                morphology: {
                    bodyLength: '2800-3300 µm',
                    styletLength: '120-150 µm'
                },
                qualitative: {
                    styletShape: 'odontostyle'
                },
                hostPlants: ['葡萄', '无花果'],
                distribution: '欧洲、美洲、非洲、亚洲',
                imageUrl: 'images/nematode-3.jpg',
                discoveryYear: 1950
            }
        ].filter(item => {
            // 如果没有设置筛选条件，返回所有结果
            if (!filterData.morphology.bodyLength.min || !filterData.morphology.bodyLength.max ||
                !filterData.morphology.styletLength.min || !filterData.morphology.styletLength.max) {
                return true;
            }
            
            // 检查体长
            if (item.morphology.bodyLength) {
                const [min, max] = item.morphology.bodyLength.split('-').map(val => parseInt(val));
                if (filterData.morphology.bodyLength.min > max || filterData.morphology.bodyLength.max < min) {
                    return false;
                }
            }
            
            // 检查口针长度
            if (item.morphology.styletLength) {
                const [min, max] = item.morphology.styletLength.split('-').map(val => parseInt(val));
                if (filterData.morphology.styletLength.min > max || filterData.morphology.styletLength.max < min) {
                    return false;
                }
            }
            
            // 检查口针类型
            if (filterData.qualitative.styletShape && filterData.qualitative.styletShape !== 'all' && 
                item.qualitative.styletShape !== filterData.qualitative.styletShape) {
                return false;
            }
            
            // 检查食道类型
            if (filterData.qualitative.esophagusShape && filterData.qualitative.esophagusShape !== 'all' && 
                item.qualitative.esophagusShape !== filterData.qualitative.esophagusShape) {
                return false;
            }
            
            // 检查寄主植物
            if (filterData.hostPlants && filterData.hostPlants.length > 0) {
                // 检查是否至少有一个寄主植物匹配
                const hasMatchingPlant = filterData.hostPlants.some(plant => 
                    item.hostPlants.some(itemPlant => 
                        itemPlant.toLowerCase().includes(plant.toLowerCase())
                    )
                );
                
                if (!hasMatchingPlant) {
                    return false;
                }
            }
            
            // 通过所有筛选条件
            return true;
        });
    }
    
    // 辅助函数：显示结果
    function displayResults(results) {
        // 清空结果容器
        resultsContainer.innerHTML = '';
        
        // 如果没有结果，显示提示信息
        if (results.length === 0) {
            resultsContainer.innerHTML = '<div class="no-results"><i class="fas fa-filter"></i><h3>没有找到符合条件的线虫</h3><p>请尝试调整筛选条件后重新筛选。</p></div>';
            
            // 禁用分页控制
            document.getElementById('prev-page-btn').disabled = true;
            document.getElementById('next-page-btn').disabled = true;
            document.getElementById('current-page').textContent = '1';
            document.getElementById('total-pages').textContent = '1';
            return;
        }
        
        // 获取分页和排序设置
        const pageSize = document.getElementById('page-size-select').value;
        const sortMethod = document.getElementById('sort-select').value;
        const isListView = document.getElementById('list-view-btn').classList.contains('active');
        const currentPage = parseInt(document.getElementById('current-page').textContent) || 1;
        
        // 排序结果
        sortResults(results, sortMethod);
        
        // 创建结果网格
        const resultsGrid = document.createElement('div');
        resultsGrid.className = 'results-grid';
        if (isListView) {
            resultsGrid.classList.add('list-view');
        }
        
        // 分页处理
        let totalPages = 1;
        let displayResults = [...results];
        
        // 如果不是无限滚动模式，则进行分页处理
        if (pageSize !== 'infinite') {
            const pageSizeNum = parseInt(pageSize);
            totalPages = Math.ceil(results.length / pageSizeNum);
            const startIndex = (currentPage - 1) * pageSizeNum;
            const endIndex = Math.min(startIndex + pageSizeNum, results.length);
            displayResults = results.slice(startIndex, endIndex);
            
            // 更新分页信息
            document.getElementById('total-pages').textContent = totalPages;
            document.getElementById('current-page').textContent = currentPage;
            
            // 更新分页按钮状态
            document.getElementById('prev-page-btn').disabled = currentPage <= 1;
            document.getElementById('next-page-btn').disabled = currentPage >= totalPages;
        } else {
            // 无限滚动模式
            document.getElementById('prev-page-btn').disabled = true;
            document.getElementById('next-page-btn').disabled = true;
            document.getElementById('current-page').textContent = '1';
            document.getElementById('total-pages').textContent = '1';
        }
        
        // 遍历结果并创建结果卡片
        displayResults.forEach(result => {
            // 创建结果卡片
            const resultCard = document.createElement('div');
            resultCard.className = 'result-card';
            resultCard.innerHTML = `
                <div class="result-image">
                    <img src="${result.imageUrl || 'images/nematode-placeholder.jpg'}" alt="${result.name}" onerror="this.src='images/nematode-placeholder.jpg'">
                </div>
                <div class="result-info">
                    <h3 class="result-title">${result.name}</h3>
                    <p class="scientific-name">${result.scientificName}</p>
                    <div class="result-details">
                        <div class="detail-item">
                            <span class="detail-label">体长:</span>
                            <span class="detail-value">${result.morphology.bodyLength}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">口针长度:</span>
                            <span class="detail-value">${result.morphology.styletLength}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">口针类型:</span>
                            <span class="detail-value">${
                                result.qualitative.styletShape === 'stylet' ? '口针型' :
                                result.qualitative.styletShape === 'odontostyle' ? '齿针型' : '未知'
                            }</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">食道形状:</span>
                            <span class="detail-value">${
                                result.qualitative.pharynxShape === 'cylindrical' ? '圆柱型' :
                                result.qualitative.pharynxShape === 'muscular' ? '肌肉型' :
                                result.qualitative.pharynxShape === 'bulb' ? '球茎型' :
                                result.qualitative.pharynxShape === 'overlap' ? '重叠型' : '未知'
                            }</span>
                        </div>
                    </div>
                    <p class="result-summary">主要寄主植物: ${result.hostPlants.join(', ')}</p>
                    <a href="javascript:void(0)" class="view-detail-btn" data-nematode-id="${result.id}">
                        查看详情 <i class="fas fa-angle-right"></i>
                    </a>
                </div>
            `;
            
            // 点击卡片跳转到详情页
            resultCard.addEventListener('click', function(e) {
                // 如果点击的不是查看详情按钮，整个卡片都可跳转
                if (!e.target.closest('.view-detail-btn')) {
                    window.location.href = `nematode-detail.html?id=${result.id}`;
                }
            });
            
            // 添加到结果网格
            resultsGrid.appendChild(resultCard);
        });
        
        // 显示结果数量和排序方式提示
        const resultInfo = document.createElement('div');
        resultInfo.className = 'result-info-bar';
        resultInfo.innerHTML = `<span>共找到 <strong>${results.length}</strong> 个符合条件的线虫种类</span>`;
        
        // 添加到结果容器
        resultsContainer.appendChild(resultInfo);
        resultsContainer.appendChild(resultsGrid);
        
        // 为无限滚动模式添加监听器
        if (pageSize === 'infinite' && results.length > 20) {
            // 已加载的项目数
            let loadedItems = displayResults.length;
            
            // 添加无限滚动逻辑
            const scrollHandler = function() {
                const scrollHeight = resultsContainer.scrollHeight;
                const scrollTop = resultsContainer.scrollTop;
                const clientHeight = resultsContainer.clientHeight;
                
                // 当滚动到底部附近时加载更多
                if (scrollHeight - scrollTop - clientHeight < 200 && loadedItems < results.length) {
                    // 每次加载10个项目
                    const nextBatch = results.slice(loadedItems, loadedItems + 10);
                    loadedItems += nextBatch.length;
                    
                    // 将新项目添加到结果网格
                    nextBatch.forEach(result => {
                        // 创建结果卡片代码（同上）...
                        // 此处省略重复代码
                    });
                    
                    // 如果已加载所有项目，移除滚动监听器
                    if (loadedItems >= results.length) {
                        resultsContainer.removeEventListener('scroll', scrollHandler);
                    }
                }
            };
            
            // 添加滚动事件监听器
            resultsContainer.addEventListener('scroll', scrollHandler);
        }
    }
    
    /**
     * 根据指定方法对结果进行排序
     */
    function sortResults(results, method) {
        switch (method) {
            case 'discovery':
                // 按发现时间排序
                return results.sort((a, b) => a.discoveryYear - b.discoveryYear);
                
            case 'length':
                // 按体长排序（使用最大值）
                return results.sort((a, b) => {
                    const getMaxLength = item => {
                        if (!item.morphology.bodyLength) return 0;
                        const [min, max] = item.morphology.bodyLength.split('-').map(Number);
                        return max;
                    };
                    
                    return getMaxLength(a) - getMaxLength(b);
                });
                
            case 'taxonomy':
            default:
                // 按学名字母顺序排序
                return results.sort((a, b) => a.scientificName.localeCompare(b.scientificName));
        }
    }
    
    // 辅助函数：重置形态特征滑块
    function resetRangeSliders() {
        // 重置体长输入框
        document.getElementById('min-body-length').value = 0;
        document.getElementById('max-body-length').value = 10000;
        
        // 重置口针长度输入框
        document.getElementById('min-stylet-length').value = 0;
        document.getElementById('max-stylet-length').value = 5000;
        
        // 重置口针类型按钮
        document.querySelectorAll('.stylet-type-btn').forEach(btn => {
            btn.classList.remove('active');
        });
    }
    
    // 辅助函数：重置寄主植物选择
    function resetHostPlants() {
        // 清空选择的植物列表
        if (typeof selectedPlants !== 'undefined') {
            selectedPlants = [];
            
            // 重新创建占位符
            const hostPlantInput = document.getElementById('host-plant-input');
            hostPlantInput.innerHTML = '<span class="input-placeholder">点击选择寄主植物...</span>';
        }
    }
}

/**
 * 初始化结果展示区域控制
 * 设置视图切换、排序和分页功能
 */
function initResultsControls() {
    // 视图切换按钮
    const gridViewBtn = document.getElementById('grid-view-btn');
    const listViewBtn = document.getElementById('list-view-btn');
    
    // 排序选择器
    const sortSelect = document.getElementById('sort-select');
    
    // 分页控制
    const prevPageBtn = document.getElementById('prev-page-btn');
    const nextPageBtn = document.getElementById('next-page-btn');
    const pageSizeSelect = document.getElementById('page-size-select');
    
    // 当前页面和总页数
    let currentPage = 1;
    let totalPages = 1;
    
    // 最近的筛选结果缓存
    let lastFilterResults = [];
    
    // 视图切换事件
    gridViewBtn.addEventListener('click', function() {
        if (!this.classList.contains('active')) {
            this.classList.add('active');
            listViewBtn.classList.remove('active');
            
            // 更新视图
            const resultsGrid = document.querySelector('.results-grid');
            if (resultsGrid) {
                resultsGrid.classList.remove('list-view');
            }
        }
    });
    
    listViewBtn.addEventListener('click', function() {
        if (!this.classList.contains('active')) {
            this.classList.add('active');
            gridViewBtn.classList.remove('active');
            
            // 更新视图
            const resultsGrid = document.querySelector('.results-grid');
            if (resultsGrid) {
                resultsGrid.classList.add('list-view');
            }
        }
    });
    
    // 排序变化事件
    sortSelect.addEventListener('change', function() {
        if (lastFilterResults.length > 0) {
            // 重新排序并显示结果
            sortResults(lastFilterResults, this.value);
            displayResults(lastFilterResults);
        }
    });
    
    // 分页切换事件
    prevPageBtn.addEventListener('click', function() {
        if (!this.disabled && currentPage > 1) {
            currentPage--;
            document.getElementById('current-page').textContent = currentPage;
            
            if (lastFilterResults.length > 0) {
                displayResults(lastFilterResults);
            }
        }
    });
    
    nextPageBtn.addEventListener('click', function() {
        if (!this.disabled && currentPage < totalPages) {
            currentPage++;
            document.getElementById('current-page').textContent = currentPage;
            
            if (lastFilterResults.length > 0) {
                displayResults(lastFilterResults);
            }
        }
    });
    
    // 每页显示数量变化事件
    pageSizeSelect.addEventListener('change', function() {
        // 重置到第一页
        currentPage = 1;
        document.getElementById('current-page').textContent = currentPage;
        
        // 重新显示结果
        if (lastFilterResults.length > 0) {
            if (this.value === 'infinite') {
                // 无限滚动模式
                document.querySelector('.pagination').style.display = 'none';
            } else {
                document.querySelector('.pagination').style.display = 'flex';
            }
            
            displayResults(lastFilterResults);
        }
    });
    
    // 拦截筛选按钮点击，保存结果
    const originalFilterButtonClick = document.getElementById('filter-button').onclick;
    document.getElementById('filter-button').onclick = function() {
        const filterData = collectFilterData();
        
        // 显示加载状态
        resultsContainer.innerHTML = '<div class="loading"><i class="fas fa-spinner fa-spin"></i> 正在筛选结果...</div>';
        
        // 模拟API调用延迟
        setTimeout(() => {
            // 执行筛选
            lastFilterResults = performFilter(filterData);
            
            // 重置分页
            currentPage = 1;
            document.getElementById('current-page').textContent = currentPage;
            
            // 显示结果
            displayResults(lastFilterResults);
        }, 1000);
    };
    
    // 创建详情页HTML模板
    window.createDetailPage = function(nematodeId) {
        // 假设我们从之前的结果中找到对应ID的线虫
        const nematode = lastFilterResults.find(item => item.id == nematodeId);
        
        if (!nematode) {
            return `<div class="error-message">未找到ID为${nematodeId}的线虫信息</div>`;
        }
        
        // 详情页HTML模板
        return `
        <div class="nematode-detail-container">
            <!-- 左侧多媒体展示区 -->
            <div class="media-gallery">
                <h2>${nematode.name}</h2>
                <p class="scientific-name">${nematode.scientificName}</p>
                
                <div class="gallery-container">
                    <img src="${nematode.imageUrl}" alt="${nematode.name}" class="gallery-main-image" 
                         onerror="this.src='images/nematode-placeholder.jpg'">
                    <div class="gallery-controls">
                        <button class="gallery-control-btn prev-btn">
                            <i class="fas fa-chevron-left"></i>
                        </button>
                        <button class="gallery-control-btn next-btn">
                            <i class="fas fa-chevron-right"></i>
                        </button>
                    </div>
                </div>
                
                <div class="gallery-thumbnails">
                    <div class="gallery-thumbnail active">
                        <img src="${nematode.imageUrl}" alt="缩略图1" 
                             onerror="this.src='images/nematode-placeholder.jpg'">
                    </div>
                    <!-- 更多缩略图... -->
                </div>
                
                <div class="media-tools">
                    <button class="media-tool-btn">
                        <i class="fas fa-search-plus"></i> 放大
                    </button>
                    <button class="media-tool-btn">
                        <i class="fas fa-download"></i> 下载图片
                    </button>
                    <button class="media-tool-btn">
                        <i class="fas fa-share-alt"></i> 分享
                    </button>
                </div>
            </div>
            
            <!-- 右侧数据面板 -->
            <div class="data-panel">
                <div class="panel-section">
                    <h3>分类地位</h3>
                    <div class="taxonomy-tree">
                        <div class="taxonomy-level">
                            <span class="taxonomy-level-name">门：</span>
                            <span class="taxonomy-level-value">线虫门 (Nematoda)</span>
                        </div>
                        <div class="taxonomy-level">
                            <span class="taxonomy-level-name">纲：</span>
                            <span class="taxonomy-level-value">${
                                nematode.taxonomy.class === 'adenophorea' ? '腺咽纲 (Adenophorea)' :
                                nematode.taxonomy.class === 'secernentea' ? '分泌腺纲 (Secernentea)' : '未知'
                            }</span>
                        </div>
                        <div class="taxonomy-level">
                            <span class="taxonomy-level-name">目：</span>
                            <span class="taxonomy-level-value">${
                                nematode.taxonomy.order === 'tylenchida' ? '滑刃目 (Tylenchida)' :
                                nematode.taxonomy.order === 'dorylaimida' ? '鹭刃目 (Dorylaimida)' : 
                                nematode.taxonomy.order === 'enoplida' ? '须咽目 (Enoplida)' :
                                nematode.taxonomy.order === 'rhabditida' ? '杆咽目 (Rhabditida)' : '未知'
                            }</span>
                        </div>
                        <div class="taxonomy-level">
                            <span class="taxonomy-level-name">科：</span>
                            <span class="taxonomy-level-value">${
                                nematode.taxonomy.family === 'meloidogynidae' ? '根结线虫科 (Meloidogynidae)' :
                                nematode.taxonomy.family === 'heteroderidae' ? '异刃科 (Heteroderidae)' :
                                nematode.taxonomy.family === 'longidoridae' ? '长针科 (Longidoridae)' : '未知'
                            }</span>
                        </div>
                        <div class="taxonomy-level">
                            <span class="taxonomy-level-name">属：</span>
                            <span class="taxonomy-level-value">${
                                nematode.taxonomy.genus === 'meloidogyne' ? '根结线虫属 (Meloidogyne)' :
                                nematode.taxonomy.genus === 'heterodera' ? '异刃线虫属 (Heterodera)' :
                                nematode.taxonomy.genus === 'xiphinema' ? '剑线虫属 (Xiphinema)' : '未知'
                            }</span>
                        </div>
                        <div class="taxonomy-level">
                            <span class="taxonomy-level-name">种：</span>
                            <span class="taxonomy-level-value">${nematode.scientificName}</span>
                        </div>
                    </div>
                </div>
                
                <div class="panel-section">
                    <h3>形态测量数据</h3>
                    <table class="morphology-table">
                        <tr>
                            <th>特征</th>
                            <th>测量值</th>
                        </tr>
                        <tr>
                            <td>体长</td>
                            <td>${nematode.morphology.bodyLength}</td>
                        </tr>
                        <tr>
                            <td>口针长度</td>
                            <td>${nematode.morphology.styletLength}</td>
                        </tr>
                        <tr>
                            <td>食道类型</td>
                            <td>${nematode.morphology.pharynxType || '未知'}</td>
                        </tr>
                        <!-- 更多形态数据行... -->
                    </table>
                </div>
                
                <div class="panel-section">
                    <h3>寄主植物</h3>
                    <p>${nematode.hostPlants.join('、')}</p>
                </div>
                
                <div class="panel-section">
                    <h3>地理分布</h3>
                    <p>${nematode.distribution}</p>
                </div>
                
                <div class="panel-section">
                    <h3>文献引用</h3>
                    <div class="literature-citation">
                        Smith, J. P., & Johnson, A. B. (2018). ${nematode.name}的形态特征和寄生习性研究. <em>国际线虫学杂志</em>, 45(3), 112-128.
                        <a href="https://doi.org/10.1234/jnem.2018.45.3.112" class="doi-link" target="_blank">
                            <i class="fas fa-external-link-alt"></i> DOI: 10.1234/jnem.2018.45.3.112
                        </a>
                    </div>
                    <div class="literature-citation">
                        Wang, X. Y., & Li, Z. Q. (2020). ${nematode.name}的分子鉴定与系统发育分析. <em>植物病理学报</em>, 52(2), 89-107.
                        <a href="https://doi.org/10.5678/phyto.2020.52.2.89" class="doi-link" target="_blank">
                            <i class="fas fa-external-link-alt"></i> DOI: 10.5678/phyto.2020.52.2.89
                        </a>
                    </div>
                </div>
            </div>
        </div>
        `;
    };
}

/**
 * 实时反馈可能的筛选结果数量
 */
function updateResults() {
    const resultsCount = document.getElementById('results-count');
    
    // 检查是否有筛选条件被应用
    const someFiltersApplied = 
        document.getElementById('min-body-length').value !== '0' ||
        document.getElementById('max-body-length').value !== '10000' ||
        document.getElementById('min-stylet-length').value !== '0' ||
        document.getElementById('max-stylet-length').value !== '5000' ||
        document.querySelector('.stylet-type-btn.active') !== null ||
        document.querySelector('.esophagus-type-btn.active') !== null ||
        document.querySelectorAll('#host-plant-input .selected-item').length > 0;
    
    // 模拟API调用，预估结果数量
    let randomCount;
    if (someFiltersApplied) {
        // 根据应用的筛选条件多少，随机生成一个更小的数字
        const intensity = Math.random(); // 模拟筛选强度
        randomCount = Math.floor(Math.random() * 30) + 1; // 1-30之间的随机数
    } else {
        // 无筛选条件，返回较大的数字
        randomCount = Math.floor(Math.random() * 100) + 100; // 100-200之间的随机数
    }
    
    // 根据筛选条件设置预估数量
    if (someFiltersApplied) {
        // 如果应用了一些筛选条件，结果会少一些
        resultsCount.textContent = `预计 ${randomCount} 个结果`;
    } else {
        // 如果没有应用筛选条件，结果会很多
        resultsCount.textContent = `预计 ${randomCount}+ 个结果`;
    }
}

/**
 * 多语言支持
 * 根据当前语言设置更新页面文本
 */
function applyLanguage(lang) {
    const translations = {
        'en': {
            'pageTitle': 'Advanced Classification Identification',
            'pageDescription': 'Filter and identify nematodes based on morphological features and host plants to quickly locate target species.',
            'filterPanelTitle': 'Filter Conditions',
            'qualitativeTitle': 'Qualitative Features',
            'morphologyTitle': 'Morphological Features',
            'hostPlantsTitle': 'Host Plants',
            'applyFilterBtn': 'Apply Filters',
            'resetFilterBtn': 'Reset',
            'resultsTitle': 'Results Preview',
            'styletShapeLabel': 'Stylet Type',
            'bodyLengthLabel': 'Body Length',
            'styletLengthLabel': 'Stylet Length',
            'hostPlantsLabel': 'Host Plants',
            'hostPlantsPlaceholder': 'Click to select host plants...',
            'viewDetailBtn': 'View Details',
            'sortLabel': 'Sort by:',
            'sortTaxonomy': 'By Scientific Name',
            'sortDiscovery': 'By Discovery Year',
            'sortLength': 'By Body Length',
            'styletTypeTitle': 'Stylet Type Details',
            'styletTypeBtn': 'Stylet Type',
            'odontostyleTypeBtn': 'Odontostyle Type',
            'applyStyletFilter': 'Apply This Filter',
            'characteristicSpecies': 'Characteristic Species'
        },
        'cn': {
            'pageTitle': '高级分类鉴定',
            'pageDescription': '通过形态学特征和寄主植物信息进行线虫的筛选与鉴定，帮助您快速定位目标线虫种类。',
            'filterPanelTitle': '筛选条件',
            'qualitativeTitle': '质量形态特征筛选',
            'morphologyTitle': '数量形态特征筛选',
            'hostPlantsTitle': '寄主植物',
            'applyFilterBtn': '应用筛选',
            'resetFilterBtn': '重置',
            'resultsTitle': '结果预览',
            'styletShapeLabel': '口针类型',
            'bodyLengthLabel': '体长',
            'styletLengthLabel': '口针长度',
            'hostPlantsLabel': '寄主植物',
            'hostPlantsPlaceholder': '点击选择寄主植物...',
            'viewDetailBtn': '查看详情',
            'sortLabel': '排序方式：',
            'sortTaxonomy': '按学名',
            'sortDiscovery': '按发现时间',
            'sortLength': '按体长',
            'styletTypeTitle': '口针类型详情',
            'styletTypeBtn': '口针型',
            'odontostyleTypeBtn': '齿针型',
            'applyStyletFilter': '应用此筛选',
            'characteristicSpecies': '代表性物种'
        }
    };
    
    // 获取当前语言的翻译
    const text = translations[lang] || translations['cn'];
    
    // 更新页面文本
    for (const key in text) {
        const elements = document.querySelectorAll(`[data-i18n="${key}"]`);
        elements.forEach(el => {
            if (el.tagName === 'INPUT' && el.type === 'button') {
                el.value = text[key];
            } else {
                el.textContent = text[key];
            }
        });
    }
    
    console.log(`应用语言: ${lang}`);
}

// 添加语言改变事件监听
document.addEventListener('languageChanged', function(e) {
    const newLang = e.detail.language;
    applyLanguage(newLang);
});

/**
 * 初始化口针类型按钮
 * 设置点击事件和详情页面
 */
function initStyletButtons() {
    const styletButtons = document.querySelectorAll('.stylet-type-btn');
    const odontostyleModal = document.getElementById('stylet-detail-modal'); // 齿针型模态框
    const styletModal = document.getElementById('stylet-type-modal'); // 口针型模态框
    const odontostyleCloseModal = odontostyleModal.querySelector('.close-modal');
    const styletCloseModal = styletModal.querySelector('.close-modal');
    const applyFilterBtn1 = document.getElementById('apply-stylet-filter-1');
    const applyFilterBtn2 = document.getElementById('apply-stylet-filter-2');
    const applyStyletTypeFilterBtn = document.getElementById('apply-stylet-type-filter');
    
    // 定义口针类型详情数据
    const styletTypeData = {
        'stylet': {
            title: '口针型',
            description: '口针型是色矛纲小杆目下的线虫口器类型，通常由三个部分组成：锥体、基杆和基球。大多数口针型线虫的食性有两种：食植物型线虫和食菌物型线虫。',
            image1: 'images/stylet/Stylet.png',
            image1Caption: '口针形态结构示意图',
            image2: 'images/stylet/Chromadorea-Stylet.png',
            image2Caption: '口针型线虫头部示意图',
            // species: [
            //     '根结线虫 (Meloidogyne spp.)',
            //     '短体线虫 (Pratylenchus spp.)',
            //     '螺旋线虫 (Helicotylenchus spp.)'
            // ]
        },
        'odontostyle': {
            title: '齿针型',
            description: '齿针型是刺嘴纲三矛目和矛线目下的线虫口器类型，由齿针、齿舌和凸缘组成。齿针通常呈中空管状，前端开口，可用于穿刺和吸取食物。齿针型线虫多见于捕食型和杂食型线虫。',
            image1: 'images/stylet/Odontostylet.png',
            image1Caption: '齿针型结构示意图',
            image2: 'images/stylet/Enoplea-Odontostylet.png',
            image2Caption: '齿针型线虫头部示意图',
            image3: 'images/stylet/Odontostylet-Example1.png',
            image3Caption: '齿针型线虫示例1',
            image4: 'images/stylet/Odontostylet-Example2.png',
            image4Caption: '齿针型线虫示例2',
            // species: [
            //     '剑线虫 (Xiphinema spp.)',
            //     '针线虫 (Longidorus spp.)',
            //     '矛线虫 (Dorylaimus spp.)'
            // ]
        }
    };
    
    // 当前选中的口针类型
    let selectedStyletType = null;
    
    // 设置按钮点击事件
    styletButtons.forEach(button => {
        button.addEventListener('click', function() {
            const styletType = this.dataset.value;
            
            // 根据类型显示不同的详情模态框
            if (styletType === 'stylet') {
                showStyletTypeDetail(styletType); // 口针型
            } else if (styletType === 'odontostyle') {
                showOdontostyleDetail(styletType); // 齿针型
            }
        });
    });
    
    // 关闭模态框事件
    odontostyleCloseModal.addEventListener('click', function() {
        odontostyleModal.style.display = 'none';
    });
    
    styletCloseModal.addEventListener('click', function() {
        styletModal.style.display = 'none';
    });
    
    // 点击模态框外部关闭
    window.addEventListener('click', function(event) {
        if (event.target == odontostyleModal) {
            odontostyleModal.style.display = 'none';
        }
        if (event.target == styletModal) {
            styletModal.style.display = 'none';
        }
    });
    
    // 齿针型 - 第一个应用筛选按钮点击事件
    applyFilterBtn1.addEventListener('click', function() {
        if (selectedStyletType) {
            // 记录最后点击的按钮ID
            window.lastClickedStyletButton = 'apply-stylet-filter-1';
            applyStyletFilter(selectedStyletType);
        }
    });
    
    // 齿针型 - 第二个应用筛选按钮点击事件
    applyFilterBtn2.addEventListener('click', function() {
        if (selectedStyletType) {
            // 记录最后点击的按钮ID
            window.lastClickedStyletButton = 'apply-stylet-filter-2';
            applyStyletFilter(selectedStyletType);
        }
    });
    
    // 口针型 - 应用筛选按钮点击事件
    applyStyletTypeFilterBtn.addEventListener('click', function() {
        if (selectedStyletType) {
            // 记录最后点击的按钮ID
            window.lastClickedStyletButton = 'apply-stylet-type-filter';
            applyStyletFilter(selectedStyletType);
        }
    });
    
    // 应用筛选并关闭模态框
    function applyStyletFilter(styletType) {
        // 根据当前点击的按钮确定对应的分类地位
        let targetClass, targetOrder;
        
        if (window.lastClickedStyletButton === 'apply-stylet-type-filter') {
            // 口针型 - 设置为色矛纲 > 小杆目
            targetClass = 'chromadorea';
            targetOrder = 'rhabditida';
            
            // 如果与当前分类不同，清除另一种类型的选择
            if (currentTaxonomyClass !== targetClass || currentTaxonomyOrder !== targetOrder) {
                // 清除食道类型选择
                document.querySelectorAll('.esophagus-type-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                
                // 更新全局分类状态
                currentTaxonomyClass = targetClass;
                currentTaxonomyOrder = targetOrder;
            }
            
            // 设置分类地位（直接到目级别）
            if (window.setTaxonomyStatus) {
                window.setTaxonomyStatus(targetClass, targetOrder);
            }
        } else if (window.lastClickedStyletButton === 'apply-stylet-filter-1') {
            // 齿针型1 - 设置为刺嘴纲 > 矛线亚纲 > 矛线目 > 矛线亚目
            targetClass = 'enoplea';
            const targetSubclass = 'dorylaimia';
            targetOrder = 'dorylaimida';
            const targetSuborder = 'dorylaimina';
            
            // 如果与当前分类不同，清除另一种类型的选择
            if (currentTaxonomyClass !== targetClass || currentTaxonomyOrder !== targetOrder) {
                // 清除食道类型选择
                document.querySelectorAll('.esophagus-type-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                
                // 更新全局分类状态
                currentTaxonomyClass = targetClass;
                currentTaxonomyOrder = targetOrder;
            }
            
            // 设置分类地位（直接到亚目级别）
            if (window.setTaxonomyStatusToSuborder) {
                window.setTaxonomyStatusToSuborder(targetClass, targetSubclass, targetOrder, targetSuborder);
            }
        } else if (window.lastClickedStyletButton === 'apply-stylet-filter-2') {
            // 齿针型2 - 设置为刺嘴纲 > 刺嘴亚纲 > 三矛目 > 膜皮亚目
            targetClass = 'enoplea';
            const targetSubclass = 'enoplia';
            targetOrder = 'triplonchida';
            const targetSuborder = 'diphtherophorina';
            
            // 如果与当前分类不同，清除另一种类型的选择
            if (currentTaxonomyClass !== targetClass || currentTaxonomyOrder !== targetOrder) {
                // 清除食道类型选择
                document.querySelectorAll('.esophagus-type-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                
                // 更新全局分类状态
                currentTaxonomyClass = targetClass;
                currentTaxonomyOrder = targetOrder;
            }
            
            // 设置分类地位（直接到亚目级别）
            if (window.setTaxonomyStatusToSuborder) {
                window.setTaxonomyStatusToSuborder(targetClass, targetSubclass, targetOrder, targetSuborder);
            }
        }
        
        // 设置当前口针按钮的选中状态
        styletButtons.forEach(btn => {
            if (btn.dataset.value === styletType) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        // 关闭所有模态框
        odontostyleModal.style.display = 'none';
        styletModal.style.display = 'none';
        
        // 触发结果更新
        updateResults();
    }
    
    // 显示口针型详情（原始布局）
    function showStyletTypeDetail(styletType) {
        if (styletTypeData[styletType]) {
            const data = styletTypeData[styletType];
            
            // 设置当前选中的口针类型
            selectedStyletType = styletType;
            
            // 填充详情内容
            document.getElementById('stylet-type-title').textContent = data.title;
            document.getElementById('stylet-type-description').textContent = data.description;
            
            // 设置图片源和说明文字
            const imageIds = ['stylet-type-image-1', 'stylet-type-image-2'];
            const captionIds = ['stylet-type-image-1-caption', 'stylet-type-image-2-caption'];
            const defaultCaptions = ['口针形态结构示意图', '口针型线虫头部示意图'];
            
            for (let i = 0; i < 2; i++) {
                const imageKey = `image${i+1}`;
                const captionKey = `image${i+1}Caption`;
                
                // 设置图片源
                const image = document.getElementById(imageIds[i]);
                if (image) {
                    image.src = data[imageKey] || 'images/placeholder.jpg';
                }
            
            // 设置图片说明
                const caption = document.getElementById(captionIds[i]);
                if (caption) {
                    caption.textContent = data[captionKey] || defaultCaptions[i];
                }
            }
            
            // 显示模态框
            styletModal.style.display = 'flex';
        }
    }
    
    // 显示齿针型详情（新布局）
    function showOdontostyleDetail(styletType) {
        if (styletTypeData[styletType]) {
            const data = styletTypeData[styletType];
            
            // 设置当前选中的口针类型
            selectedStyletType = styletType;
            
            // 填充详情内容
            document.getElementById('stylet-detail-title').textContent = data.title;
            document.getElementById('stylet-description').textContent = data.description;
            
            // 设置图片源和说明文字
            const imageIds = ['stylet-image-1', 'stylet-image-2', 'stylet-image-3', 'stylet-image-4'];
            const captionIds = ['stylet-image-1-caption', 'stylet-image-2-caption', 'stylet-image-3-caption', 'stylet-image-4-caption'];
            const defaultCaptions = ['齿针型结构示意图', '齿针型线虫头部示意图', '齿针型线虫示例1', '齿针型线虫示例2'];
            
            for (let i = 0; i < 4; i++) {
                const imageKey = `image${i+1}`;
                const captionKey = `image${i+1}Caption`;
                
                // 设置图片源
                const image = document.getElementById(imageIds[i]);
                if (image) {
                    image.src = data[imageKey] || 'images/placeholder.jpg';
                }
                
                // 设置图片说明
                const caption = document.getElementById(captionIds[i]);
                if (caption) {
                    caption.textContent = data[captionKey] || defaultCaptions[i];
                }
            }
            
            // 显示模态框
            odontostyleModal.style.display = 'flex';
        }
    }
    
    // 检查口针类型选择状态，用于筛选
    window.getSelectedStyletType = function() {
        const activeButton = document.querySelector('.stylet-type-btn.active');
        return activeButton ? activeButton.dataset.value : null;
    };
}

/**
 * 初始化食道类型按钮
 * 设置点击事件和详情页面
 */
function initEsophagusButtons() {
    const esophagusButtons = document.querySelectorAll('.esophagus-type-btn');
    const esophagus1Modal = document.getElementById('esophagus-detail-modal'); // 食道型1模态框
    const esophagus2Modal = document.getElementById('esophagus2-detail-modal'); // 食道型2模态框
    const esophagus1CloseModal = esophagus1Modal.querySelector('.close-modal');
    const esophagus2CloseModal = esophagus2Modal.querySelector('.close-modal');
    const applyEsophagus1FilterBtn = document.getElementById('apply-esophagus-filter');
    const applyEsophagus2FilterBtn1 = document.getElementById('apply-esophagus2-filter-1');
    const applyEsophagus2FilterBtn2 = document.getElementById('apply-esophagus2-filter-2');
    
    // 定义食道类型详情数据
    const esophagusTypeData = {
        'esophagus1': {
            title: '食道型1',
            description: '食道型1的线虫由三部分组成：前体部、中体部和后体部，具有特殊的食道结构，其特点是食道前部肌肉发达，中部收缩，后部膨大形成泡状或球状。',
            image1: 'images/esophagus/Esophagus1.png',
            image1Caption: '小杆目线虫食道结构示意图',
            image2: 'images/esophagus/Esophagus1-Example.png',
            image2Caption: '小杆目线虫食道示例',
            // species: [
            //     '根结线虫 (Meloidogyne spp.)',
            //     '短体线虫 (Pratylenchus spp.)',
            //     '包囊线虫 (Heterodera spp.)'
            // ]
        },
        'esophagus2': {
            title: '食道型2',
            description: '食道型2的线虫由上下两部分构成，根据构成部分的形状不同分为两种，第一种上下两部分均为圆柱状且下半部分至少占全长的1/3，为矛线目线虫的食道类型；第二种食道类型上半部较窄，下半部为锥体状，整体近似梨形或锥体形状，为三矛目线虫的食道类型。',
            image1: 'images/esophagus/Esophagus2.png',
            image1Caption: '矛线目线虫食道结构示意图（引自James G. Baldwin）',
            image2: 'images/esophagus/Esophagus2-Example.png',
            image2Caption: '矛线目线虫食道示例',
            image3: 'images/esophagus/Esophagus2-Types1.png',
            image3Caption: '三矛目线虫食道结构示意图（引自James G. Baldwin）',
            image4: 'images/esophagus/Esophagus2-Types2.png',
            image4Caption: '三矛目线虫食道示例',
            // species: [
            //     '矛线虫 (Dorylaimus spp.)',
            //     '桦线虫 (Mononchus spp.)',
            //     '双喉线虫 (Diplogaster spp.)'
            // ]
        }
    };
    
    // 当前选中的食道类型
    let selectedEsophagusType = null;
    
    // 设置按钮点击事件
    esophagusButtons.forEach(button => {
        button.addEventListener('click', function() {
            const esophagusType = this.dataset.value;
            
            // 根据类型显示不同的详情模态框
            if (esophagusType === 'esophagus1') {
                showEsophagus1Detail(esophagusType); // 食道型1
            } else if (esophagusType === 'esophagus2') {
                showEsophagus2Detail(esophagusType); // 食道型2
            }
        });
    });
    
    // 关闭模态框事件
    esophagus1CloseModal.addEventListener('click', function() {
        esophagus1Modal.style.display = 'none';
    });
    
    esophagus2CloseModal.addEventListener('click', function() {
        esophagus2Modal.style.display = 'none';
    });
    
    // 点击模态框外部关闭
    window.addEventListener('click', function(event) {
        if (event.target == esophagus1Modal) {
            esophagus1Modal.style.display = 'none';
        }
        if (event.target == esophagus2Modal) {
            esophagus2Modal.style.display = 'none';
        }
    });
    
    // 食道型1 - 应用筛选按钮点击事件
    applyEsophagus1FilterBtn.addEventListener('click', function() {
        if (selectedEsophagusType) {
            // 记录最后点击的按钮ID
            window.lastClickedEsophagusButton = 'apply-esophagus-filter';
            applyEsophagusFilter(selectedEsophagusType);
        }
    });
    
    // 食道型2 - 第一个应用筛选按钮点击事件
    applyEsophagus2FilterBtn1.addEventListener('click', function() {
        if (selectedEsophagusType) {
            // 记录最后点击的按钮ID
            window.lastClickedEsophagusButton = 'apply-esophagus2-filter-1';
            applyEsophagusFilter(selectedEsophagusType);
        }
    });
    
    // 食道型2 - 第二个应用筛选按钮点击事件
    applyEsophagus2FilterBtn2.addEventListener('click', function() {
        if (selectedEsophagusType) {
            // 记录最后点击的按钮ID
            window.lastClickedEsophagusButton = 'apply-esophagus2-filter-2';
            applyEsophagusFilter(selectedEsophagusType);
        }
    });
    
    // 应用筛选并关闭模态框
    function applyEsophagusFilter(esophagusType) {
        // 根据当前点击的按钮确定对应的分类地位
        let targetClass, targetOrder;
        
        if (window.lastClickedEsophagusButton === 'apply-esophagus-filter') {
            // 食道型1 - 设置为色矛纲 > 小杆目
            targetClass = 'chromadorea';
            targetOrder = 'rhabditida';
            
            // 如果与当前分类不同，清除另一种类型的选择
            if (currentTaxonomyClass !== targetClass || currentTaxonomyOrder !== targetOrder) {
                // 清除口针类型选择
                document.querySelectorAll('.stylet-type-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                
                // 更新全局分类状态
                currentTaxonomyClass = targetClass;
                currentTaxonomyOrder = targetOrder;
            }
            
            // 设置分类地位（直接到目级别）
            if (window.setTaxonomyStatus) {
                window.setTaxonomyStatus(targetClass, targetOrder);
            }
        } else if (window.lastClickedEsophagusButton === 'apply-esophagus2-filter-1') {
            // 食道型2-1 - 设置为刺嘴纲 > 矛线亚纲 > 矛线目 > 矛线亚目
            targetClass = 'enoplea';
            const targetSubclass = 'dorylaimia';
            targetOrder = 'dorylaimida';
            const targetSuborder = 'dorylaimina';
            
            // 如果与当前分类不同，清除另一种类型的选择
            if (currentTaxonomyClass !== targetClass || currentTaxonomyOrder !== targetOrder) {
                // 清除口针类型选择
                document.querySelectorAll('.stylet-type-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                
                // 更新全局分类状态
                currentTaxonomyClass = targetClass;
                currentTaxonomyOrder = targetOrder;
            }
            
            // 设置分类地位（直接到亚目级别）
            if (window.setTaxonomyStatusToSuborder) {
                window.setTaxonomyStatusToSuborder(targetClass, targetSubclass, targetOrder, targetSuborder);
            }
        } else if (window.lastClickedEsophagusButton === 'apply-esophagus2-filter-2') {
            // 食道型2-2 - 设置为刺嘴纲 > 刺嘴亚纲 > 三矛目 > 膜皮亚目
            targetClass = 'enoplea';
            const targetSubclass = 'enoplia';
            targetOrder = 'triplonchida';
            const targetSuborder = 'diphtherophorina';
            
            // 如果与当前分类不同，清除另一种类型的选择
            if (currentTaxonomyClass !== targetClass || currentTaxonomyOrder !== targetOrder) {
                // 清除口针类型选择
                document.querySelectorAll('.stylet-type-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                
                // 更新全局分类状态
                currentTaxonomyClass = targetClass;
                currentTaxonomyOrder = targetOrder;
            }
            
            // 设置分类地位（直接到亚目级别）
            if (window.setTaxonomyStatusToSuborder) {
                window.setTaxonomyStatusToSuborder(targetClass, targetSubclass, targetOrder, targetSuborder);
            }
        }
        
        // 设置食道按钮的选中状态
        esophagusButtons.forEach(btn => {
            if (btn.dataset.value === esophagusType) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        // 关闭所有模态框
        esophagus1Modal.style.display = 'none';
        esophagus2Modal.style.display = 'none';
        
        // 触发结果更新
        updateResults();
    }
    
    // 显示食道型1详情（原始布局）
    function showEsophagus1Detail(esophagusType) {
        if (esophagusTypeData[esophagusType]) {
            const data = esophagusTypeData[esophagusType];
            
            // 设置当前选中的食道类型
            selectedEsophagusType = esophagusType;
            
            // 填充详情内容
            document.getElementById('esophagus-detail-title').textContent = data.title;
            document.getElementById('esophagus-description').textContent = data.description;
            
            // 设置图片源和说明文字
            const imageIds = ['esophagus-image-1', 'esophagus-image-2'];
            const captionIds = ['esophagus-image-1-caption', 'esophagus-image-2-caption'];
            const defaultCaptions = ['小杆目线虫食道结构示意图', '小杆目线虫食道示例'];
            
            for (let i = 0; i < 2; i++) {
                const imageKey = `image${i+1}`;
                const captionKey = `image${i+1}Caption`;
                
                // 设置图片源
                const image = document.getElementById(imageIds[i]);
                if (image) {
                    image.src = data[imageKey] || 'images/placeholder.jpg';
                }
                
                // 设置图片说明
                const caption = document.getElementById(captionIds[i]);
                if (caption) {
                    caption.textContent = data[captionKey] || defaultCaptions[i];
                }
            }
            
            // 显示模态框
            esophagus1Modal.style.display = 'flex';
        }
    }
    
    // 显示食道型2详情（新布局，与齿针型一致）
    function showEsophagus2Detail(esophagusType) {
        if (esophagusTypeData[esophagusType]) {
            const data = esophagusTypeData[esophagusType];
            
            // 设置当前选中的食道类型
            selectedEsophagusType = esophagusType;
            
            // 填充详情内容
            document.getElementById('esophagus2-detail-title').textContent = data.title;
            document.getElementById('esophagus2-description').textContent = data.description;
            
            // 设置图片源和说明文字
            const imageIds = ['esophagus2-image-1', 'esophagus2-image-2', 'esophagus2-image-3', 'esophagus2-image-4'];
            const captionIds = ['esophagus2-image-1-caption', 'esophagus2-image-2-caption', 'esophagus2-image-3-caption', 'esophagus2-image-4-caption'];
            
            for (let i = 0; i < 4; i++) {
                const imageKey = `image${i+1}`;
                const captionKey = `image${i+1}Caption`;
                
                // 设置图片源
                const image = document.getElementById(imageIds[i]);
                if (image) {
                    image.src = data[imageKey] || 'images/placeholder.jpg';
                }
                
                // 设置图片说明
                const caption = document.getElementById(captionIds[i]);
                if (caption) {
                    caption.textContent = data[captionKey] || `食道型2图片${i+1}`;
                }
            }
            
            // 显示模态框
            esophagus2Modal.style.display = 'flex';
        }
    }
    
    // 检查食道类型选择状态，用于筛选
    window.getSelectedEsophagusType = function() {
        const activeButton = document.querySelector('.esophagus-type-btn.active');
        return activeButton ? activeButton.dataset.value : null;
    };
}

// 分类地位指示器功能
function initTaxonomyStatusSelectors() {
    // 获取所有选择器元素
    const classSelector = document.getElementById('class-selector');
    const subclassSelector = document.getElementById('subclass-selector');
    const orderSelector = document.getElementById('order-selector');
    const suborderSelector = document.getElementById('suborder-selector');
    const familySelector = document.getElementById('family-selector');
    const genusSelector = document.getElementById('genus-selector');
    const taxonomyStatusTitle = document.querySelector('.taxonomy-status-title');
    
    // 添加一个分类路径提示元素
    const taxonomyPathElement = document.createElement('span');
    taxonomyPathElement.className = 'taxonomy-path-indicator';
    taxonomyStatusTitle.appendChild(taxonomyPathElement);
    
    // 分类学数据（更新包含亚纲和亚目）
    const taxonomyData = {
        "chromadorea": {
            name: "色矛纲",
            english_name: "Chromadorea",
            subclasses: {
                "chromadoria": {
                    name: "色矛亚纲",
                    english_name: "Chromadoria",
                    orders: {
                        "rhabditida": {
                            name: "小杆目",
                            english_name: "Rhabditida",
                            suborders: {
                                "tylenchina": {
                                    name: "垫刃亚目",
                                    english_name: "Tylenchina",
                                    families: {
                                        "tylenchidae": {
                                            name: "垫刃科",
                                            english_name: "Tylenchidae",
                                            genera: [
                                                { name: "真滑刃属", english_name: "Aphelenchus" },
                                                { name: "滑刃属", english_name: "Aphelenchoides" },
                                                { name: "圆柱滑刃属", english_name: "Cylindrocorypus" }
                                            ]
                                        },
                                        "dolichodoridae": {
                                            name: "锥科",
                                            english_name: "Dolichodoridae",
                                            genera: [
                                                { name: "锥线虫属", english_name: "Dolichodorus" },
                                                { name: "须线虫属", english_name: "Belonolaimus" },
                                                { name: "根锥属", english_name: "Neodolichodorus" }
                                            ]
                                        },
                                        "hoplolaimidae": {
                                            name: "纽带科",
                                            english_name: "Hoplolaimidae",
                                            genera: [
                                                { name: "纽带属", english_name: "Hoplolaimus" },
                                                { name: "螺旋属", english_name: "Helicotylenchus" },
                                                { name: "希氏属", english_name: "Scutellonema" }
                                            ]
                                        },
                                        "meloidogynidae": {
                                            name: "根结科",
                                            english_name: "Meloidogynidae",
                                            genera: [
                                                { name: "根结属", english_name: "Meloidogyne" },
                                                { name: "小根结属", english_name: "Meloinema" }
                                            ]
                                        },
                                        "pratylenchidae": {
                                            name: "短体科",
                                            english_name: "Pratylenchidae",
                                            genera: [
                                                { name: "短体属", english_name: "Pratylenchus" },
                                                { name: "穿孔属", english_name: "Radopholus" },
                                                { name: "伤害属", english_name: "Pratylenchoides" }
                                            ]
                                        },
                                        "criconematidae": {
                                            name: "环科",
                                            english_name: "Criconematidae",
                                            genera: [
                                                { name: "环属", english_name: "Criconema" },
                                                { name: "球囊属", english_name: "Hemicriconemoides" },
                                                { name: "盘线属", english_name: "Discocriconemella" }
                                            ]
                                        },
                                        "hemicycliphoridae": {
                                            name: "鞘线科",
                                            english_name: "Hemicycliphoridae",
                                            genera: [
                                                { name: "鞘线属", english_name: "Hemicycliophora" },
                                                { name: "半鞘属", english_name: "Hemicriconemoides" }
                                            ]
                                        },
                                        "tylenchulidae": {
                                            name: "半穿刺科",
                                            english_name: "Tylenchulidae",
                                            genera: [
                                                { name: "半穿刺属", english_name: "Tylenchulus" },
                                                { name: "柑橘属", english_name: "Citrus" },
                                                { name: "芋属", english_name: "Colocasia" }
                                            ]
                                        },
                                        "anguinidae": {
                                            name: "粒线虫科",
                                            english_name: "Anguinidae",
                                            genera: [
                                                { name: "粒线虫属", english_name: "Anguina" },
                                                { name: "草原属", english_name: "Ditylenchus" },
                                                { name: "籽囊属", english_name: "Heteroanguina" }
                                            ]
                                        },
                                        "aphelenchidae": {
                                            name: "真滑刃科",
                                            english_name: "Aphelenchidae",
                                            genera: [
                                                { name: "真滑刃属", english_name: "Aphelenchus" },
                                                { name: "木滑刃属", english_name: "Bursaphelenchus" }
                                            ]
                                        },
                                        "aphelenchoididae": {
                                            name: "滑刃科",
                                            english_name: "Aphelenchoididae",
                                            genera: [
                                                { name: "滑刃属", english_name: "Aphelenchoides" },
                                                { name: "木材滑刃属", english_name: "Bursaphelenchus" },
                                                { name: "芽滑刃属", english_name: "Rhadinaphelenchus" }
                                            ]
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        },
        "enoplea": {
            name: "刺嘴纲",
            english_name: "Enoplea",
            subclasses: {
                "dorylaimia": {
                    name: "矛线亚纲",
                    english_name: "Dorylaimia",
                    orders: {
                        "dorylaimida": {
                            name: "矛线目",
                            english_name: "Dorylaimida",
                            suborders: {
                                "dorylaimina": {
                                    name: "矛线亚目",
                                    english_name: "Dorylaimina",
                                    families: {
                                        "longidoridae": {
                                            name: "长针科",
                                            english_name: "Longidoridae",
                                            genera: [
                                                { name: "长针属", english_name: "Longidorus" },
                                                { name: "剑属", english_name: "Xiphinema" },
                                                { name: "针属", english_name: "Paralongidorus" },
                                                { name: "假刺属", english_name: "Paraxiphidorus" }
                                            ]
                                        }
                                    }
                                }
                            }
                        }
                    }
                },
                "enoplia": {
                    name: "刺嘴亚纲",
                    english_name: "Enoplia",
                    orders: {
                        "triplonchida": {
                            name: "三矛目",
                            english_name: "Triplonchida",
                            suborders: {
                                "diphtherophorina": {
                                    name: "膜皮亚目",
                                    english_name: "Diphtherophorina",
                                    families: {
                                        "trichodoridae": {
                                            name: "毛刺科",
                                            english_name: "Trichodoridae",
                                            genera: [
                                                { name: "毛刺属", english_name: "Trichodorus" },
                                                { name: "孔刺属", english_name: "Paratrichodorus" },
                                                { name: "假刺属", english_name: "Monotrichodorus" }
                                            ]
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    };
    
    // 导出taxonomyData为全局可用
    window.taxonomyData = taxonomyData;
    
    // 导出设置分类地位的函数为全局可用（定位到目级别）
    window.setTaxonomyStatus = function(classValue, orderValue) {
        if (!classValue || !taxonomyData[classValue]) return;
        
        // 设置纲级别
        classSelector.value = classValue;
        
        // 更新亚纲选择器选项
        updateSubclassOptions(classValue);
        
        // 设置目级别（如果提供）
        if (orderValue && taxonomyData[classValue].orders && taxonomyData[classValue].orders[orderValue]) {
            // 找到相应亚纲并设置
            let subclassFound = false;
            for (const subclassKey in taxonomyData[classValue].subclasses) {
                const subclass = taxonomyData[classValue].subclasses[subclassKey];
                if (subclass.orders && subclass.orders[orderValue]) {
                    subclassSelector.value = subclassKey;
                    updateOrderOptions(classValue, subclassKey);
                    orderSelector.value = orderValue;
                    updateSuborderOptions(classValue, subclassKey, orderValue);
                    subclassFound = true;
                    break;
                }
            }
            
            if (!subclassFound) {
                updateOrderOptions(classValue, subclassSelector.value);
            }
        }
        
        // 更新路径指示器
        updateTaxonomyPathIndicator();
    };
    
    // 导出设置分类地位的函数（直接定位到亚目级别）
    window.setTaxonomyStatusToSuborder = function(classValue, subclassValue, orderValue, suborderValue) {
        if (!classValue || !taxonomyData[classValue] || 
            !subclassValue || !taxonomyData[classValue].subclasses[subclassValue] ||
            !orderValue || !taxonomyData[classValue].subclasses[subclassValue].orders[orderValue] ||
            !suborderValue || !taxonomyData[classValue].subclasses[subclassValue].orders[orderValue].suborders[suborderValue]) {
            return;
        }
        
        // 设置纲级别
        classSelector.value = classValue;
        
        // 更新亚纲选择器选项并设置值
        updateSubclassOptions(classValue);
        subclassSelector.value = subclassValue;
        
        // 更新目选择器选项并设置值
        updateOrderOptions(classValue, subclassValue);
        orderSelector.value = orderValue;
        
        // 更新亚目选择器选项并设置值
        updateSuborderOptions(classValue, subclassValue, orderValue);
        suborderSelector.value = suborderValue;
        
        // 更新科选择器选项
        updateFamilyOptions(classValue, subclassValue, orderValue, suborderValue);
        
        // 更新路径指示器
        updateTaxonomyPathIndicator();
    };
    
    // 更新分类路径指示器
    function updateTaxonomyPathIndicator() {
        let path = '';
        let hasSelection = false;
        
        if (classSelector.value) {
            path += classSelector.options[classSelector.selectedIndex].text;
            hasSelection = true;
            
            if (subclassSelector.value) {
                path += ' > ' + subclassSelector.options[subclassSelector.selectedIndex].text;
                
                if (orderSelector.value) {
                    path += ' > ' + orderSelector.options[orderSelector.selectedIndex].text;
                    
                    if (suborderSelector.value) {
                        path += ' > ' + suborderSelector.options[suborderSelector.selectedIndex].text;
                        
                        if (familySelector.value) {
                            path += ' > ' + familySelector.options[familySelector.selectedIndex].text;
                            
                            if (genusSelector.value) {
                                path += ' > ' + genusSelector.options[genusSelector.selectedIndex].text;
                            }
                        }
                    }
                }
            }
        }
        
        taxonomyPathElement.textContent = hasSelection ? ': ' + path : '';
        taxonomyPathElement.style.display = hasSelection ? 'inline' : 'none';
    }
    
    // 更新亚纲选择器的选项
    function updateSubclassOptions(selectedClass) {
        // 清空已有选项
        subclassSelector.innerHTML = '<option value="">请选择亚纲</option>';
        orderSelector.innerHTML = '<option value="">请选择目</option>';
        suborderSelector.innerHTML = '<option value="">请选择亚目</option>';
        familySelector.innerHTML = '<option value="">请选择科</option>';
        genusSelector.innerHTML = '<option value="">请选择属</option>';
        
        if (!selectedClass || !taxonomyData[selectedClass]) return;
        
        // 添加新选项
        const subclasses = taxonomyData[selectedClass].subclasses;
        const subclassKeys = Object.keys(subclasses);
        
        for (const subclassKey of subclassKeys) {
            const subclassOption = document.createElement('option');
            subclassOption.value = subclassKey;
            subclassOption.textContent = subclasses[subclassKey].name + ` (${subclasses[subclassKey].english_name})`;
            subclassSelector.appendChild(subclassOption);
        }
        
        // 如果只有一个选项，自动选中
        if (subclassKeys.length === 1) {
            subclassSelector.value = subclassKeys[0];
            // 添加单一选项样式
            subclassSelector.classList.add('single-option');
            // 自动更新下一级
            updateOrderOptions(selectedClass, subclassKeys[0]);
        } else {
            // 移除单一选项样式（如果存在）
            subclassSelector.classList.remove('single-option');
            // 更新路径指示器
            updateTaxonomyPathIndicator();
        }
    }
    
    // 更新目选择器的选项
    function updateOrderOptions(selectedClass, selectedSubclass) {
        // 清空已有选项
        orderSelector.innerHTML = '<option value="">请选择目</option>';
        suborderSelector.innerHTML = '<option value="">请选择亚目</option>';
        familySelector.innerHTML = '<option value="">请选择科</option>';
        genusSelector.innerHTML = '<option value="">请选择属</option>';
        
        if (!selectedClass || !selectedSubclass || 
            !taxonomyData[selectedClass] || 
            !taxonomyData[selectedClass].subclasses[selectedSubclass]) return;
        
        // 添加新选项
        const orders = taxonomyData[selectedClass].subclasses[selectedSubclass].orders;
        const orderKeys = Object.keys(orders);
        
        for (const orderKey of orderKeys) {
            const orderOption = document.createElement('option');
            orderOption.value = orderKey;
            orderOption.textContent = orders[orderKey].name + ` (${orders[orderKey].english_name})`;
            orderSelector.appendChild(orderOption);
        }
        
        // 如果只有一个选项，自动选中
        if (orderKeys.length === 1) {
            orderSelector.value = orderKeys[0];
            // 添加单一选项样式
            orderSelector.classList.add('single-option');
            // 自动更新下一级
            updateSuborderOptions(selectedClass, selectedSubclass, orderKeys[0]);
        } else {
            // 移除单一选项样式（如果存在）
            orderSelector.classList.remove('single-option');
            // 更新路径指示器
            updateTaxonomyPathIndicator();
        }
    }
    
    // 更新亚目选择器的选项
    function updateSuborderOptions(selectedClass, selectedSubclass, selectedOrder) {
        // 清空已有选项
        suborderSelector.innerHTML = '<option value="">请选择亚目</option>';
        familySelector.innerHTML = '<option value="">请选择科</option>';
        genusSelector.innerHTML = '<option value="">请选择属</option>';
        
        if (!selectedClass || !selectedSubclass || !selectedOrder || 
            !taxonomyData[selectedClass] || 
            !taxonomyData[selectedClass].subclasses[selectedSubclass] || 
            !taxonomyData[selectedClass].subclasses[selectedSubclass].orders[selectedOrder]) return;
        
        // 添加新选项
        const suborders = taxonomyData[selectedClass].subclasses[selectedSubclass].orders[selectedOrder].suborders;
        const suborderKeys = Object.keys(suborders);
        
        for (const suborderKey of suborderKeys) {
            const suborderOption = document.createElement('option');
            suborderOption.value = suborderKey;
            suborderOption.textContent = suborders[suborderKey].name + ` (${suborders[suborderKey].english_name})`;
            suborderSelector.appendChild(suborderOption);
        }
        
        // 如果只有一个选项，自动选中
        if (suborderKeys.length === 1) {
            suborderSelector.value = suborderKeys[0];
            // 添加单一选项样式
            suborderSelector.classList.add('single-option');
            // 自动更新下一级
            updateFamilyOptions(selectedClass, selectedSubclass, selectedOrder, suborderKeys[0]);
        } else {
            // 移除单一选项样式（如果存在）
            suborderSelector.classList.remove('single-option');
            // 更新路径指示器
            updateTaxonomyPathIndicator();
        }
    }
    
    // 更新科选择器的选项
    function updateFamilyOptions(selectedClass, selectedSubclass, selectedOrder, selectedSuborder) {
        // 清空已有选项
        familySelector.innerHTML = '<option value="">请选择科</option>';
        genusSelector.innerHTML = '<option value="">请选择属</option>';
        
        if (!selectedClass || !selectedSubclass || !selectedOrder || !selectedSuborder || 
            !taxonomyData[selectedClass] || 
            !taxonomyData[selectedClass].subclasses[selectedSubclass] || 
            !taxonomyData[selectedClass].subclasses[selectedSubclass].orders[selectedOrder] ||
            !taxonomyData[selectedClass].subclasses[selectedSubclass].orders[selectedOrder].suborders[selectedSuborder]) return;
        
        // 添加新选项
        const families = taxonomyData[selectedClass].subclasses[selectedSubclass].orders[selectedOrder].suborders[selectedSuborder].families;
        const familyKeys = Object.keys(families);
        
        for (const familyKey of familyKeys) {
            const familyOption = document.createElement('option');
            familyOption.value = familyKey;
            familyOption.textContent = families[familyKey].name + ` (${families[familyKey].english_name})`;
            familySelector.appendChild(familyOption);
        }
        
        // 如果只有一个选项，自动选中
        if (familyKeys.length === 1) {
            familySelector.value = familyKeys[0];
            // 添加单一选项样式
            familySelector.classList.add('single-option');
            // 自动更新下一级
            updateGenusOptions(selectedClass, selectedSubclass, selectedOrder, selectedSuborder, familyKeys[0]);
        } else {
            // 移除单一选项样式（如果存在）
            familySelector.classList.remove('single-option');
            // 更新路径指示器
            updateTaxonomyPathIndicator();
        }
    }
    
    // 更新属选择器的选项
    function updateGenusOptions(selectedClass, selectedSubclass, selectedOrder, selectedSuborder, selectedFamily) {
        // 清空已有选项
        genusSelector.innerHTML = '<option value="">请选择属</option>';
        
        if (!selectedClass || !selectedSubclass || !selectedOrder || !selectedSuborder || !selectedFamily || 
            !taxonomyData[selectedClass] || 
            !taxonomyData[selectedClass].subclasses[selectedSubclass] || 
            !taxonomyData[selectedClass].subclasses[selectedSubclass].orders[selectedOrder] || 
            !taxonomyData[selectedClass].subclasses[selectedSubclass].orders[selectedOrder].suborders[selectedSuborder] ||
            !taxonomyData[selectedClass].subclasses[selectedSubclass].orders[selectedOrder].suborders[selectedSuborder].families[selectedFamily]) return;
        
        // 添加新选项
        const genera = taxonomyData[selectedClass].subclasses[selectedSubclass].orders[selectedOrder].suborders[selectedSuborder].families[selectedFamily].genera;
        
        // 属级别改为使用对象数组
        for (let i = 0; i < genera.length; i++) {
            const genusOption = document.createElement('option');
            genusOption.value = genera[i].name;
            genusOption.textContent = genera[i].name + ` (${genera[i].english_name})`;
            genusSelector.appendChild(genusOption);
        }
        
        // 如果只有一个选项，自动选中
        if (genera.length === 1) {
            genusSelector.value = genera[0].name;
            // 添加单一选项样式
            genusSelector.classList.add('single-option');
        } else {
            // 移除单一选项样式（如果存在）
            genusSelector.classList.remove('single-option');
        }
        
        // 更新路径指示器
        updateTaxonomyPathIndicator();
    }
    
    // 绑定事件监听器
    classSelector.addEventListener('change', function() {
        updateSubclassOptions(this.value);
    });
    
    subclassSelector.addEventListener('change', function() {
        updateOrderOptions(classSelector.value, this.value);
    });
    
    orderSelector.addEventListener('change', function() {
        updateSuborderOptions(classSelector.value, subclassSelector.value, this.value);
    });
    
    suborderSelector.addEventListener('change', function() {
        updateFamilyOptions(classSelector.value, subclassSelector.value, orderSelector.value, this.value);
    });
    
    familySelector.addEventListener('change', function() {
        updateGenusOptions(classSelector.value, subclassSelector.value, orderSelector.value, suborderSelector.value, this.value);
    });
    
    genusSelector.addEventListener('change', function() {
        updateTaxonomyPathIndicator();
    });
}

// 初始化多选下拉菜单
function initMultiSelectDropdowns() {
    const hostPlantInput = document.getElementById('host-plant-input');
    const hostPlantDropdown = document.getElementById('host-plant-dropdown');
    const hostPlantSearch = document.getElementById('host-plant-search');
    const hostPlantOptions = hostPlantDropdown.querySelectorAll('.multi-select-option');
    
    let selectedPlants = [];
    
    // 打开/关闭下拉菜单
    hostPlantInput.addEventListener('click', function(e) {
        e.stopPropagation();
        hostPlantDropdown.style.display = hostPlantDropdown.style.display === 'block' ? 'none' : 'block';
        if (hostPlantDropdown.style.display === 'block') {
            hostPlantSearch.focus();
        }
    });
    
    // 搜索功能
    hostPlantSearch.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        
        hostPlantOptions.forEach(option => {
            const text = option.textContent.toLowerCase();
            if (text.includes(searchTerm)) {
                option.style.display = 'block';
            } else {
                option.style.display = 'none';
            }
        });
    });
    
    // 选择选项
    hostPlantOptions.forEach(option => {
        option.addEventListener('click', function(e) {
            e.stopPropagation();
            const value = this.getAttribute('data-value');
            const text = this.textContent;
            
            if (!selectedPlants.includes(value)) {
                selectedPlants.push(value);
                addSelectedPlant(value, text);
            }
            
            hostPlantDropdown.style.display = 'none';
            updatePlaceholder();
        });
    });
    
    // 添加已选择的植物
    function addSelectedPlant(value, text) {
        const item = document.createElement('div');
        item.className = 'selected-item';
        item.setAttribute('data-value', value);
        item.innerHTML = text + ' <i class="fas fa-times"></i>';
        
        const removeIcon = item.querySelector('i');
        removeIcon.addEventListener('click', function(e) {
            e.stopPropagation();
            item.remove();
            selectedPlants = selectedPlants.filter(plant => plant !== value);
            updatePlaceholder();
        });
        
        // 如果有placeholder，先移除
        const placeholder = hostPlantInput.querySelector('.input-placeholder');
        if (placeholder) {
            placeholder.remove();
        }
        
        hostPlantInput.appendChild(item);
    }
    
    // 更新placeholder
    function updatePlaceholder() {
        if (selectedPlants.length === 0) {
            const placeholder = document.createElement('span');
            placeholder.className = 'input-placeholder';
            placeholder.textContent = '点击选择寄主植物...';
            hostPlantInput.appendChild(placeholder);
        }
    }
    
    // 点击页面其他地方关闭下拉菜单
    document.addEventListener('click', function(e) {
        if (!hostPlantInput.contains(e.target) && !hostPlantDropdown.contains(e.target)) {
            hostPlantDropdown.style.display = 'none';
        }
    });
}

// 初始化视图切换功能
function initViewToggle() {
    const gridViewBtn = document.getElementById('grid-view-btn');
    const listViewBtn = document.getElementById('list-view-btn');
    const resultsContainer = document.getElementById('results-container');
    
    // 默认为网格视图
    resultsContainer.classList.add('results-grid');
    
    gridViewBtn.addEventListener('click', function() {
        resultsContainer.classList.remove('list-view');
        gridViewBtn.classList.add('active');
        listViewBtn.classList.remove('active');
    });
    
    listViewBtn.addEventListener('click', function() {
        resultsContainer.classList.add('list-view');
        listViewBtn.classList.add('active');
        gridViewBtn.classList.remove('active');
    });
}

// 重置筛选条件
function resetFilters() {
    // 重置口针类型选择
    document.querySelectorAll('.stylet-type-btn').forEach(btn => btn.classList.remove('active'));
    
    // 重置食道类型选择
    document.querySelectorAll('.esophagus-type-btn').forEach(btn => btn.classList.remove('active'));
    
    // 重置数值输入
    document.getElementById('min-body-length').value = '0';
    document.getElementById('max-body-length').value = '10000';
    document.getElementById('min-stylet-length').value = '0';
    document.getElementById('max-stylet-length').value = '5000';
    
    // 重置寄主植物选择
    const hostPlantInput = document.getElementById('host-plant-input');
    hostPlantInput.innerHTML = '<span class="input-placeholder">点击选择寄主植物...</span>';
    
    // 重置分类地位指示器
    document.getElementById('class-selector').value = '';
    document.getElementById('order-selector').innerHTML = '<option value="">请选择目</option>';
    document.getElementById('family-selector').innerHTML = '<option value="">请选择科</option>';
    document.getElementById('genus-selector').innerHTML = '<option value="">请选择属</option>';
    
    // 移除单一选项样式
    document.getElementById('order-selector').classList.remove('single-option');
    document.getElementById('family-selector').classList.remove('single-option');
    document.getElementById('genus-selector').classList.remove('single-option');
    
    // 重置分类路径指示器
    const taxonomyPathElement = document.querySelector('.taxonomy-path-indicator');
    if (taxonomyPathElement) {
        taxonomyPathElement.textContent = '';
        taxonomyPathElement.style.display = 'none';
    }
    
    // 通知用户
    alert('所有筛选条件已重置');
}

// 应用筛选条件
function applyFilters() {
    const minBodyLength = document.getElementById('min-body-length').value;
    const maxBodyLength = document.getElementById('max-body-length').value;
    const minStyletLength = document.getElementById('min-stylet-length').value;
    const maxStyletLength = document.getElementById('max-stylet-length').value;
    
    const activeStyletBtn = document.querySelector('.stylet-type-btn.active');
    const styletType = activeStyletBtn ? activeStyletBtn.getAttribute('data-value') : null;
    
    const selectedPlants = Array.from(document.querySelectorAll('#host-plant-input .selected-item')).map(item => item.getAttribute('data-value'));
    
    // 获取分类地位指示器的值
    const classSelector = document.getElementById('class-selector');
    const orderSelector = document.getElementById('order-selector');
    const familySelector = document.getElementById('family-selector');
    const genusSelector = document.getElementById('genus-selector');
    
    const classValue = classSelector.value;
    const orderValue = orderSelector.value;
    const familyValue = familySelector.value;
    const genusValue = genusSelector.value;
    
    // 构建分类学筛选条件
    let taxonomyFilterText = '';
    if (classValue) {
        taxonomyFilterText += classSelector.options[classSelector.selectedIndex].text;
        
        if (orderValue) {
            taxonomyFilterText += ' > ' + orderSelector.options[orderSelector.selectedIndex].text;
            
            if (familyValue) {
                taxonomyFilterText += ' > ' + familySelector.options[familySelector.selectedIndex].text;
                
                if (genusValue) {
                    taxonomyFilterText += ' > ' + genusSelector.options[genusSelector.selectedIndex].text;
                }
            }
        }
    }
    
    // 模拟筛选逻辑
    console.log('应用筛选条件:', {
        bodyLength: [minBodyLength, maxBodyLength],
        styletLength: [minStyletLength, maxStyletLength],
        styletType: styletType,
        hostPlants: selectedPlants,
        taxonomy: {
            class: classValue,
            order: orderValue,
            family: familyValue,
            genus: genusValue,
            displayText: taxonomyFilterText
        }
    });
    
    // 这里通常会发送请求到后端API获取筛选结果
    // 现在我们模拟一个加载状态
    const resultsContainer = document.getElementById('results-container');
    resultsContainer.innerHTML = '<div class="loading-results"><i class="fas fa-spinner fa-spin"></i><p>正在加载筛选结果...</p></div>';
    
    // 模拟一个延迟来显示结果
    setTimeout(() => {
        // 假设我们有一些模拟数据
        const resultsCount = Math.floor(Math.random() * 100) + 1;
        document.getElementById('results-count').textContent = `${resultsCount} 个结果`;
        
        // 如果没有结果
        if (resultsCount === 0) {
            resultsContainer.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-filter"></i>
                    <h3>未找到匹配结果</h3>
                    <p>请尝试调整筛选条件后再次搜索。</p>
                </div>
            `;
            return;
        }
        
        // 如果有结果，生成结果卡片
        let resultsHTML = '';
        
        for (let i = 0; i < Math.min(resultsCount, 20); i++) {
            // 根据分类选择生成适当的分类信息
            let taxonomyInfo = '';
            if (classValue) {
                const className = classSelector.options[classSelector.selectedIndex].text;
                taxonomyInfo = className;
                
                if (orderValue) {
                    const orderName = orderSelector.options[orderSelector.selectedIndex].text;
                    taxonomyInfo += ' > ' + orderName;
                    
                    if (familyValue) {
                        const familyName = familySelector.options[familySelector.selectedIndex].text;
                        taxonomyInfo += ' > ' + familyName;
                        
                        if (genusValue) {
                            taxonomyInfo += ' > ' + genusValue;
                        }
                    }
                }
            }
            
            resultsHTML += `
                <div class="result-card">
                    <div class="result-image">
                        <img src="https://via.placeholder.com/300x180?text=线虫图像${i+1}" alt="线虫图像">
                    </div>
                    <div class="result-info">
                        <h3 class="result-title">线虫样本 #${i+1}</h3>
                        <p class="scientific-name">学名示例 sp.</p>
                        ${taxonomyInfo ? `<p class="taxonomy-info">${taxonomyInfo}</p>` : ''}
                        <div class="result-details">
                            <div class="detail-item">
                                <span class="detail-label">体长:</span>
                                <span class="detail-value">${Math.floor(Math.random() * 5000) + 500}μm</span>
                            </div>
                            <div class="detail-item">
                                <span class="detail-label">口针长:</span>
                                <span class="detail-value">${Math.floor(Math.random() * 200) + 10}μm</span>
                            </div>
                            <div class="detail-item">
                                <span class="detail-label">寄主:</span>
                                <span class="detail-value">示例植物</span>
                            </div>
                            <div class="detail-item">
                                <span class="detail-label">发现时间:</span>
                                <span class="detail-value">2023年</span>
                            </div>
                        </div>
                        <p class="result-summary">这是一个示例线虫的简要描述，包含了主要特征和发现地点等信息。</p>
                        <a href="#" class="view-detail-btn">查看详情 <i class="fas fa-arrow-right"></i></a>
                    </div>
                </div>
            `;
        }
        
        resultsContainer.className = 'results-grid';
        if (document.getElementById('list-view-btn').classList.contains('active')) {
            resultsContainer.classList.add('list-view');
        }
        
        resultsContainer.innerHTML = resultsHTML;
        
        // 更新分页信息
        document.getElementById('current-page').textContent = '1';
        document.getElementById('total-pages').textContent = Math.ceil(resultsCount / 20);
        
        // 启用/禁用分页按钮
        document.getElementById('prev-page-btn').disabled = true;
        document.getElementById('next-page-btn').disabled = resultsCount <= 20;
    }, 1500);
} 

// 添加全局变量，用于跟踪当前分类地位
let currentTaxonomyClass = null;
let currentTaxonomyOrder = null;