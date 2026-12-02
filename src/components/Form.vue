<script lang="ts">
  import { defineComponent } from 'vue';

  export default defineComponent({
    props: {
      formMessage: {
        type: String,
        required: true,
      },
    },
    setup() {
      return;
    },
  });
</script>

<template>
  <div>
    <span>{{ formMessage }}</span>
    <form class="rounded-sm">
      <input type="text" class="border border-gray-500 w-1/2" />
    </form>
  </div>
</template>
