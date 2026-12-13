<script>
export default {
  name: 'FormComm',

  props: {
    total: Number,
    items: {
      type: Array,
      required: true,
    },
  },

  data() {
    return {
      name: '',
      phone: '',
      address: '',
    }
  },

  methods: {
    onSubmit() {
      if (this.name === '' || this.phone === '' || this.address === '') {
        alert('Veuillez remplir tous les champs.')
        return
      }

      let commande = {
        name: this.name,
        phone: this.phone,
        address: this.address,
        total: this.total,
        items: this.items,
      }

      this.$emit('order-done', commande)

      this.name = ''
      this.phone = ''
      this.address = ''
    },
  },
}
</script>

<template>
  <form class="order-form" @submit.prevent="onSubmit">
    <h3>Informations de commande</h3>

    <label for="name">Nom complet:</label>
    <input type="text" id="name" v-model="name" />

    <label for="phone">Téléphone:</label>
    <input type="tel" id="phone" v-model="phone" />

    <label for="address">Adresse:</label>
    <input type="text" id="address" v-model="address" />

    <p>Total à payer : {{ total }} DT</p>

    <input type="submit" value="Valider la commande" />

    <input type="reset" value="Annuler" />
  </form>
</template>

<style scoped>
.order-form {
  background: white;
  padding: 20px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.order-form input:not([type='submit']) {
  padding: 9px;
  border: 1px solid #ccc;
  border-radius: 6px;
}

.order-form input[type='submit'] {
  padding: 10px;
  background: #109e68;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
</style>
