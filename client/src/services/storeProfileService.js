import api from "./api.js";

const storeProfileService = {
  get: async () => (await api.get("/store-profile")).data,
  update: async (payload) => (await api.put("/store-profile", payload)).data,
};

export default storeProfileService;
