import api from "./api.js";

const userService = {
  getAll: async () => (await api.get("/users")).data,
  updateRole: async (id, role) => (await api.patch(`/users/${id}/role`, { role })).data,
};

export default userService;
