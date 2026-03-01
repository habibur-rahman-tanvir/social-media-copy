import { FaCamera } from "react-icons/fa";
import ActionBar from "../../components/common/ActionBar";
import { MdWavingHand } from "react-icons/md";
import { GoPencil } from "react-icons/go";
import { Link, useNavigate } from "react-router";
import { useUser } from "../../context/user/useUser";
import profile_avatar from "../../assets/profile-avatar.png";

const EditProfile = () => {
  const { user } = useUser();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-dvh">
      <div>
        <ActionBar tittle="Edit profile" />
      </div>
      <div className="flex-1 overflow-y-scroll hide-scrollbar">
        <div>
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
                      onClick={() => navigate("avatar")}
                      className="absolute bottom-0 right-0 bg-gray-300 text-md rounded-full p-2 ring-2 ring-white"
                    >
                      <FaCamera />
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="px-3 font-serif italic"></div>
          </div>
        </div>

        <div className="px-3 space-y-8">
          <div>
            <p className="font-bold">Basic</p>
            <div>
              <Link>
                <div>
                  <h1>Name</h1>
                </div>
              </Link>
            </div>
          </div>

          <div>
            <p className="font-bold">Intro</p>
            <div>
              <Link to="bio">
                <div className="flex items-center active:bg-gray-200 active:rounded-sm p-1">
                  <MdWavingHand className="text-2xl text-black/80" />
                  <div className="flex-1 min-w-0 mx-4">
                    <strong>Bio</strong>
                    <p className="text-gray-500 truncate">{user.bio}</p>
                  </div>
                  <GoPencil className="text-xl" />
                </div>
              </Link>
            </div>
          </div>

          <div>
            <p>Personal details</p>
          </div>

          <div>
            <p>Work</p>
          </div>

          <div>
            <p>Education</p>
          </div>

          <div>
            <p>Hobbies</p>
          </div>

          <div>
            <p>Interest</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
