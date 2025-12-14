import api from "../api/api";

export const getSweets = () => {
  return api.get("/sweets");
};

export const searchSweets = (params) => {
  return api.get("/sweets/search", { params });
};

export const purchaseSweet = (id) => {
  return api.post(`/sweets/${id}/purchase`);
};

export const addSweet = (data) => {
  return api.post("/sweets", data);
};

export const updateSweet = (id, data) => {
  return api.put(`/sweets/${id}`, data);
};

export const deleteSweet = (id) => {
  return api.delete(`/sweets/${id}`);
};

export const restockSweet = (id, amount) => {
  return api.post(`/sweets/${id}/restock`, { amount });
};