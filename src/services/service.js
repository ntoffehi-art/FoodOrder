import axios from 'axios'

const apiClient = axios.create({
  baseURL: 'http://localhost:3000',
  withCredentials: false,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

export default {
  getFoods() {
    return apiClient.get('/foods')
  },
  getOrders() {
    return apiClient.get('/orders')
  },
  postOrder(order) {
    return apiClient.post('/orders', order)
  },
  deleteOrder(id) {
    return apiClient.delete(`/orders/${id}`)
  },
}
