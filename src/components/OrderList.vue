<script>
export default {
  name: 'OrderList',
  props: {
    orders: {
      type: Array,
      required: true,
    },
  },
  emits: ['delete-order'],
}
</script>

<template>
  <div class="order-list">
    <h3>Historique des commandes</h3>
    <p v-if="orders.length === 0">Aucune commande.</p>

    <div v-else class="orders-grid">
      <div v-for="(order, index) in orders" :key="order.id || index" class="order-card">
        <div class="order-header">
          <div>
            <p class="order-name">{{ order.name }}</p>
            <p v-if="order.date" class="order-meta">{{ order.date }}</p>
          </div>
          <button
            v-if="order.id !== undefined"
            type="button"
            class="btn-remove-order"
            @click="$emit('delete-order', order.id)"
          >
            Supprimer
          </button>
        </div>

        <p v-if="order.phone || order.address" class="order-meta">
          <span v-if="order.phone">Tél : {{ order.phone }}</span>
          <span v-if="order.phone && order.address"> — </span>
          <span v-if="order.address">{{ order.address }}</span>
        </p>

        <ul>
          <li v-for="item in order.items || []" :key="item.id">{{ item.name }} x{{ item.qty }}</li>
        </ul>

        <p class="order-total">Total : {{ order.total }} DT</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.order-list {
  margin-top: 28px;
  font-size: 14px;
}

.orders-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.order-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 14px 16px;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 6px;
}

.order-name {
  margin: 0;
  font-weight: 700;
  font-size: 15px;
}

.order-meta {
  margin: 2px 0 6px;
  color: #6b7280;
  font-size: 13px;
}

.btn-remove-order {
  padding: 5px 10px;
  border: none;
  border-radius: 6px;
  background: #fee2e2;
  color: #b91c1c;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.btn-remove-order:hover {
  background: #fecaca;
}

.order-card ul {
  margin: 6px 0;
  padding-left: 18px;
}

.order-total {
  margin: 6px 0 0;
  font-weight: 700;
  color: #109e68;
}
</style>
