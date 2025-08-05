<template>
  <div class="border rounded-xl p-4 mb-4 shadow hover:shadow-md transition news-card">
    <h5 class="text-lg font-bold mb-1">{{ source.name[0].toUpperCase() + source.name.slice(1) }}</h5>    
    <small class="text-secondary">{{ convertToLocalDate(source.created_at) }}</small>
    <div class="text-xs text-gray-500 mt-2 flex gap-4">
      <span class="badge" :class="getColorForCategory(source.category)">{{ source.category.toUpperCase() }}</span>
    </div>
    <p v-if="source.description" class="text-gray-700 mt-2">
      {{ source.description ? (source.description.length > 100 ? source.description.slice(0, 100).toUpperCase() + '...' : source.description.toUpperCase()) : '' }}    </p>
    <p class="text-blue-600 mt-4 text-sm truncate">
      <a class="btn btn-sm cultech-bg-primary" :href="source.url" target="_blank">
        <i class="tiny material-icons">open_in_new</i>
        Open
      </a>
    </p>
  </div>
</template>

<script setup>
import { getColorForCategory } from '@/utils/colorBadge';
import { convertToLocalDate } from '@/utils/dateFormat';

const props = defineProps({
  source: {
    type: Object,
    required: true
  }
});
</script>

<style scoped>
  .news-card {
    height: 300px;
  }

  @media (max-width: 1768px) {
    .news-card {
      height: auto;
    }
  }
</style>
