/**
 * 线虫学搜索功能模块
 * 实现搜索功能，包括自动补全、模糊搜索等
 * 版本: 1.0
 */

(function() {
    // 等待DOM完全加载
    document.addEventListener('DOMContentLoaded', initialize);
    
    // 搜索相关DOM元素
    let searchForm;
    let searchInput;
    let clearSearchBtn;
    let searchSuggestions;
    let searchResults;
    
    // 搜索状态
    let suggestionsVisible = false;
    let searchTimeout;
    let lastSearchTerm = '';
    const SUGGESTION_DELAY = 300; // 毫秒
    const MIN_CHARS_FOR_SUGGESTIONS = 2; // 开始显示建议的最小字符数
    
    // 初始化搜索功能
    function initialize() {
        console.log('初始化搜索功能...');
        
        // 获取DOM元素
        searchForm = document.getElementById('search-form');
        searchInput = document.getElementById('search-input');
        clearSearchBtn = document.getElementById('clear-search-btn');
        searchSuggestions = document.getElementById('search-suggestions');
        searchResults = document.getElementById('search-results');
        
        if (!searchForm || !searchInput) {
            console.warn('搜索表单元素未找到，搜索功能初始化失败');
            return;
        }
        
        // 绑定事件
        bindEvents();
        
        console.log('搜索功能初始化完成');
    }
    
    // 绑定搜索相关事件
    function bindEvents() {
        // 1. 搜索表单提交事件 - 处理回车搜索
        if (searchForm) {
            searchForm.addEventListener('submit', function(e) {
                e.preventDefault();
                performSearch();
            });
        }
        
        // 2. 输入框事件 - 处理自动补全
        if (searchInput) {
            // 输入时显示清空按钮和处理自动补全
            searchInput.addEventListener('input', function() {
                const searchTerm = searchInput.value.trim();
                
                // 显示或隐藏清空按钮
                if (clearSearchBtn) {
                    clearSearchBtn.style.display = searchTerm ? 'block' : 'none';
                }
                
                // 处理自动补全
                handleAutoSuggest(searchTerm);
            });
            
            // 失去焦点时隐藏建议
            searchInput.addEventListener('blur', function(e) {
                // 延迟隐藏，以便可以点击建议项
                setTimeout(() => {
                    if (searchSuggestions) {
                        searchSuggestions.style.display = 'none';
                        suggestionsVisible = false;
                    }
                }, 200);
            });
            
            // 获得焦点时，如果有内容则重新显示建议
            searchInput.addEventListener('focus', function() {
                const searchTerm = searchInput.value.trim();
                if (searchTerm && searchTerm.length >= MIN_CHARS_FOR_SUGGESTIONS) {
                    handleAutoSuggest(searchTerm);
                }
            });
        }
        
        // 3. 清空按钮事件
        if (clearSearchBtn) {
            clearSearchBtn.addEventListener('click', function() {
                clearSearch();
            });
        }
    }
    
    // 处理自动补全建议
    function handleAutoSuggest(searchTerm) {
        // 清除之前的延时
        if (searchTimeout) {
            clearTimeout(searchTimeout);
        }
        
        // 字符过少时不显示建议
        if (!searchTerm || searchTerm.length < MIN_CHARS_FOR_SUGGESTIONS) {
            if (searchSuggestions) {
                searchSuggestions.style.display = 'none';
                suggestionsVisible = false;
            }
            return;
        }
        
        // 如果搜索词没变，不重新请求
        if (searchTerm === lastSearchTerm && suggestionsVisible) {
            return;
        }
        
        lastSearchTerm = searchTerm;
        
        // 延迟请求，减少频繁API调用
        searchTimeout = setTimeout(() => {
            fetchSuggestions(searchTerm);
        }, SUGGESTION_DELAY);
    }
    
    // 从服务器获取搜索建议
    function fetchSuggestions(searchTerm) {
        console.log('获取搜索建议:', searchTerm);
        
        // 在实际集成时，这里应该调用后端API
        // 目前使用模拟数据
        const mockSuggestions = generateMockSuggestions(searchTerm);
        displaySuggestions(mockSuggestions);
        
        // 实际API调用应该类似:
        /*
        fetch(`/api/v1/search/suggest?q=${encodeURIComponent(searchTerm)}&limit=8`)
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    displaySuggestions(data.data);
                }
            })
            .catch(error => {
                console.error('获取搜索建议失败:', error);
            });
        */
    }
    
    // 显示搜索建议
    function displaySuggestions(suggestions) {
        if (!searchSuggestions || !suggestions || suggestions.length === 0) {
            if (searchSuggestions) {
                searchSuggestions.style.display = 'none';
                suggestionsVisible = false;
            }
            return;
        }
        
        // 清空现有建议
        searchSuggestions.innerHTML = '';
        
        // 添加新建议
        suggestions.forEach(suggestion => {
            const suggestionItem = document.createElement('div');
            suggestionItem.className = 'suggestion-item';
            
            // 构建建议内容
            let suggestionHTML = `
                <div class="main-text">${suggestion.text}
                    <span class="match-type">${getMatchTypeText(suggestion.type)}</span>
                </div>
            `;
            
            // 添加子文本（如有）
            if (suggestion.subText) {
                suggestionHTML += `<div class="sub-text">${suggestion.subText}</div>`;
            }
            
            suggestionItem.innerHTML = suggestionHTML;
            
            // 点击建议项执行搜索
            suggestionItem.addEventListener('click', () => {
                searchInput.value = suggestion.text;
                searchSuggestions.style.display = 'none';
                suggestionsVisible = false;
                performSearch();
            });
            
            searchSuggestions.appendChild(suggestionItem);
        });
        
        // 显示建议容器
        searchSuggestions.style.display = 'block';
        suggestionsVisible = true;
    }
    
    // 执行搜索
    function performSearch() {
        const searchTerm = searchInput.value.trim();
        if (!searchTerm) return;
        
        console.log('执行搜索:', searchTerm);
        
        // 隐藏建议
        if (searchSuggestions) {
            searchSuggestions.style.display = 'none';
            suggestionsVisible = false;
        }
        
        // 在实际集成时，这里应该调用后端API
        // 目前使用模拟数据
        const mockResults = generateMockResults(searchTerm);
        displaySearchResults(mockResults);
        
        // 实际API调用应该类似:
        /*
        // 显示加载状态
        searchResults.innerHTML = '<div class="loading-results">正在加载搜索结果...</div>';
        searchResults.style.display = 'block';
        
        fetch(`/api/v1/search?q=${encodeURIComponent(searchTerm)}&type=all&page=1&limit=10`)
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    displaySearchResults(data.data);
                } else {
                    searchResults.innerHTML = '<div class="error-message">获取搜索结果失败</div>';
                }
            })
            .catch(error => {
                console.error('搜索请求失败:', error);
                searchResults.innerHTML = '<div class="error-message">搜索请求失败，请稍后重试</div>';
            });
        */
    }
    
    // 显示搜索结果
    function displaySearchResults(results) {
        if (!searchResults) return;
        
        searchResults.innerHTML = '';
        
        if (!results || results.items.length === 0) {
            searchResults.innerHTML = '<div class="no-results">未找到相关结果</div>';
            searchResults.style.display = 'block';
            return;
        }
        
        // 添加结果项
        results.items.forEach(item => {
            const resultItem = document.createElement('div');
            resultItem.className = 'search-result-item';
            
            resultItem.innerHTML = `
                <div class="search-result-thumb">
                    <img src="${item.thumbnailUrl || 'images/placeholder.jpg'}" alt="${item.scientificName}">
                </div>
                <div class="search-result-content">
                    <h3 class="search-result-title">${item.scientificName}</h3>
                    <div class="search-result-subtitle">${item.chineseName || ''}</div>
                    <div class="search-result-text">${item.highlight || ''}</div>
                    <div class="search-result-meta">
                        ${item.phylum || ''} > ${item.class || ''} > ${item.order || ''} > ${item.family || ''} > ${item.genus || ''}
                    </div>
                </div>
            `;
            
            // 点击结果项跳转到详情页
            resultItem.addEventListener('click', () => {
                window.location.href = `/nematodes/${item.id}`;
            });
            
            searchResults.appendChild(resultItem);
        });
        
        // 添加分页信息
        if (results.pagination && results.pagination.totalPages > 1) {
            const paginationDiv = document.createElement('div');
            paginationDiv.className = 'search-pagination';
            paginationDiv.innerHTML = `
                <span>第 ${results.pagination.page} 页，共 ${results.pagination.totalPages} 页</span>
            `;
            searchResults.appendChild(paginationDiv);
        }
        
        searchResults.style.display = 'block';
    }
    
    // 清空搜索
    function clearSearch() {
        if (searchInput) {
            searchInput.value = '';
        }
        
        if (clearSearchBtn) {
            clearSearchBtn.style.display = 'none';
        }
        
        if (searchSuggestions) {
            searchSuggestions.style.display = 'none';
            suggestionsVisible = false;
        }
        
        if (searchResults) {
            searchResults.style.display = 'none';
        }
        
        lastSearchTerm = '';
    }
    
    // 获取匹配类型的显示文本
    function getMatchTypeText(type) {
        const typeMap = {
            'scientific': '学名',
            'chinese': '中文名',
            'genus': '属',
            'family': '科',
            'synonym': '异名'
        };
        return typeMap[type] || type;
    }
    
    // ==================== 仅用于演示的模拟数据函数 ====================
    
    // 生成模拟建议
    function generateMockSuggestions(searchTerm) {
        const term = searchTerm.toLowerCase();
        const suggestions = [];
        
        // 模拟匹配学名
        if ('caenorhabditis'.includes(term)) {
            suggestions.push({
                text: 'Caenorhabditis elegans',
                type: 'scientific',
                subText: '秀丽隐杆线虫'
            });
        }
        
        if ('meloidogyne'.includes(term)) {
            suggestions.push({
                text: 'Meloidogyne incognita',
                type: 'scientific',
                subText: '南方根结线虫'
            });
            suggestions.push({
                text: 'Meloidogyne javanica',
                type: 'scientific',
                subText: '爪哇根结线虫'
            });
        }
        
        // 模拟匹配中文名
        if ('根结线虫'.includes(term) || '线虫'.includes(term)) {
            suggestions.push({
                text: '南方根结线虫',
                type: 'chinese',
                subText: 'Meloidogyne incognita'
            });
            suggestions.push({
                text: '爪哇根结线虫',
                type: 'chinese',
                subText: 'Meloidogyne javanica'
            });
            suggestions.push({
                text: '花生根结线虫',
                type: 'chinese',
                subText: 'Meloidogyne arenaria'
            });
        }
        
        // 模拟匹配属
        if ('meloidogyne'.includes(term)) {
            suggestions.push({
                text: 'Meloidogyne',
                type: 'genus',
                subText: '根结属'
            });
        }
        
        return suggestions.slice(0, 8); // 最多返回8个建议
    }
    
    // 生成模拟搜索结果
    function generateMockResults(searchTerm) {
        const term = searchTerm.toLowerCase();
        const items = [];
        
        // 模拟搜索结果
        if (term.includes('caenorhabditis') || term.includes('elegans') || term.includes('秀丽')) {
            items.push({
                id: '1',
                scientificName: 'Caenorhabditis elegans',
                chineseName: '秀丽隐杆线虫',
                phylum: 'Nematoda',
                class: 'Chromadorea',
                order: 'Rhabditida',
                family: 'Rhabditidae',
                genus: 'Caenorhabditis',
                thumbnailUrl: 'images/nematode1.jpg',
                highlight: '...是一种<span class="search-result-highlight">秀丽隐杆线虫</span>，被广泛用作模式生物...'
            });
        }
        
        if (term.includes('meloidogyne') || term.includes('根结') || term.includes('incognita')) {
            items.push({
                id: '2',
                scientificName: 'Meloidogyne incognita',
                chineseName: '南方根结线虫',
                phylum: 'Nematoda',
                class: 'Chromadorea',
                order: 'Tylenchida',
                family: 'Meloidogynidae',
                genus: 'Meloidogyne',
                thumbnailUrl: 'images/nematode2.jpg',
                highlight: '...<span class="search-result-highlight">南方根结线虫</span>是世界上分布最广、危害最重的一种根结线虫...'
            });
            
            items.push({
                id: '3',
                scientificName: 'Meloidogyne javanica',
                chineseName: '爪哇根结线虫',
                phylum: 'Nematoda',
                class: 'Chromadorea',
                order: 'Tylenchida',
                family: 'Meloidogynidae',
                genus: 'Meloidogyne',
                thumbnailUrl: 'images/nematode3.jpg',
                highlight: '...<span class="search-result-highlight">爪哇根结线虫</span>主要分布在热带和亚热带地区...'
            });
        }
        
        // 模拟分页信息
        return {
            items: items,
            pagination: {
                page: 1,
                limit: 10,
                totalItems: items.length,
                totalPages: 1
            }
        };
    }
})(); 