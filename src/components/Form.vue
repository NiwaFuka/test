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
    <form class="border border-gray-400 rounded-sm">
      <input type="text" class="textline" />
    </form>
  </div>
</template>
