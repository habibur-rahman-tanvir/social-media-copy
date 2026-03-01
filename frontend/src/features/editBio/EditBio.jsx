import { FaEarthAsia } from "react-icons/fa6";
import ActionBar from "../../components/common/ActionBar";
import { useEffect, useState } from "react";
import { useUser } from "../../context/user/useUser";
import { api } from "../../utils/appClient";
import toast from "react-hot-toast";

const EditBio = () => {
  const { user, setTrigger } = useUser();
  let originalBio = user?.bio || "";
  const [inputBio, setInputBio] = useState(originalBio);
  const [loading, setLoading] = useState(false);

  let isChanged = inputBio !== originalBio;

  useEffect(() => {
    setInputBio(originalBio);
  }, [originalBio]);

  const handleInput = (e) => {
    setInputBio(e.target.value);
  };

  const handleUpdateBio = async () => {
    setLoading(true);
    const toastId = toast.loading("Updating...");
    try {
      const res = await api.post("/api/profile/bio", { bio: inputBio });
      if (res.status === 200) {
        setTrigger({});
        window.history.back();
        return toast.success(res.data.message);
      }
      toast.error("Woooops");
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
      toast.dismiss(toastId);
    }
  };

  return (
    <div className="flex flex-col h-dvh">
      <div>
        <ActionBar tittle="Intro" />
      </div>

      <div className="flex-1 overflow-y-scroll hide-scrollbar">
        <div className="p-4">
          <strong className="block mb-3 text-black/80">Add a bio</strong>
          <div className="mb-10">
            <p className="text-gray-500 mb-1">Introduce yourself</p>
            <textarea
              className="border font-serif italic w-full placeholder:pl-1 hide-scrollbar caret-blue-500 px-2 focus:outline-none border-gray-300 rounded-xl resize-none"
              rows={5}
              value={inputBio}
              maxLength={101}
              placeholder="Write your bio here..."
              onChange={handleInput}
            ></textarea>
            <p className="text-gray-500 flex items-center gap-2">
              <span className="text-sm">
                <FaEarthAsia />
              </span>
              <span>Public · {inputBio.length}/101</span>
            </p>
          </div>
          <button
            disabled={!isChanged || loading}
            onClick={handleUpdateBio}
            className="text-white w-full rounded-lg font-semibold py-1 bg-blue-500 disabled:bg-gray-400 disabled:opacity-60"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditBio;
