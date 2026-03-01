import AuthProvider from "./auth/AuthProvider";
import UserProvider from "./user/UserProvider";

const AppProviders = ({ children }) => {
  return (
    <AuthProvider>
      <UserProvider>{children}</UserProvider>
    </AuthProvider>
  );
};

export default AppProviders;
