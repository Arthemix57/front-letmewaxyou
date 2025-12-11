<template>
  <div class="border-t border-[#950C16] flex flex-wrap justify-center gap-6 py-6 text-white text-sm sm:text-base">
    <!-- Réseaux sociaux -->
    <div class="Footer-Items">
      <a class="Footer-link" href="https://www.instagram.com/letmewaxyou/" target="_blank" rel="noreferrer">
        <img class="Footer-Icon" :src="instaLogo" alt="Instagram" />
        <span class="Footer-Icon-Label text-xl">Instagram</span>
      </a>
    </div>

    <div class="Footer-Items">
      <a class="Footer-link" href="https://www.facebook.com/letmewaxyou/" target="_blank" rel="noreferrer">
        <img class="Footer-Icon" :src="facebookLogo" alt="Facebook" />
        <span class="Footer-Icon-Label text-xl">Facebook</span>
      </a>
    </div>

   
  </div>
</template>

<script>
import facebookLogo from './facebook-logo.png';
import instaLogo from './insta-logo.png';

export default {
  data() {
    return {
      facebookLogo,
      instaLogo,
    };
  },
};
</script>

<style scoped>
@import './footer.css';
</style>
