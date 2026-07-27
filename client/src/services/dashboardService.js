import api from "./api.js";

const dashboardService = {
  getSummary: async () => (await api.get("/dashboard/summary")).data,
};

export default dashboardService;
