<template>
  <div class="p-6">
    <h1 class="mb-6 cultech-text-primary">News</h1>         

    <div class="row">
      <div class="col-md-6" v-for="info in news">
        <NewsCard :source="info" />    
      </div>
    </div>    

    <div v-if="news.length === 0" class="text-center text-gray-500 center-lg">
      <i class="large material-icons cultech-text-dark">hot_tub</i>
      <p class="mt-2">
        Aucune source trouvée.
      </p>
    </div>

  </div>
</template>

<script setup>
import { fetchAllNews, fetchNewsByCategory, fetchNewsByType } from '@/services/new.service';
import NewsCard from './NewsCard.vue';
import { onMounted, ref } from 'vue';

// Variables
let news = ref([]);


onMounted(async () => {
  try {
    const data = await fetchAllNews();
    console.log('Fetched news:', data);
    news.value.push(...data);
  } catch (error) {
    console.error('Error fetching news:', error);
  }
});
</script>


<style scoped>
  h1 {
    font-size: 5rem;
  }
</style>