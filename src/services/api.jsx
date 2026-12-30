import axios from 'axios'

const api = axios.create({
  baseURL: 'https://raw.githubusercontent.com/MarieleRibeiro/currency-json-server/main/'  
});


export default api;
