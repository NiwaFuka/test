<script setup lang="ts">
  const props = defineProps<{
    formMessage: string;
  }>();
</script>

<template>
  <div>
    <span>{{ props.formMessage }}</span>
    <form class="rounded-sm">
      <input type="text" class="border border-gray-500 w-1/2" />
    </form>
  </div>
</template>
