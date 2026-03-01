import { AiFillMessage } from "react-icons/ai";
import {
  MdHome,
  MdNotifications,
  MdPeople,
  MdVideoLibrary,
} from "react-icons/md";

export const NAV_ITEMS = [
  {
    to: "/",
    icon: <MdHome />,
  },
  {
    to: "/people",
    icon: <MdPeople />,
  },
  {
    to: "/chat",
    icon: <AiFillMessage />,
  },
  {
    to: "/video",
    icon: <MdVideoLibrary />,
  },
  {
    to: "/notification",
    icon: <MdNotifications />,
  },
];
