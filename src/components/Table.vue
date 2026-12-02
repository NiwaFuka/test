<script lang="ts">
  import { defineComponent } from 'vue';

  type Data = {
    key: number;
    row1: number;
    row2: number;
    row3: number;
    row4: number;
  };

  export default defineComponent({
    props: {
      tableMessage: {
        type: String,
        required: true,
      },
    },
    setup() {
      const array: Data[] = [
        {
          key: 1,
          row1: 1,
          row2: 100,
          row3: 100,
          row4: 200,
        },
        {
          key: 2,
          row1: 2,
          row2: 500,
          row3: 1000,
          row4: 1500,
        },
        {
          key: 3,
          row1: 3,
          row2: 400,
          row3: 200,
          row4: 600,
        },
        {
          key: 4,
          row1: 4,
          row2: 600,
          row3: 700,
          row4: 1300,
        },
        {
          key: 5,
          row1: 5,
          row2: 200,
          row3: 200,
          row4: 400,
        },
        {
          key: 6,
          row1: 6,
          row2: 400,
          row3: 200,
          row4: 600,
        },
        {
          key: 7,
          row1: 7,
          row2: 400,
          row3: 1000,
          row4: 1400,
        },
        {
          key: 8,
          row1: 8,
          row2: 700,
          row3: 200,
          row4: 900,
        },
        {
          key: 9,
          row1: 9,
          row2: 400,
          row3: 200,
          row4: 600,
        },
        {
          key: 10,
          row1: 10,
          row2: 100,
          row3: 200,
          row4: 300,
        },
      ];
      return {
        array,
      };
    },
  });
</script>

<template>
  <div>
    <span>{{ tableMessage }}</span>
    <div>
      <table class="w-full border-collapse">
        <thead class="bg-gray-200">
          <tr>
            <th class="border">日付</th>
            <th class="border">支出１</th>
            <th class="border">支出２</th>
            <th class="border">合計</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="i in array" :key="i.key">
            <td class="border">{{ i.row1 }}</td>
            <td class="border">{{ i.row2 }}</td>
            <td class="border">{{ i.row3 }}</td>
            <td class="border">{{ i.row4 }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
