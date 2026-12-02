<script>
export default { props: { filters: Array, filter: String, query: String }, emits: ['filter','query'] };
</script>
<template><section class="panel filters"><label>Поиск<input :value="query" @input="$emit('query',$event.target.value)" placeholder="Название задачи"></label><label>Статус<select :value="filter" @change="$emit('filter',$event.target.value)"><option v-for="option in filters" :key="option.id" :value="option.id">{{ option.title }}</option></select></label></section></template>
