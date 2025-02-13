<script>
  // Export data prop and initialize reactive variables
  export let data;
  $: isLoggedIn = data.isLoggedIn;
  $: user = data.user;
</script>

<svelte:head>
  <title>Home</title>
   <!-- Import Google Fonts for styling -->
  <link
    href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Merriweather:wght@300&display=swap"
    rel="stylesheet"
  />
</svelte:head>
<!-- Hero section: contains title, description, call-to-action, image, and hover info -->
<div class="hero-container">
  <div class="hero-text">
    <h1>Spiritual meaning of the pohutukawa</h1>
    <p class="subtext">
      The pohutukawa tree is a New Zealand icon with deep spiritual meaning for Māori, connecting
      the beginning and ending of human life.
    </p>
    <a href="/articles" class="start-reading-btn">Start reading</a>
  </div>
  <img src="/tree.png" alt="Pohutukawa Tree" class="hero-image" />
  <span class="hover-info">
    In Māori mythology, the red flowers represent the blood of the warrior Tawhaki, a spirit
    ancestor who showed the way from earth to heaven but fell and died in doing so.
    <br />
    The gnarled pohutukawa at Cape Reinga, the northernmost tip of New Zealand, is known as “the place
    of leaping” from where the spirits of Māori journey to their traditional homeland of Hawaiki.
  </span>
</div>

<style>
  /* Global reset: remove default margins, padding and apply box-sizing */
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

  .hero-text {
    max-width: 800px;
    position: relative;
    z-index: 2;
    opacity: 0;
    transform: translateX(-50px);
    animation: fadeInSlide 1.5s ease-out forwards;
  }
/* Animation for hero text: fade in and slide effect */
  @keyframes fadeInSlide {
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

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
/* Animation for hero image: slide up and fade in effect */
  @keyframes slideUpFadeIn {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .hover-info {
    position: absolute;
    top: 20px;
    right: 20px;
    max-width: 300px;
    font-family: "Merriweather", serif;
    font-size: 0.8rem;
    color: black;
    opacity: 0;
    pointer-events: none;
    display: block;
  }

  .hero-container:hover .hover-info {
    animation: slideInRight 7s ease forwards;
  }
/* Animation for hover info: slide in from right on hover */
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

  h1 {
    font-family: "Playfair Display", serif;
    font-size: clamp(72px, 7vw, 120px);
    font-weight: 700;
    color: black;
    margin: 0;
    line-height: 1.1;
  }

  .subtext {
    font-family: "Merriweather", serif;
    font-size: clamp(16px, 2vw, 20px);
    color: #444;
    margin: 10px 0 30px;
  }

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
