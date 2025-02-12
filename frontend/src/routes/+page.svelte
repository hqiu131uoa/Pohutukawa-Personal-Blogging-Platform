<script>
  $: isLoggedIn = data.isLoggedIn;
  export let data;
  $: user = data.user;
</script>

<svelte:head>
  <title>Home</title>
  <!-- 引入 Google Fonts -->
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Merriweather:wght@300&display=swap" rel="stylesheet">
</svelte:head>

<!-- 主页面结构 -->
<div class="hero-container">
  <div class="hero-text">
    <h1>Spiritual meaning of the pohutukawa</h1>
    <p class="subtext">
      The pohutukawa tree is a New Zealand icon with deep spiritual meaning for Māori,
      connecting the beginning and ending of human life.
    </p>
    <a href="/articles" class="start-reading-btn">Start reading</a>
  </div>
  <!-- 右下角背景图片，保持原有动画 -->
  <img src="/tree.png" alt="Pohutukawa Tree" class="hero-image">
  <!-- 新增：悬停时从右侧滑入的文字，使用 span 实现 -->
  <span class="hover-info">
    In Māori mythology, the red flowers represent the blood of the warrior Tawhaki, a spirit ancestor who showed the way from earth to heaven but fell and died in doing so.
    <br />
    The gnarled pohutukawa at Cape Reinga, the northernmost tip of New Zealand, is known as “the place of leaping” from where the spirits of Māori journey to their traditional homeland of Hawaiki.
  </span>
</div>

<style>
  /* 全局重置 */
  :global(html),
  :global(body) {
    margin: 0;
    padding: 0;
    overflow-x: hidden;
  }
  :global(*),
  :global(*::before),
  :global(*::after) {
    box-sizing: border-box;
  }
  
  /* 主页面容器 */
  .hero-container {
    position: relative;
    width: 95vw;
    height: 90vh;
    margin: 0 auto;
    background-size: cover;
    background-position: center;
    overflow: hidden;
    padding: 20vh 8vw;
  }
  
  /* 文字内容容器及动画 */
  .hero-text {
    max-width: 800px;
    position: relative;
    z-index: 2;
    opacity: 0;
    transform: translateX(-50px);
    animation: fadeInSlide 1.5s ease-out forwards;
  }
  
  @keyframes fadeInSlide {
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  /* 背景图片动画 */
  .hero-image {
    position: absolute;
    bottom: 0;
    right: 0;
    width: 25%;
    z-index: 1;
    opacity: 0;
    transform: translateY(50px);
    animation: slideUpFadeIn 1.5s ease-out forwards;
    animation-delay: 0.5s;
  }
  
  @keyframes slideUpFadeIn {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  /* 新增：右侧悬停信息（使用 span），初始隐藏，不干扰布局 */
  .hover-info {
    position: absolute;
    top: 20px;          /* 可根据需要调整具体位置 */
    right: 20px;
    max-width: 300px;
    font-family: 'Merriweather', serif;
    font-size: 0.8rem;
    color: black;
    opacity: 0;
    pointer-events: none;
    /* 使用 block 显示多行 */
    display: block;
  }
  
  /* 当鼠标悬停在整个 hero-container 上时触发悬停信息动画 */
  .hero-container:hover .hover-info {
    animation: slideInRight 7s ease forwards;
  }
  
  @keyframes slideInRight {
    0% {
      opacity: 0;
      transform: translateX(100%);
    }
    20% {
      opacity: 1;
      transform: translateX(0);
    }
    80% {
      opacity: 1;
      transform: translateX(0);
    }
    100% {
      opacity: 0;
      transform: translateX(0);
    }
  }
  
  /* 大标题响应式 */
  h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(72px, 7vw, 120px);
    font-weight: 700;
    color: black;
    margin: 0;
    line-height: 1.1;
  }
  
  /* 副标题响应式 */
  .subtext {
    font-family: 'Merriweather', serif;
    font-size: clamp(16px, 2vw, 20px);
    color: #444;
    margin: 10px 0 30px;
  }
  
  /* 按钮样式 */
  .start-reading-btn {
    display: inline-block;
    padding: 1.2rem 2.5rem;
    font-size: 1.2rem;
    font-weight: bold;
    color: white;
    background-color: black;
    border-radius: 30px;
    text-decoration: none;
    transition: background-color 0.3s ease;
  }
  
  .start-reading-btn:hover {
    background-color: #333;
  }
</style>
