import { useContext } from "react";
import { UserContext } from "../user/UserContext";

export const useAuth = () => {
  return useContext(UserContext);
};
