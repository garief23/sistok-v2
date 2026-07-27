import api from "./api.js";

const supplierService = {
  getAll: async (params) => (await api.get("/suppliers", { params })).data,
  create: async (payload) => (await api.post("/suppliers", payload)).data,
  update: async (id, payload) => (await api.put(`/suppliers/${id}`, payload)).data,
  remove: async (id) => (await api.delete(`/suppliers/${id}`)).data,
};

export default supplierService;
