<script>
export default {
  name: 'OrderList',
  props: {
    orders: {
      type: Array,
      required: true
    }
  }
}
</script>

<template>
  <div class="order-list">
    <h3>Commandes</h3>
    <p v-if="orders.length === 0">Aucune commande.</p>

    <div v-else>
      <div v-for="(order, index) in orders" :key="index" class="order-card">       
        <p class="order-name">{{ order.name }}</p>

        <ul>
          <li v-for="item in order.items || []" :key="item.id">
            {{ item.name }} x{{ item.qty }}
          </li>
        </ul>

        <p class="order-total">Total : {{ order.total }} DT</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.order-list {
  margin-top: 20px;
  font-size: 14px;
}

.order-card {
  border-top: 1px solid #e5e7eb;
  padding: 10px 0;
}

.order-name {
  margin: 0 0 4px;
  font-weight: 700;
}

.order-card ul {
  margin: 0 0 4px;
  padding-left: 18px;
}

.order-total {
  margin: 0;
  font-weight: 600;
}
</style>