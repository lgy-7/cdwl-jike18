// ========== 首页轮播图功能 ==========
function initBanner() {
    const slides = document.querySelector('.banner-slides');
    const dots = document.querySelectorAll('.banner-dot');
    if (!slides || dots.length === 0) return;

    let currentIndex = 0;
    const total = dots.length;

    // 切换到指定索引
    function goToSlide(index) {
        currentIndex = index;
        slides.style.transform = `translateX(-${index * 33.333}%)`;
        // 更新指示器状态
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }

    // 点击指示器切换
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => goToSlide(index));
    });

    // 自动轮播：每4秒切换一次
    setInterval(() => {
        currentIndex = (currentIndex + 1) % total;
        goToSlide(currentIndex);
    }, 4000);
}

// ========== 回到顶部按钮 ==========
function initBackTop() {
    const backTop = document.querySelector('.back-top');
    if (!backTop) return;

    // 监听滚动：超过500px显示按钮
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backTop.classList.add('show');
        } else {
            backTop.classList.remove('show');
        }
    });

    // 点击回到顶部
    backTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========== 移动端汉堡菜单 ==========
function initHamburger() {
    const hamburger = document.querySelector('.hamburger');
    const navList = document.querySelector('.nav-list');
    if (!hamburger || !navList) return;

    hamburger.addEventListener('click', () => {
        navList.classList.toggle('open');
    });

    // 点击导航项后关闭菜单（移动端）
    const navLinks = navList.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navList.classList.remove('open');
        });
    });
}

// ========== 页面加载完成后初始化 ==========
document.addEventListener('DOMContentLoaded', () => {
    initBanner();
    initBackTop();
    initHamburger();
});
