<script setup lang="ts">
import { ref } from 'vue';
import HelloWorld from './components/HelloWorld.vue';
import trpc from './trpc.client.ts';

const username = ref('none')

type UserData = Awaited<ReturnType<typeof trpc.user.getUser.query>>;
const data = ref<UserData | null>(null);

async function fetch(count: number) {
  const user = (await trpc.user.getUser.query({ id: count }))
  username.value = user.name;
  data.value = user;
}

</script>

<template>
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="/vite.svg" class="logo" alt="Vite logo" />
    </a>
    <a href="https://vuejs.org/" target="_blank">
      <img src="./assets/vue.svg" class="logo vue" alt="Vue logo" />
    </a>
  </div>
  <HelloWorld @fetch-username="fetch" :username="username" msg="Vite + Vue" />
  <div v-if="data" class="data-container">
    <h3>User Data</h3>
    <ul class="property-list">
      <li v-for="(value, key) in data" :key="key" class="property-item">
        <span class="property-key">{{ key }}:</span>
        <span class="property-value">{{ value }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}

.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}

.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}

.data-container {
  margin: 2rem;
  padding: 1.5rem;
  border-radius: 8px;
  background-color: #1e3d3d;
}

.data-container h3 {
  margin: 0 0 1rem 0;
  color: #939599;
  font-size: 1.25rem;
  font-weight: 600;
}

.property-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.property-item {
  display: flex;
  padding: 0.75rem;
  margin-bottom: 0.5rem;
  background-color: rgb(153, 138, 138);
  border-radius: 6px;
  border: 1px solid #5e6471;
}

.property-key {
  font-weight: 600;
  color: #3f444c;
  min-width: 100px;
  margin-right: 1rem;
}

.property-value {
  color: #48546d;
  word-break: break-word;
}
</style>
