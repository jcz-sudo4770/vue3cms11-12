<template>
  <button @click="handleClick">
    {{ count }}
    <img
      src="../assets/vue.svg"
      alt="1111"
      style="
        width: 20px;
        height: 20px;
        background-color: #fff;
        border: #fff 1px solid;
      "
    />
  </button>
</template>

<script lang="ts" setup>
import { ref } from "vue";

const count = ref(0);

const handleClick = () => {
  count.value += 1;
};
</script>
