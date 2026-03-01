import { Outlet } from "react-router";
import CustomEvent from "../../core/CustomEvent";

const EventLayout = () => {
  return (
    <CustomEvent>
      <div className="select-none">
        <Outlet />
      </div>
    </CustomEvent>
  );
};

export default EventLayout;
