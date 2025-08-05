<script setup>
import Footer from './components/Footer.vue';
import Navbar from './components/Navbar.vue';
import NewsList from './components/NewsList.vue';


</script>

<template>
  <Navbar />
  <div class="container p-4">
    <NewsList />
  </div>
  <Footer />
</template>

<style>
  * {
    font-family: 'Trap', Arial, sans-serif;
    font-weight: 400;
  }

  .large {
    font-size: 100px;
  }

  .tiny {
    font-size: 14px;  
  }
  .center-lg {
    transform: translateY(100%);    
  }

  .cultech-text-primary {
    color: rgb(181, 209, 187);
  }

  .cultech-text-dark {
    color: rgb(97, 161, 111);
  }

  .cultech-bg-primary {
    background-color: rgb(181, 209, 187);
  }

  .bord {
    border: solid red;
  }
</style>
