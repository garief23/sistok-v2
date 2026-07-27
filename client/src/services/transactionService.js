import api from "./api.js";

const transactionService = {
  getAll: async (params) => (await api.get("/transactions", { params })).data,
  create: async (payload) => (await api.post("/transactions", payload)).data,
  findByBarcode: async (sku) => (await api.get(`/products/barcode/${sku}`)).data,
};

export default transactionService;
