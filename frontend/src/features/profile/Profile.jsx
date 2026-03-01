import { Link } from "react-router";
import TittleBar from "../../components/common/ActionBar";
import { FaCamera, FaPen, FaSearch } from "react-icons/fa";
import { BsThreeDots } from "react-icons/bs";
import { useUser } from "../../context/user/useUser";
import { useNavigate } from "react-router";

import profile_avatar from "../../assets/profile-avatar.png";

const Profile = () => {
  const { user } = useUser();

  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-dvh">
      <div>
        <TittleBar tittle={user.name}>
          <div className="flex space-x-2 *:active:bg-gray-300 *:p-1.5 *:rounded-full">
            <Link to="edit">
              <FaPen />
            </Link>
            <Link>
              <FaSearch />
            </Link>
            <Link>
              <BsThreeDots />
            </Link>
          </div>
        </TittleBar>
      </div>

      <div className="flex-1 overflow-y-scroll hide-scrollbar">
        <div>
          <div className="aspect-3/1 bg-gray-400 relative">
            {/* <img
            src="https://timelinecovers.pro/facebook-cover/download/Best-Covers-For-Facebook-Timeline-sunflower.jpg"
            alt=""
            className="w-full h-full object-cover"
          /> */}
            <button className="absolute bottom-2 right-2 bg-gray-300 text-md rounded-full p-2 ring-2 ring-white">
              <FaCamera />
            </button>
          </div>
          <div>
            <div className="flex items-center pl-4">
              <div className="-translate-y-4">
                <div className="relative">
                  <img
                    // src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdZnloW_sLiqCqQ_YIP3YDmLpaDQOt52Amtg&s"
                    src={user.avatar?.url ? user.avatar.url : profile_avatar}
                    alt=""
                    className="aspect-square border border-gray-600 ring-4 ring-white object-cover object-center rounded-full size-24"
                  />
                  <button
                    onClick={() => navigate("edit/avatar")}
                    className="absolute bottom-0 right-0 bg-gray-300 text-md rounded-full p-2 ring-2 ring-white"
                  >
                    <FaCamera />
                  </button>
                </div>
              </div>
              <div className="pl-4">
                <h1 className="font-black">{user.name}</h1>
                <p className="font-mono">
                  <span className="font-black">4k</span> friends ·{" "}
                  <span className="font-black">{user.numOfPost}</span> posts
                </p>
              </div>
            </div>
          </div>
          <div className="px-3 font-serif italic">
            <p className="whitespace-pre-wrap">{user.bio}</p>
          </div>
          <div className="flex p-3 space-x-2">
            <button
              onClick={() => navigate("/profile/addpost")}
              className="bg-blue-500 text-white flex-1 text-lg rounded-md font-semibold py-1"
            >
              + Add post
            </button>
            <button
              onClick={() => navigate("edit")}
              className="bg-gray-300 active:bg-gray-500 text-black flex-1 text-lg rounded-md font-semibold py-1"
            >
              Edit profile
            </button>
          </div>
        </div>

        <div>Info</div>
        <div className="h-screen">Post</div>
      </div>
    </div>
  );
};

export default Profile;
