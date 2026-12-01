import axios from 'axios'

const apiClient = axios.create({
  baseURL: 'http://10.180.67.99:3000',
  withCredentials: false,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json'
  }
})

export default {
  getFoods() {
    return apiClient.get('/foods')
  }
}