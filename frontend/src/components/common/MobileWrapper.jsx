const MobileWrapper = ({ children }) => {
  return (
    <div className="h-dvh bg-gray-100 flex justify-center">
      <div className="w-full max-w-xl relative isolate h-dvh bg-white shadow-lg">
        {children}
      </div>
    </div>
  );
};

export default MobileWrapper;
