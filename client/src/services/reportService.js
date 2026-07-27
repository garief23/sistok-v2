import api from "./api.js";

const reportService = {
  getSalesSummary: async (params) => (await api.get("/reports/summary", { params })).data,
  getTopProducts: async (params) => (await api.get("/reports/top-products", { params })).data,
  getStockHistory: async (params) => (await api.get("/reports/stock-history", { params })).data,
};

export default reportService;
