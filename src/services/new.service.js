// services/sourceService.js
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export async function fetchAllNews() {
  const res = await axios.get(`${API_URL}/get-news`);
  if (res.status !== 200) {
    throw new Error(`Error fetching news: ${res.statusText}`);
  }
  return res.data;
}


export async function fetchNewsByCategory(category) {
  const res = await axios.get(`${API_URL}/get-news/category/${category}`);
  if (res.status !== 200) {
    throw new Error(`Error fetching news: ${res.statusText}`);
  }
  return res.data;
}


export async function fetchNewsByType(type) {
  const res = await axios.get(`${API_URL}/get-news/type/${type}`);
  if (res.status !== 200) {
    throw new Error(`Error fetching news: ${res.statusText}`);
  }
  return res.data;
}

