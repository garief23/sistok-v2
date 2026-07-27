import { useAuthContext } from "../context/AuthContext.jsx";

// Thin re-export so components import from `hooks/` consistently,
// matching the folder convention requested for the project.
export default function useAuth() {
  return useAuthContext();
}
