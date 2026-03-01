import { redirect } from "react-router";
import { api } from "../../utils/appClient";
import { AxiosError } from "axios";
import { normalizeFieldErrors } from "../../utils/normalizeErrors";

const signupAction = async ({ request }) => {
  let formData = await request.formData();

  let name = formData.get("name");
  let email = formData.get("email");
  let password = formData.get("password");
  let confirmPassword = formData.get("confirmPassword");

  if (password !== confirmPassword)
    return { errors: { confirmPassword: "Passwords do not match" } };

  try {
    const res = await api.post("/api/auth/signup", { name, email, password });
    if (res.status === 201) {
      return redirect("/login");
    }
  } catch (err) {
    if (err instanceof AxiosError) {
      if (err.response?.data?.errors) {
        return { errors: normalizeFieldErrors(err.response.data.errors) };
      }
    } else {
      throw err;
    }
  }

  return {};
};

export { signupAction };
