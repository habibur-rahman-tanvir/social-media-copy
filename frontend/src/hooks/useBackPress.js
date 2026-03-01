import { useEffect } from "react";
import { useNavigate, useNavigationType } from "react-router";

const useBackPress = (onBack) => {
  const navigate = useNavigate();
  const navType = useNavigationType();

  useEffect(() => {
    window.history.pushState(null, "", window.location.href);
  }, []);

  useEffect(() => {
    if (navType === "POP") {
      if (typeof onBack === "function") {
        onBack({ navigate });
      } else if (typeof onBack === "string") {
        navigate(onBack, { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    }
  }, [navType, navigate, onBack]);
};

export { useBackPress };
