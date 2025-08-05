<template>
  <div class="content">
    <h1>Page 3</h1>
    <p>This is the main content for Page 3, also from <strong>remote-app-2</strong>.</p>
    <p>It shares the same remote origin as Page 2, but has its own distinct route and content.</p>
    <form @submit.prevent="handleSubmit">
      <input type="text" placeholder="Enter your name" />
      <button>Submit</button>
    </form>
  </div>
</template>

<script setup lang="ts">
const handleSubmit = (event: Event) => {
  event.preventDefault();
  console.log('Form submitted!'); // For demonstration
};
</script>

<style scoped>
.content {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background-color: #f9f9f9;
}
form {
  margin-top: 20px;
}
input {
  padding: 8px;
  margin-right: 10px;
}
</style>
