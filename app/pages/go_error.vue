<template>
  <div>
    <h1>Received data msg: {{ data?.message }}</h1>
  </div>
</template>

<script setup lang="ts">
const { data, error } = await useFetch<{ message: string }>("/api/error"); // this will error
if (error.value) {
  console.log(`error received`, error.value);
  throw createError({
    statusCode: error.value.statusCode || 400,
    message: error.value.statusMessage || "Overriden output",
  });
}
</script>
