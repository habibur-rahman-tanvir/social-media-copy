import toast from "react-hot-toast";
import { api } from "../../utils/appClient";
import { AxiosError } from "axios";
import { useNavigate } from "react-router";

const Logout = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const logoutConfirmed = confirm("Are you sure, you want to logout?");
    if (!logoutConfirmed) return;

    try {
      const res = await api.post("/api/auth/logout");
      if (res.status === 200) {
        localStorage.removeItem("accessToken");
        toast.success(res.data.message);
        navigate("/login", { replace: true });
      } else {
        toast.error("Woops");
      }
    } catch (err) {
      if (err instanceof AxiosError && err.response.status === 500) {
        toast.error(err.response.data?.message);
      } else {
        throw err;
      }
    }
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <button
        onClick={handleLogout}
        className="uppercase text-3xl active:shadow-none font-black p-3 shadow-md/100 text-white bg-purple-700 rounded-xl"
      >
        Logout
      </button>
    </div>
  );
};

export default Logout;
