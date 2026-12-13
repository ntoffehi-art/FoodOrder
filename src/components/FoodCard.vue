<template>
  <div class="dish-card">
    <img v-if="food.image" :src="food.image" :alt="food.name" class="dish-img" />
    <h3 class="dish-title">{{ food.name }}</h3>
    <p class="dish-price">{{ food.price }} DT</p>
    <button class="btn-add" @click="$emit('add-to-cart', food)">Ajouter</button>
  </div>
</template>

<script>
export default {
  name: 'FoodCard',
  props: {
    food: {
      type: Object,
      required: true,
    },
  },
  emits: ['add-to-cart'],
}
</script>

<style scoped>
.dish-card {
  background: #ffffff;
  border-radius: 12px;
  padding: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.dish-img {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 10px;
  margin-bottom: 10px;
}

.dish-title {
  margin: 4px 0;
  font-size: 15px;
  font-weight: 700;
  color: #111827;
}

.dish-price {
  margin: 0 0 10px;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
}

.btn-add {
  width: 100%;
  padding: 8px 12px;
  border: none;
  border-radius: 8px;
  background: #109e68;
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.btn-add:hover {
  background: #0d8255;
}
</style>
