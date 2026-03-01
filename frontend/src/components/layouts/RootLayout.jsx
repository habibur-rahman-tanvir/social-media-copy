import { Outlet } from "react-router";
import Header from "../common/Header";
import NavBar from "../common/NavBar";

const RootLayout = () => {
  return (
    <div className="flex flex-col h-full">
      <div className="border-b border-b-gray-200">
        <Header />
        <NavBar />
      </div>
      <div className="h-full flex-1 overflow-y-scroll hide-scrollbar">
        <Outlet />
      </div>
    </div>
  );
};

export default RootLayout;
