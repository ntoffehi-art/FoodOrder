<script>
import OrderList from '../components/OrderList.vue'
import FormComm from '../components/FormComm.vue'

export default {
  name: 'CartView',
  inheritAttrs: false,
  components: { OrderList, FormComm },
  props: {
    cart: { type: Array, required: true },
    orders: { type: Array, default: () => [] },
    lastOrder: { type: Object, default: null },
  },
  emits: ['change-qty', 'remove-from-cart', 'order-done', 'delete-order'],
  data() {
    return {
      showOrderForm: false,
    }
  },
  computed: {
    total() {
      let sum = 0
      for (let i = 0; i < this.cart.length; i++) {
        sum += this.cart[i].price * this.cart[i].qty
      }
      return sum
    },
  },
  methods: {
    subtotal(item) {
      return item.price * item.qty
    },
    finishOrder(commande) {
      this.showOrderForm = false
      this.$emit('order-done', commande)
    },
  },
}
</script>

<template>
  <div class="cart-page">
    <h1>Mon Panier</h1>

    <p v-if="cart.length === 0 && !lastOrder">Votre panier est vide.</p>

    <p v-if="cart.length === 0 && lastOrder" class="message">Commande envoyée avec succès</p>

    <div v-if="cart.length > 0" class="panier">
      <div v-for="item in cart" :key="item.id" class="cart-card">
        <div class="card-top">
          <img :src="item.image" :alt="item.name" class="cart-img" />
          <div class="item-info">
            <h3>{{ item.name }}</h3>
            <p class="price">{{ item.price }} DT</p>
            <p class="subtotal">Sous-total : {{ subtotal(item) }} DT</p>
            <div class="qty-row">
              <button @click="$emit('change-qty', item.id, -1)">-</button>
              <span class="qty-num">{{ item.qty }}</span>
              <button @click="$emit('change-qty', item.id, 1)">+</button>
            </div>
          </div>
        </div>

        <button class="btn-delete" @click="$emit('remove-from-cart', item.id)">Supprimer</button>
      </div>

      <h2 class="total">Total : {{ total }} DT</h2>

      <button type="button" class="btn-commander" @click="showOrderForm = !showOrderForm">
        Commander
      </button>

      <FormComm
        v-if="showOrderForm"
        :total="total"
        :items="cart"
        @order-done="finishOrder"
        @cancel="showOrderForm = false"
      />
    </div>

    <OrderList
      v-if="orders.length > 0"
      :orders="orders"
      @delete-order="$emit('delete-order', $event)"
    />
  </div>
</template>

<style scoped>
.cart-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 30px 20px;
  text-align: left;
}

.cart-page h1 {
  margin-bottom: 20px;
}

.panier {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.cart-card {
  background: #ffffff;
  border-radius: 12px;
  padding: 18px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
}

.card-top {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-bottom: 14px;
  text-align: left;
}

.cart-img {
  width: 70px;
  height: 70px;
  object-fit: cover;
  border-radius: 10px;
  flex-shrink: 0;
}

.item-info h3 {
  margin: 0 0 4px;
  font-size: 16px;
}

.price,
.subtotal {
  margin: 0 0 6px;
  font-size: 14px;
}

.qty-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 6px;
}

.qty-row button {
  width: 30px;
  height: 30px;
  border-radius: 6px;
  border: 1px solid #d1d5db;
  background: #ffffff;
  cursor: pointer;
}

.qty-num {
  font-weight: 700;
  min-width: 20px;
  text-align: center;
}

.btn-delete {
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 8px;
  background: #109e68;
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.btn-delete:hover {
  background: #0d8255;
}

.total {
  margin-top: 16px;
  font-size: 20px;
}
.message {
  color: #109e68;
  font-weight: 600;
}

.btn-commander {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 10px;
  background: #109e68;
  color: #ffffff;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
}

.btn-commander:hover {
  background: #0d8255;
}
</style>
