import axios from 'axios';

const api = axios.create({
  // ATENÇÃO: Use o IP da sua máquina, não use localhost
  // No Windows, rode 'ipconfig' no terminal para descobrir
  baseURL: 'http://192.168.3.16:3000' 
});

export default api;