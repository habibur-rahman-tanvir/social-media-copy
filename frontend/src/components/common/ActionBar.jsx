import { IoMdArrowRoundBack } from "react-icons/io";

const ActionBar = ({ children, tittle = "Tittle" }) => {
  const backClick = () => {
    window.history.back();
  };

  return (
    <div className="flex justify-between items-center p-2 text-xl border-b border-b-gray-300">
      <h1 className="font-semibold text-gray-700 min-w-0 truncate">
        <span onClick={backClick} className="mr-2 text-2xl active:bg-gray-200">
          <IoMdArrowRoundBack className="inline-block" />
        </span>
        {tittle}
      </h1>
      <div>{children}</div>
    </div>
  );
};

export default ActionBar;
