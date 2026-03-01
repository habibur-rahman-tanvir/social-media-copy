import { useEffect, useMemo, useState } from "react";
import { UserContext } from "./UserContext";
import { api } from "../../utils/appClient";

const UserProvider = ({ children }) => {
  const [user, setUser] = useState({});
  const [trigger, setTrigger] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/api/profile/info");
        setUser(res.data);
      } catch (err) {
        console.log(err);
      }
    })();
  }, [trigger]);

  const value = useMemo(() => ({ user, setTrigger }), [user]);

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export default UserProvider;
