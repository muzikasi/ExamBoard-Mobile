import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage'
import config from '../config.js'

const instance = axios.create({
  baseURL: config.BASE_URL,
})

instance.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default instance