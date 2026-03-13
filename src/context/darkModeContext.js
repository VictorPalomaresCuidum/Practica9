import { createContext, useEffect, useReducer } from "react";

const INITIAL_STATE = {
  darkMode: localStorage.getItem("darkMode") === "true",
};

export const DarkModeContext = createContext(INITIAL_STATE);

const darkModeReducer = (state, action) => {
  switch (action.type) {
    case "TOGGLE":
      return {
        darkMode: !state.darkMode,
      };
    case "DARK":
      return {
        darkMode: true,
      };
    case "LIGHT":
      return {
        darkMode: false,
      };
    default:
      return state;
  }
};

export const DarkModeContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(darkModeReducer, INITIAL_STATE);

  useEffect(() => {
    localStorage.setItem("darkMode", state.darkMode);
  }, [state.darkMode]);

  return (
    <DarkModeContext.Provider value={{ darkMode: state.darkMode, dispatch }}>
      {children}
    </DarkModeContext.Provider>
  );
};