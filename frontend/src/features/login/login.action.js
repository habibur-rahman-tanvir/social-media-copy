import { redirect } from "react-router";
import { api } from "../../utils/appClient";
import { AxiosError } from "axios";
import { normalizeFieldErrors } from "../../utils/normalizeErrors";

const loginAction = async ({ request }) => {
  let formData = await request.formData();

  let email = formData.get("email");
  let password = formData.get("password");

  try {
    const res = await api.post("/api/auth/login", { email, password });
    if (res.status === 200) {
      localStorage.removeItem("accessToken");
      return redirect("/");
    }
  } catch (err) {
    if (err instanceof AxiosError) {
      if (err.response.status === 401) {
        return { errMessage: err.response.data.message };
      }

      if (err.response.status === 400 && err.response.data.errors) {
        return normalizeFieldErrors(err.response.data.errors);
      }
    } else {
      throw err;
    }
  }

  return {};
};

export { loginAction };
