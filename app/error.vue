<template>
  <div>
    <h1 style="color: red">ERROR!</h1>
    <p>
      EXPECTED ERROR MESSAGE TO RECEIVE: <b>cats are cool</b><br />
      USEERROR() RETURNED: {{ error?.message || "nothing at all" }}
    </p>
  </div>
</template>

<script setup lang="ts">
const error = useError();
console.log(`Error`, error); // `error` object also don't contain the `message` that returned in API with `createError`
</script>
