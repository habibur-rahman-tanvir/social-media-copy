import { MdDeleteForever, MdOutlinePhoto } from "react-icons/md";
import ActionBar from "../../components/common/ActionBar";
import { useEffect, useRef, useState } from "react";
import profile_avatar from "../../assets/profile-avatar.png";
import toast from "react-hot-toast";
import { api } from "../../utils/appClient";
import { useUser } from "../../context/user/useUser";
import { AxiosError } from "axios";

const UpdateAvatar = () => {
  const { user, setTrigger } = useUser();
  const currentAvatar = user.avatar?.url;

  const imgInputBtn = useRef();
  const [file, setFile] = useState(null);
  const [imgSrc, setImgSrc] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileInput = (e) => {
    const _file = e.target.files[0];
    if (!_file) return;

    setFile(_file);
    setImgSrc(URL.createObjectURL(_file));
  };

  const handleUpdate = async () => {
    if (!file) {
      toast.error("Please select an image");
      imgInputBtn.current.click();
      return;
    }

    let fileType = file.type;
    if (!fileType.startsWith("image/"))
      return toast.error("File must be an image");

    setLoading(true);
    const toastId = toast.loading("Updating...");
    try {
      const formData = new FormData();
      formData.append("avatar", file);
      const res = await api.post("/api/profile/avatar", formData);
      if (res.status === 200) {
        setTrigger({});
        toast.success(res.data.message);
        window.history.back();
        return;
      }
      toast.error("Woops");
    } catch (err) {
      console.log(err);
      if (err instanceof AxiosError) {
        toast.error(err.response?.data?.message);
      } else {
        throw err;
      }
    } finally {
      setLoading(false);
      toast.dismiss(toastId);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    const toastId = toast.loading("Removing profile...");
    try {
      const res = await api.delete("/api/profile/avatar");
      if (res.status === 200) {
        setTrigger({});
        toast.success(res.data.message);
        window.history.back();
        return;
      }
      toast.error("Woops");
    } catch (err) {
      console.log(err);
      if (err instanceof AxiosError) {
        toast.error(err.response?.data?.message);
      } else {
        throw err;
      }
    } finally {
      setLoading(false);
      toast.dismiss(toastId);
    }
  };

  // useEffect(() => {
  //   imgInputBtn.current.click();
  // }, []);

  useEffect(() => {
    return () => {
      if (imgSrc) {
        URL.revokeObjectURL(imgSrc);
      }
    };
  }, [imgSrc]);

  return (
    <div className="flex relative flex-col h-dvh">
      <div>
        <ActionBar tittle="Preview profile picture">
          <div className={`flex gap-1 ${loading && "opacity-25"}`}>
            <input
              ref={imgInputBtn}
              disabled={loading}
              className="sr-only"
              type="file"
              accept="image/*"
              id="change-photo"
              onChange={handleFileInput}
            />
            <label
              className="flex items-center truncate text-black gap-1 text-sm bg-gray-300 active:bg-gray-100 rounded-md py-0.5 px-1"
              htmlFor="change-photo"
            >
              <MdOutlinePhoto className="text-lg" />
              <span>Change photo</span>
            </label>

            <button
              disabled={loading}
              onClick={handleDelete}
              className="bg-gray-300 rounded-md text-black/80 py-0.5 px-1 active:bg-gray-100"
            >
              <MdDeleteForever />
            </button>
          </div>
        </ActionBar>
      </div>

      <div className="flex-1 overflow-x-scroll hide-scrollbar">
        <div>
          <div className="aspect-square p-2">
            <img
              src={
                imgSrc ? imgSrc : currentAvatar ? currentAvatar : profile_avatar
              }
              alt=""
              className="w-full object-cover rounded-full object-center h-full"
            />
          </div>

          <div className="absolute p-3 bottom-0 bg-white inset-x-0">
            <button
              disabled={loading}
              onClick={handleUpdate}
              className={`mb-1 w-full text-white text-xl rounded-md p-1 bg-blue-500 ${loading && "bg-gray-400 opacity-55"}`}
            >
              {loading ? "Upadating..." : "Update"}
            </button>

            <button
              disabled={loading}
              onClick={() => window.history.back()}
              className="bg-gray-300 w-full text-gray-700 active:bg-gray-100 text-lg rounded-md"
            >
              Skip
            </button>
            <p className="text-center text-sm mt-2 text-gr text-gray-500 italic font-sans">
              Your profile picture is public
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateAvatar;
