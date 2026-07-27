import api from "./api.js";

const authService = {
  login: async (credentials) => {
    const { data } = await api.post("/auth/login", credentials);
    return data; // { user, accessToken, refreshToken }
  },
  register: async (payload) => {
    const { data } = await api.post("/auth/register", payload);
    return data;
  },
};

export default authService;
