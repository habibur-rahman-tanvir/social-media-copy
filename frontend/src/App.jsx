import { RouterProvider } from "react-router";
import MobileWrapper from "./components/common/MobileWrapper";
import router from "./routes";
import { Toaster } from "react-hot-toast";

const App = () => {
  return (
    <MobileWrapper>
      <Toaster position="top-center" />
      <RouterProvider router={router} />
    </MobileWrapper>
  );
};

export default App;
