<template>
  <div class="menu-page">
    <div class="menu-main">
      <h1 class="main-title">Order Your Favourite Food Easily</h1>

      <input
        v-model="searchQuery"
        type="text"
        placeholder="Chercher un plat..."
        class="search-input"
      />

      <div class="categories">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="cat-btn"
          :class="{ active: selectedCategory === cat }"
          @click="selectedCategory = cat"
        >
          {{ cat }}
        </button>
      </div>

      <p v-if="loading" class="info-msg">Chargement du menu...</p>
      <p v-else-if="error" class="error">{{ error }}</p>
      <p v-else-if="filteredFoods.length === 0" class="info-msg">Aucun plat trouvé.</p>
      <div v-else class="dishes-grid">
        <FoodCard
          v-for="food in filteredFoods"
          :key="food.id"
          :food="food"
          @add-to-cart="$emit('add-to-cart', $event)"
        />
      </div>
    </div>

    <aside class="side-cart">
      <div v-if="cart.length > 0">
        <h2>Mon panier</h2>

        <div v-for="item in cart" :key="item.id" class="side-item">
          <img :src="item.image" :alt="item.name" class="side-img" />
          <span class="side-name">{{ item.name }}</span>
          <div class="side-qty">
            <button type="button" @click="$emit('change-qty', item.id, -1)">-</button>
            <span>{{ item.qty }}</span>
            <button type="button" @click="$emit('change-qty', item.id, 1)">+</button>
          </div>
        </div>

        <p class="side-total">
          Total : <strong>{{ cartTotal }} DT</strong>
        </p>

        <button type="button" class="btn-commander" @click="showOrderForm = !showOrderForm">
          Commander
        </button>

        <FormComm
          v-if="showOrderForm"
          :total="cartTotal"
          :items="cart"
          @order-done="finishOrder"
          @cancel="showOrderForm = false"
        />
      </div>

      <div v-else>
        <h2>Mon panier</h2>
        <p v-if="lastOrder" class="success-msg">Commande envoyée avec succès !</p>
        <p v-else class="empty-msg">Votre panier est vide.</p>
      </div>
    </aside>
  </div>
</template>

<script>
import FoodCard from '@/components/FoodCard.vue'
import FormComm from '@/components/FormComm.vue'
import FoodService from '@/services/service.js'

export default {
  name: 'MenuView',
  inheritAttrs: false,
  components: { FoodCard, FormComm },
  props: {
    cart: {
      type: Array,
      required: true,
    },
    lastOrder: {
      type: Object,
      default: null,
    },
  },
  emits: ['add-to-cart', 'change-qty', 'order-done'],
  data() {
    return {
      foods: [],
      searchQuery: '',
      selectedCategory: 'Tous',
      categories: ['Tous', 'Pizza', 'Burger', 'Pasta', 'Salade', 'Dessert', 'Drinks'],
      showOrderForm: false,
      loading: true,
      error: '',
    }
  },
  computed: {
    filteredFoods() {
      const result = []
      const search = this.searchQuery.trim().toLowerCase()

      for (let i = 0; i < this.foods.length; i++) {
        const food = this.foods[i]

        let matchCategory = false
        if (this.selectedCategory === 'Tous' || food.category === this.selectedCategory) {
          matchCategory = true
        }

        const matchSearch = food.name.toLowerCase().includes(search)

        if (matchCategory && matchSearch) {
          result.push(food)
        }
      }
      return result
    },

    cartTotal() {
      let total = 0
      for (let i = 0; i < this.cart.length; i++) {
        total += this.cart[i].price * this.cart[i].qty
      }
      return total
    },
  },
  created() {
    FoodService.getFoods()
      .then((response) => {
        this.foods = response.data
      })
      .catch(() => {
        this.error = 'Impossible de charger le menu. Vérifiez que json-server tourne.'
      })
      .finally(() => {
        this.loading = false
      })
  },
  methods: {
    finishOrder(commande) {
      this.showOrderForm = false
      this.$emit('order-done', commande)
    },
  },
}
</script>

<style scoped>
.menu-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  display: grid;
  grid-template-columns: 1fr 310px;
  gap: 24px;
  align-items: start;
  text-align: left;
}

.main-title {
  margin: 0 0 18px;
  font-size: 28px;
  color: #111827;
}

.search-input {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  margin-bottom: 14px;
  font-size: 14px;
}

.categories {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.cat-btn {
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid #d1d5db;
  background: #ffffff;
  color: #374151;
  cursor: pointer;
  font-size: 13px;
}

.cat-btn.active {
  background: #109e68;
  color: #ffffff;
  border-color: #109e68;
}

.dishes-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.side-cart {
  background: #ffffff;
  border-radius: 12px;
  padding: 18px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
}

.side-cart h2 {
  margin: 0 0 14px;
  font-size: 18px;
}

.side-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 0;
  border-bottom: 1px solid #f3f4f6;
}

.side-img {
  width: 38px;
  height: 38px;
  object-fit: cover;
  border-radius: 6px;
}

.side-name {
  flex: 1;
  font-size: 13px;
  font-weight: 600;
}

.side-qty {
  display: flex;
  align-items: center;
  gap: 6px;
}

.side-qty button {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 1px solid #d1d5db;
  background: #ffffff;
  cursor: pointer;
}

.side-total {
  margin: 14px 0;
  font-size: 15px;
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

@media (max-width: 950px) {
  .menu-page {
    grid-template-columns: 1fr;
  }
  .dishes-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
.error {
  color: #dc2626;
}
.info-msg {
  color: #6b7280;
  font-size: 15px;
}
.success-msg {
  color: #109e68;
  font-weight: 600;
}
</style>
