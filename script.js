// 情侣网站功能实现

// 情话库
const loveQuotes = [
    "每一天都因小静婷而变得特别",
    "你朝着前走，我朝着你走",
    "想和你一起看遍世间所有的美好",
    "你是我生命中最美的意外",
    "想牵你的手一直走走走",
    "等你再久也不算久",
    "明知不可为而为之是我对你最大的诚意",
    "你是我清晨醒来第一个想到的人",
    "想和你一起慢慢变老",
    "有你在身边，看世界都变得温柔"
];

// 相遇日期（请根据实际情况修改）
const meetingDate = new Date('2024-08-31'); // 你们的相遇日期：2024年8月31日

// DOM元素
const daysCounter = document.getElementById('days-counter');
const quoteText = document.getElementById('quote-text');
const unlockBtn = document.getElementById('unlock-btn');
const backBtn = document.getElementById('back-btn');
const coverPage = document.getElementById('cover-page');
const expectationsPage = document.getElementById('expectations-page');

// 初始化函数
function init() {
    updateDaysCounter();
    showRandomQuote();
    setupEventListeners();
    startQuoteRotation();
}

// 更新相遇天数计数器
function updateDaysCounter() {
    const now = new Date();
    const timeDiff = now.getTime() - meetingDate.getTime();
    const daysDiff = Math.floor(timeDiff / (1000 * 3600 * 24));
    
    // 添加数字滚动动画
    animateCounter(daysCounter, daysDiff);
}

// 数字滚动动画
function animateCounter(element, targetNumber) {
    let currentNumber = 0;
    const increment = targetNumber / 50; // 控制动画速度
    
    function updateNumber() {
        currentNumber += increment;
        if (currentNumber < targetNumber) {
            element.textContent = Math.floor(currentNumber);
            requestAnimationFrame(updateNumber);
        } else {
            element.textContent = targetNumber;
        }
    }
    
    updateNumber();
}

// 显示随机情话
function showRandomQuote() {
    const randomIndex = Math.floor(Math.random() * loveQuotes.length);
    quoteText.textContent = loveQuotes[randomIndex];
    
    // 添加淡入淡出动画
    quoteText.style.opacity = '0';
    setTimeout(() => {
        quoteText.style.transition = 'opacity 0.5s ease';
        quoteText.style.opacity = '1';
    }, 100);
}

// 情话轮换
function startQuoteRotation() {
    setInterval(() => {
        showRandomQuote();
    }, 5000); // 每5秒更换一次情话
}

// 设置事件监听器
function setupEventListeners() {
    // 解锁按钮点击事件
    unlockBtn.addEventListener('click', () => {
        // 添加按钮点击动画
        unlockBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            unlockBtn.style.transform = 'scale(1)';
        }, 150);
        
        // 页面切换动画
        switchToExpectationsPage();
    });
    
    // 返回按钮点击事件
    backBtn.addEventListener('click', () => {
        switchToCoverPage();
    });
    
    // 添加键盘支持
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            if (coverPage.classList.contains('active')) {
                switchToExpectationsPage();
            }
        } else if (e.key === 'Escape') {
            if (expectationsPage.classList.contains('active')) {
                switchToCoverPage();
            }
        }
    });
}

// 切换到未来期许馆页
function switchToExpectationsPage() {
    // 添加页面切换动画
    coverPage.style.opacity = '1';
    coverPage.style.transform = 'translateX(0)';
    
    // 封面页淡出
    coverPage.style.transition = 'all 0.6s ease';
    coverPage.style.opacity = '0';
    coverPage.style.transform = 'translateX(-100%)';
    
    setTimeout(() => {
        coverPage.classList.remove('active');
        expectationsPage.classList.add('active');
        
        // 未来期许馆页淡入
        expectationsPage.style.opacity = '0';
        expectationsPage.style.transform = 'translateX(100%)';
        expectationsPage.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            expectationsPage.style.opacity = '1';
            expectationsPage.style.transform = 'translateX(0)';
        }, 50);
    }, 300);
}

// 切换回封面页
function switchToCoverPage() {
    // 未来期许馆页淡出
    expectationsPage.style.transition = 'all 0.6s ease';
    expectationsPage.style.opacity = '0';
    expectationsPage.style.transform = 'translateX(100%)';
    
    setTimeout(() => {
        expectationsPage.classList.remove('active');
        coverPage.classList.add('active');
        
        // 封面页淡入
        coverPage.style.opacity = '0';
        coverPage.style.transform = 'translateX(-100%)';
        coverPage.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            coverPage.style.opacity = '1';
            coverPage.style.transform = 'translateX(0)';
        }, 50);
    }, 300);
}

// 添加鼠标悬停效果
function addHoverEffects() {
    const promiseItems = document.querySelectorAll('.promise-item');
    
    promiseItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    init();
    addHoverEffects();
    
    // 添加加载完成动画
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// 添加视差滚动效果
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.promise-drawing');
    
    parallaxElements.forEach(element => {
        const speed = 0.3;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// 添加触摸设备支持
document.addEventListener('touchstart', function() {}, {passive: true});

// 性能优化：减少重绘
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(() => {
            // 滚动相关的动画
            ticking = false;
        });
        ticking = true;
    }
});