import { IoMdArrowRoundBack, IoMdEye, IoMdEyeOff } from "react-icons/io";
import { Form, Link, useActionData, useNavigation } from "react-router";
import logo from "../../assets/logo.png";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const Login = () => {
  const [showPass, setShowPass] = useState(false);

  const navigtion = useNavigation();
  const isLoading = navigtion.formAction === "/login";

  const actionData = useActionData();

  useEffect(() => {
    if (actionData?.errMessage) {
      toast.error(actionData.errMessage);
    }
  }, [actionData]);

  return (
    <div className="h-full justify-between flex flex-col">
      <div className="p-2">
        <button className="text-2xl">
          <IoMdArrowRoundBack />
        </button>
      </div>

      <div>
        <p className="text-center text-gray-400">English (US)</p>
      </div>

      <div className="flex justify-center flex-1 items-center">
        <img
          src={logo}
          alt="SocialNet logo"
          className="w-32 grayscale-75 aspect-square"
        />
      </div>

      <div className="flex-2">
        <Form action="/login" method="POST" className="p-3 space-y-5">
          <input
            type="email"
            name="email"
            required={true}
            placeholder="Email"
            disabled={isLoading}
            className="border focus:outline-0 border-gray-200 w-full text-2xl rounded-xl p-2"
          />
          <div className="relative">
            <input
              type={showPass ? "text" : "password"}
              name="password"
              required={true}
              minLength={8}
              maxLength={32}
              placeholder="Password"
              disabled={isLoading}
              className="border focus:outline-0 pr-9 border-gray-200 w-full text-2xl rounded-xl p-2"
            />
            <label
              htmlFor="show"
              className="absolute cursor-pointer right-2 flex items-center inset-y-2"
            >
              <input
                type="checkbox"
                id="show"
                onChange={(e) => setShowPass(e.target.checked)}
                className="sr-only"
              />
              <span
                className={`text-2xl ${showPass ? "text-black" : "text-gray-500/75"}`}
              >
                {showPass ? <IoMdEye /> : <IoMdEyeOff />}
              </span>
            </label>
          </div>
          <input
            type="submit"
            value="Log in"
            disabled={isLoading}
            className={`w-full bg-blue-500 text-white rounded-4xl p-2 ${isLoading ? "opacity-25" : "opacity-100"}`}
          />
          <p className="text-center">
            <span className="text-black/50">Forgot password?</span>
          </p>
        </Form>
      </div>

      <div className="p-5">
        <Link to="/signup">
          <button className="text-blue-500 border border-blue-500 w-full rounded-full p-1.5">
            Create a new account
          </button>
        </Link>
        <footer className="text-center text-gray-600/70 mt-5 font-bold">
          SocialNet
        </footer>
      </div>
    </div>
  );
};

export default Login;
