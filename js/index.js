// 获取DOM元素
const carouselContainer = document.querySelector('.carousel-container');
const carouselImages = document.querySelector('.carousel-images');
const dotsContainer = document.querySelector('.carousel-dots');
const arrowLeft = document.querySelector('.arrow-left');
const arrowRight = document.querySelector('.arrow-right');

// 轮播图参数
let currentIndex = 0;
let slideInterval;
const slideDuration = 3000; // 3秒切换一次
let dots = [];
let isTransitioning = false; // 标记是否正在过渡动画中

// 图片资源数组 - 将所有图片信息集中存储在这里
const carouselImagesData = [
  {
    url: 'https://picsum.photos/id/1/800/500',
    alt: '图片1'
  },
  {
    url: 'https://picsum.photos/id/2/800/500',
    alt: '图片2'
  },
  {
    url: 'https://picsum.photos/id/3/800/500',
    alt: '图片3'
  },
  {
    url: 'https://picsum.photos/id/4/800/500',
    alt: '图片4'
  },
  {
    url: 'https://picsum.photos/id/5/800/500',
    alt: '图片5'
  }
  // 可以在这里添加更多图片
];

const totalImages = carouselImagesData.length;

// 设置初始状态
function initCarousel() {
  renderImages(); // 动态渲染图片
  generateDots(); // 动态生成指示器小圆点
  updateCarouselPosition();
  startAutoSlide();
  addEventListeners();
}

// 动态渲染图片
function renderImages() {
  // 清空容器
  carouselImages.innerHTML = '';

  // 根据图片数据数组动态创建图片元素
  carouselImagesData.forEach(imageData => {
    const imageContainer = document.createElement('div');
    imageContainer.classList.add('carousel-image');

    const img = document.createElement('img');
    img.src = imageData.url;
    img.alt = imageData.alt;

    imageContainer.appendChild(img);
    carouselImages.appendChild(imageContainer);
  });

  // 在图片列表末尾添加第一张图片的副本，用于实现顺序滚动效果
  if (totalImages > 0) {
    const firstImageData = carouselImagesData[0];
    const firstImageClone = document.createElement('div');
    firstImageClone.classList.add('carousel-image');

    const imgClone = document.createElement('img');
    imgClone.src = firstImageData.url;
    imgClone.alt = firstImageData.alt;

    firstImageClone.appendChild(imgClone);
    carouselImages.appendChild(firstImageClone);
  }
}

// 动态生成小圆点
function generateDots() {
  dotsContainer.innerHTML = '';
  dots = [];

  // 根据图片数量生成小圆点
  for (let i = 0; i < totalImages; i++) {
    const dot = document.createElement('div');
    dot.classList.add('carousel-dot');
    if (i === 0) {
      dot.classList.add('active');
    }
    dotsContainer.appendChild(dot);
    dots.push(dot);
  }
}

// 更新轮播图位置
function updateCarouselPosition() {
  // 正常显示的图片是0到totalImages-1，副本是totalImages
  carouselImages.style.transform = `translateX(-${currentIndex * 100}%)`;
  //更新对应活动小圆点
  updateActiveDot();
}

// 更新活动小圆点
function updateActiveDot() {
  // 当显示副本时，高亮第一个小圆点
  const displayIndex = currentIndex === totalImages ? 0 : currentIndex;
  dots.forEach((dot, index) => {
    if (index === displayIndex) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });
}

// 开始自动轮播
function startAutoSlide() {
  slideInterval = setInterval(() => {
    nextSlide();
  }, slideDuration);
}

// 停止自动轮播
function stopAutoSlide() {
  clearInterval(slideInterval);
}

// 下一张图片 - 修改为顺序模式
function nextSlide() {
  if (isTransitioning) return; // 如果正在过渡，不执行操作，节流

  isTransitioning = true;
  currentIndex++;

  updateCarouselPosition();

  // 监听过渡结束事件
  setTimeout(() => {
    // 如果当前是副本图片（最后一个）
    if (currentIndex === totalImages) {
      // 无动画跳转到第一张
      carouselImages.style.transition = 'none';
      currentIndex = 0;
      updateCarouselPosition();

      // 重新启用过渡效果
      setTimeout(() => {
        carouselImages.style.transition = 'transform 0.5s ease';
      }, 50);
    }

    isTransitioning = false;
  }, 500); // 等待过渡动画完成
}

// 上一张图片
function prevSlide() {
  if (isTransitioning) return;

  isTransitioning = true;

  // 如果当前是第一张
  if (currentIndex === 0) {
    // 无动画跳转到副本
    carouselImages.style.transition = 'none';
    currentIndex = totalImages;
    updateCarouselPosition();

    // 重新启用过渡效果并执行滑动
    setTimeout(() => {
      carouselImages.style.transition = 'transform 0.5s ease';
      currentIndex--;
      updateCarouselPosition();

      setTimeout(() => {
        isTransitioning = false;
      }, 500);
    }, 50);
  } else {
    currentIndex--;
    updateCarouselPosition();

    setTimeout(() => {
      isTransitioning = false;
    }, 500);
  }
}

// 跳转到指定图片
function goToSlide(index) {
  if (isTransitioning) return;

  isTransitioning = true;
  currentIndex = index;
  updateCarouselPosition();

  setTimeout(() => {
    isTransitioning = false;
  }, 500);
}

// 添加事件监听
function addEventListeners() {
  // 鼠标悬停停止自动轮播，移出恢复自动轮播
  carouselContainer.addEventListener('mouseenter', stopAutoSlide);
  carouselContainer.addEventListener('mouseleave', startAutoSlide);

  // 箭头点击事件
  arrowLeft.addEventListener('click', () => {
    prevSlide();
  });

  arrowRight.addEventListener('click', () => {
    nextSlide();
  });

  // 小圆点点击事件
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      goToSlide(index);
    });
  });
}

// 初始化轮播图
initCarousel();