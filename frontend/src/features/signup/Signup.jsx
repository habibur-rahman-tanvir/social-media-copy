import { IoMdArrowRoundBack, IoMdEye, IoMdEyeOff } from "react-icons/io";
import { Form, Link, useActionData, useNavigation } from "react-router";
import logo from "../../assets/logo.png";
import { useState } from "react";

const Signup = () => {
  const [showPass, setShowPass] = useState(false);

  const navigtion = useNavigation();
  const isLoading = navigtion.formAction === "/signup";

  const actionData = useActionData();
  const errors = actionData?.errors || {};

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
        <Form action="/signup" method="POST" className="p-3 space-y-5">
          <div>
            <input
              type="text"
              name="name"
              placeholder="Full name"
              required={true}
              disabled={isLoading}
              className="border focus:outline-0 border-gray-200 w-full text-2xl rounded-xl p-2"
            />
            {errors.name && (
              <p className="text-red-500 ml-2 text-sm italic">{errors.name}</p>
            )}
          </div>
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              required={true}
              disabled={isLoading}
              className="border focus:outline-0 border-gray-200 w-full text-2xl rounded-xl p-2"
            />
            {errors.email && (
              <p className="text-red-500 ml-2 text-sm italic">{errors.email}</p>
            )}
          </div>
          <div>
            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                name="password"
                placeholder="Password"
                minLength={8}
                maxLength={32}
                required={true}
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
            {errors.password && (
              <p className="text-red-500 ml-2 text-sm italic">
                {errors.password}
              </p>
            )}
          </div>
          <div>
            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm password"
                minLength={8}
                maxLength={32}
                required={true}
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
            {errors.confirmPassword && (
              <p className="text-red-500 italic font-light ml-2">
                {errors.confirmPassword}
              </p>
            )}
          </div>
          <input
            type="submit"
            value="Create account"
            disabled={isLoading}
            className={`w-full bg-blue-500 text-white rounded-4xl p-2 ${isLoading ? "opacity-25" : "opacity-100"}`}
          />
        </Form>
      </div>

      <div className="p-5">
        <Link to="/login">
          <button className="text-blue-500 border border-blue-500 w-full rounded-full p-1.5">
            Login another account
          </button>
        </Link>
        <footer className="text-center text-gray-600/70 mt-5 font-bold">
          SocialNet
        </footer>
      </div>
    </div>
  );
};

export default Signup;
