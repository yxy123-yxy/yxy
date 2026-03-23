// 平滑滚动效果
document.addEventListener('DOMContentLoaded', function() {
    // 平滑滚动到锚点
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 滚动时的动画效果
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.info-item, .section-title');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // 初始化元素样式
    document.querySelectorAll('.info-item').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });

    document.querySelectorAll('.section-title').forEach(title => {
        title.style.opacity = '0';
        title.style.transform = 'translateY(20px)';
        title.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    // 初始检查
    animateOnScroll();

    // 滚动时检查
    window.addEventListener('scroll', animateOnScroll);

    // 响应式调整
    const handleResize = () => {
        const header = document.querySelector('.header');
        if (window.innerWidth < 768) {
            header.style.padding = '60px 0';
        } else {
            header.style.padding = '80px 0';
        }
    };

    // 初始调整
    handleResize();

    // 窗口大小改变时调整
    window.addEventListener('resize', handleResize);

    // 邮箱编辑提示
    const emailLink = document.querySelector('.email');
    emailLink.addEventListener('click', function(e) {
        if (this.textContent.includes('your-email@example.com')) {
            e.preventDefault();
            alert('请在HTML代码中修改您的邮箱地址');
        }
    });

    // 链接点击提示
    const linkItems = document.querySelectorAll('.link-item');
    linkItems.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            alert('请在HTML代码中修改您的链接地址');
        });
    });

    // 添加鼠标跟随效果
    const createMouseFollower = () => {
        const follower = document.createElement('div');
        follower.className = 'mouse-follower';
        document.body.appendChild(follower);

        document.addEventListener('mousemove', (e) => {
            follower.style.left = `${e.clientX}px`;
            follower.style.top = `${e.clientY}px`;
        });

        // 为链接和按钮添加悬停效果
        const interactiveElements = document.querySelectorAll('a, button');
        interactiveElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                follower.classList.add('active');
            });
            element.addEventListener('mouseleave', () => {
                follower.classList.remove('active');
            });
        });
    };

    // 创建鼠标跟随效果
    createMouseFollower();

    // 为卡片添加随机动画延迟
    const infoItems = document.querySelectorAll('.info-item');
    infoItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });

    // 添加滚动进度条
    const createScrollProgress = () => {
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        document.body.appendChild(progressBar);

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            progressBar.style.width = `${scrollPercent}%`;
        });
    };

    // 创建滚动进度条
    createScrollProgress();
});