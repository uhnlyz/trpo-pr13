<script>
import FilterPanel from './components/FilterPanel.vue';
import ItemList from './components/ItemList.vue';
import { normalizeItems, filterItems, readData } from './logic.js';
export default {
  components: { FilterPanel, ItemList },
  data() { return { items: [], filters: [], states: [], original: [], filter: 'all', query: '', loading: true, error: '', title: '', formError: '', nextId: 1 }; },
  computed: {
    visibleItems() { return filterItems(this.items,this.filter,this.query); },
    count() { return this.visibleItems.length; }
  },
  methods: {
    async load() {
      this.loading = true; this.error = '';
      try {
        const [items,filters,states] = await Promise.all(['items.json','filters.json','ui_states.json'].map(readData));
        this.original = normalizeItems(items); this.filters = filters; this.states = states;
        this.setState('success');
      } catch (e) { this.error = e.message; }
      finally { this.loading = false; }
    },
    setState(state) {
      this.loading = state === 'loading'; this.error = state === 'error' ? this.states.find(s => s.state === 'error')?.message || 'Ошибка' : '';
      this.items = state === 'empty' ? [] : this.original.map(item => ({...item}));
      this.filter = 'all'; this.query = ''; this.nextId = Math.max(0,...this.items.map(x => x.id)) + 1;
    },
    addItem() {
      if (!this.title.trim()) { this.formError = 'Введите название'; return; }
      this.items.push({id:this.nextId++,title:this.title.trim(),status:'new',priority:1});
      this.title = ''; this.formError = ''; this.filter = 'all'; this.query = '';
    },
    removeItem(id) { this.items = this.items.filter(item => item.id !== id); },
    changeStatus(id,status) { this.items = this.items.map(item => item.id === id ? {...item,status} : item); }
  },
  mounted() { this.load(); }
};
</script>
<template>
<header class="topbar"><strong>Учебный менеджер</strong><span>ТРПО · ПР № 12</span></header>
<main class="container">
  <section class="hero"><p class="eyebrow">VUE 3 / OPTIONS API</p><h1>Менеджер задач</h1><p>Список учебных задач, поиск и управление статусами.</p></section>
  <section class="panel"><h2>Проверка состояний</h2><div class="actions"><button v-for="state in states" :key="state.state" class="secondary" @click="setState(state.state)">{{ state.state }}</button><button @click="load">Загрузить заново</button></div></section>
  <p v-if="loading" class="panel" role="status">Загрузка...</p>
  <p v-else-if="error" class="panel error" role="alert">{{ error }}</p>
  <template v-else>
    <form class="panel filters" @submit.prevent="addItem"><label>Новая задача<input v-model="title" placeholder="Название" :aria-invalid="!!formError"><small v-if="formError" class="error">{{ formError }}</small></label><button>Добавить</button></form>
    <FilterPanel :filters="filters" :filter="filter" :query="query" @filter="filter=$event" @query="query=$event"/>
    <p class="muted">Найдено: {{ count }} из {{ items.length }}</p>
    <ItemList v-if="count" :items="visibleItems" :filters="filters" @remove="removeItem" @status="changeStatus"/>
    <p v-else class="panel">Нет подходящих записей.</p>
  </template>
</main><footer>Учебный проект · Vue 3</footer>
</template>
