import { IoMdArrowRoundBack } from "react-icons/io";
import profileAvatar from "../../assets/profile-avatar.png";
import { FaLock, FaTrash } from "react-icons/fa";
import { MdArrowDropDown, MdEdit, MdOutlinePermMedia } from "react-icons/md";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../../utils/appClient";
import { AxiosError } from "axios";
import { useUser } from "../../context/user/useUser";
import ActionBar from "../../components/common/ActionBar";

const AddPost = () => {
  const textArea = useRef();
  const [isMediaSelected, setIsMediaSelected] = useState(false);
  const [imageSrc, setImageSrc] = useState(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const { user, setTrigger } = useUser();

  const handleInputMedia = (e) => {
    const file = e?.target?.files[0];
    if (file) {
      setIsMediaSelected(true);
      setImageSrc(URL.createObjectURL(file));
      setFile(file);
    } else {
      setIsMediaSelected(false);
      setFile(null);
    }
  };

  const removeMedia = () => {
    setIsMediaSelected(false);
    setImageSrc(null);
    setFile(null);
  };

  const submitPost = async () => {
    const caption = textArea.current.value;

    if (!caption && !file) {
      return toast.error("Please add some text or select a photo/videos");
    }

    setLoading(true);
    const formData = new FormData();

    if (caption) formData.append("caption", caption);
    if (file) formData.append("media", file);

    try {
      const res = await api.post("/api/profile/post", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (res.status === 201) {
        toast.success(res.data.message);
        setTrigger({});
        return window.history.back();
      } else {
        toast.error("Something went wrong!");
        console.log(res);
      }
    } catch (err) {
      if (!(err instanceof AxiosError)) throw err;

      if (err.response.status === 400) {
        toast.success(err.response.data.message);
      }
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    return () => {
      if (imageSrc) URL.revokeObjectURL(imageSrc);
    };
  }, [imageSrc]);

  return (
    <div className="flex flex-col h-dvh">
      <div>
        <ActionBar tittle="Creare post">
          <button
            onClick={submitPost}
            className={`uppercase text-blue-500 font-bold ${loading && "opacity-50 text-gray-500"}`}
          >
            Post
          </button>
        </ActionBar>
      </div>

      <div className="flex-1 overflow-y-scroll hide-scrollbar">
        <div className="flex items-center p-3">
          <img
            src={profileAvatar}
            className="w-12 rounded-full aspect-square"
          />
          <div className="ml-2">
            <p className="font-bold">{user.name}</p>
            <p
              aria-disabled="true"
              className="bg-gray-200 aria-disabled:opacity-50 aria-disabled:cursor-not-allowed font-medium py-0 px-2.5 space-x-2 rounded-lg flex items-center"
            >
              <FaLock className="text-xs" />
              <span>Only me</span>
              <MdArrowDropDown className="text-2xl" />
            </p>
          </div>
        </div>

        <div>
          <textarea
            ref={textArea}
            className="bg-gray-200 w-full placeholder:pl-1 p-1.5 text-xl resize-none caret-blue-500 focus:outline-0"
            rows="10"
            placeholder="What's on your mind?"
          ></textarea>
        </div>

        <div className="pb-18">
          {!isMediaSelected && (
            <label htmlFor="media">
              <input
                type="file"
                accept="image/*"
                onChange={handleInputMedia}
                className="sr-only"
                id="media"
              />
              <span className="p-2.5 block">
                <MdOutlinePermMedia className="inline-block text-lime-600 mr-2.5" />{" "}
                Photos/videos
              </span>
            </label>
          )}
          {isMediaSelected && (
            <div className="m-2.5 relative w-3/5">
              <img src={imageSrc} className="w-full" />
              <div className="absolute top-2 right-2 flex items-center space-x-2">
                <label htmlFor="media_edit" className="cursor-pointer">
                  <input
                    id="media_edit"
                    type="file"
                    accept="image/*"
                    onChange={handleInputMedia}
                    className="sr-only"
                  />
                  <span className="text-white inline-flex items-center justify-center text-sm bg-black/40 p-2 rounded-full">
                    <MdEdit />
                  </span>
                </label>
                <button
                  onClick={removeMedia}
                  className="text-white inline-flex items-center justify-center text-sm bg-black/40 p-2 rounded-full"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          )}
        </div>

        <button
          onClick={submitPost}
          disabled={loading}
          className={`bg-blue-500 text-white uppercase absolute bottom-4 inset-x-4 rounded-lg font-semibold text-2xl p-2.5 ${loading && "opacity-50 bg-gray-500"}`}
        >
          Post
        </button>
      </div>
    </div>
  );
};

export default AddPost;
