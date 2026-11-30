<script lang="ts">
  import { defineComponent } from 'vue';
  export default defineComponent({
    props: {
      formMessage: {
        type: String,
        required: true,
      },
    },
    setup(props) {
      return { props };
    },
  });
</script>

<template>
  <div class="flex">
    <div>サイドバーの表示内容1</div>
    <div>サイドバーの表示内容2</div>
  </div>
  <div>
    <span>{{ props.formMessage }}</span>
    <form @submit.prevent />
  </div>
  < />
</template>

<script>
  const formMessage = XXXX;
  const tableMessage = XXXX;
</script>
