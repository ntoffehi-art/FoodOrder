<script>
import FoodService from '@/services/service.js'
export default {
  name: 'App',
  data() {
    return {
      //lire de panier de localstorage ou []
      cart: JSON.parse(localStorage.getItem('cart')) || [],
      orders: [],
      lastOrder: null,
    }
  },
  created() {
    FoodService.getOrders()
      .then((response) => {
        this.orders = response.data
      })
      .catch(() => {})
  },
  computed: {
    cartCount() {
      let total = 0
      for (let i = 0; i < this.cart.length; i++) {
        total += this.cart[i].qty
      }
      return total
    },
  },

  methods: {
    //save le panier dans localStorage
    saveCart() {
      localStorage.setItem('cart', JSON.stringify(this.cart))
    },
    addToCart(food) {
      this.lastOrder = null
      for (let i = 0; i < this.cart.length; i++) {
        if (this.cart[i].id === food.id) {
          this.cart[i].qty++
          this.saveCart()
          return
        }
      }
      this.cart.push({
        id: food.id,
        name: food.name,
        price: food.price,
        image: food.image,
        qty: 1,
      })
      this.saveCart()
    },

    changeQty(id, delta) {
      for (let i = 0; i < this.cart.length; i++) {
        if (this.cart[i].id === id) {
          this.cart[i].qty += delta
          if (this.cart[i].qty <= 0) {
            this.cart.splice(i, 1)
          }
          this.saveCart()
          return
        }
      }
    },
    removeFromCart(id) {
      for (let i = 0; i < this.cart.length; i++) {
        if (this.cart[i].id === id) {
          this.cart.splice(i, 1)
          this.saveCart()
          return
        }
      }
    },
    saveOrder(commande) {
      FoodService.postOrder(commande)
        .then((response) => {
          const savedOrder = response.data || commande
          this.orders.push(savedOrder)
          this.lastOrder = savedOrder
          this.cart = []
          this.saveCart()
        })
        .catch(() => {
          alert("Erreur : la commande n'a pas été enregistrée. Vérifiez que json-server tourne.")
        })
    },
    deleteOrder(id) {
      FoodService.deleteOrder(id)
        .then(() => {
          this.orders = this.orders.filter((order) => order.id !== id)
        })
        .catch(() => {
          alert('Erreur : impossible de supprimer la commande.')
        })
    },
  },
}
</script>

<template>
  <div id="layout">
    <header class="topbar">
      <RouterLink :to="{ name: 'HomeView' }" class="brand">
        <img src="@/assets/images/logo.jpg" alt="Logo" class="logo" />
        Food Order
      </RouterLink>

      <nav class="nav-links">
        <RouterLink :to="{ name: 'HomeView' }">Accueil</RouterLink>
        <RouterLink :to="{ name: 'MenuView' }">Menu</RouterLink>
        <RouterLink :to="{ name: 'CartView' }" class="cart-link">
          Panier <span class="badge">{{ cartCount }}</span>
        </RouterLink>
      </nav>
    </header>

    <RouterView
      :cart="cart"
      :orders="orders"
      :last-order="lastOrder"
      @add-to-cart="addToCart"
      @change-qty="changeQty"
      @remove-from-cart="removeFromCart"
      @order-done="saveOrder"
      @delete-order="deleteOrder"
    />
  </div>
</template>

<style>
body {
  margin: 0;
  background: #f5f7f6;
  font-family:
    system-ui,
    -apple-system,
    sans-serif;
  color: #111827;
}

.topbar {
  background: #ffffff;
  padding: 14px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.05);
}

.brand {
  text-decoration: none;
  font-size: 20px;
  font-weight: 800;
  color: #e67e22;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 20px;
}

.nav-links a {
  text-decoration: none;
  color: #374151;
  font-weight: 600;
}

.nav-links a.router-link-exact-active {
  color: #109e68;
}

.badge {
  background: #f39c12;
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 999px;
  margin-left: 4px;
}
img.logo {
  width: 50px;
  height: 50px;
  margin-right: 8px;
}
</style>
