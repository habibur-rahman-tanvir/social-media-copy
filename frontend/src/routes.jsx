import { createBrowserRouter } from "react-router";
import RootLayout from "./components/layouts/RootLayout";
import Feed from "./features/feed/Feed";
import AddPost from "./features/addPost/AddPost";
import Login from "./features/login/Login";
import Signup from "./features/signup/Signup";
import { signupAction } from "./features/signup/signup.action";
import { loginAction } from "./features/login/login.action";
import EventLayout from "./components/layouts/EventLayout";
import Logout from "./features/logout/Logout";
import EditBio from "./features/editBio/EditBio";
import UpdateAvatar from "./features/updateAvatar/UpdateAvatar";

const router = createBrowserRouter([
  {
    Component: EventLayout,
    children: [
      {
        path: "/",
        Component: RootLayout,
        children: [
          {
            index: true,
            Component: Feed,
          },
          {
            path: "/people",
            element: <p>People</p>,
          },
          {
            path: "/chat",
            element: <p>chat</p>,
          },
          {
            path: "/video",
            element: <p>video</p>,
          },
          {
            path: "/notification",
            element: <p>notification</p>,
          },
        ],
      },
      {
        path: "/profile",
        children: [
          {
            index: true,
            lazy: async () => {
              const Profile = (await import("./features/profile/Profile"))
                .default;
              return {
                Component: Profile,
              };
            },
            hydrateFallbackElement: <p>Loading...</p>,
          },
          {
            path: "addpost",
            Component: AddPost,
          },
          {
            path: "edit",
            children: [
              {
                index: true,
                lazy: async () => {
                  const EditProfile = (
                    await import("./features/editProfile/EditProfile")
                  ).default;
                  return {
                    Component: EditProfile,
                  };
                },
              },
              {
                path: "bio",
                Component: EditBio,
              },
              {
                path: "avatar",
                Component: UpdateAvatar,
              },
            ],
          },
        ],
      },
      {
        path: "/signup",
        Component: Signup,
        action: signupAction,
      },
      {
        path: "/login",
        Component: Login,
        action: loginAction,
      },
      {
        path: "/logout",
        Component: Logout,
      },
      {
        path: "*",
        element: <p>404 - Not found</p>,
      },
    ],
  },
]);

export default router;
