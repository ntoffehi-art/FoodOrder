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

  emits: ['order-done', 'cancel'],

  data() {
    return {
      name: '',
      phone: '',
      address: '',
      errorMsg: '',
    }
  },

  methods: {
    resetFields() {
      this.name = ''
      this.phone = ''
      this.address = ''
      this.errorMsg = ''
    },
    onSubmit() {
      const name = this.name.trim()
      const phone = this.phone.replace(/\s+/g, '')
      const address = this.address.trim()

      if (!name || !phone || !address) {
        this.errorMsg = 'Veuillez remplir tous les champs.'
        return
      }

      if (!/^\d{8}$/.test(phone)) {
        this.errorMsg = 'Veuillez entrer un numéro de téléphone valide (8 chiffres).'
        return
      }

      const commande = {
        name,
        phone,
        address,
        date: new Date().toLocaleString('fr-FR', {
          dateStyle: 'short',
          timeStyle: 'short',
        }),
        total: this.total,
        items: this.items.map((item) => ({ ...item })),
      }

      this.$emit('order-done', commande)
      this.resetFields()
    },
    onCancel() {
      this.resetFields()
      this.$emit('cancel')
    },
  },
}
</script>

<template>
  <form class="order-form" @submit.prevent="onSubmit">
    <h3>Informations de commande</h3>

    <p v-if="errorMsg" class="form-error">{{ errorMsg }}</p>

    <label for="name">Nom complet:</label>
    <input type="text" id="name" v-model="name" />

    <label for="phone">Téléphone (8 chiffres):</label>
    <input type="tel" id="phone" v-model="phone" placeholder="ex: 22333444" />

    <label for="address">Adresse:</label>
    <input type="text" id="address" v-model="address" />

    <p>Total à payer : {{ total }} DT</p>

    <input type="submit" value="Valider la commande" />

    <button type="button" class="btn-cancel" @click="onCancel">Annuler</button>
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

.form-error {
  margin: 0;
  padding: 8px 10px;
  border-radius: 6px;
  background: #fee2e2;
  color: #b91c1c;
  font-size: 13px;
  font-weight: 600;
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

.btn-cancel {
  padding: 10px;
  background: #e5e7eb;
  color: #374151;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
</style>
