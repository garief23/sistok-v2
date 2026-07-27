import api from "./api.js";

const productService = {
  getAll: async (params) => (await api.get("/products", { params })).data,
  getById: async (id) => (await api.get(`/products/${id}`)).data,
  create: async (payload) => (await api.post("/products", payload)).data,
  update: async (id, payload) => (await api.put(`/products/${id}`, payload)).data,
  remove: async (id) => (await api.delete(`/products/${id}`)).data,
  uploadPhoto: async (id, file) => {
    const form = new FormData();
    form.append("photo", file);
    return (await api.post(`/products/${id}/photo`, form, {
      headers: { "Content-Type": "multipart/form-data" },
    })).data;
  },
};

export default productService;
