<script>
import ItemCard from './ItemCard.vue';
export default { components: { ItemCard }, props: { items: Array, filters: Array }, emits: ['remove','status'] };
</script>
<template><section class="grid"><ItemCard v-for="item in items" :key="item.id" :item="item" :filters="filters" @remove="$emit('remove',$event)" @status="(id,status) => $emit('status',id,status)" /></section></template>
