import { createContext } from "react";

export const AppContext = createContext();

const phone = "+1 123456789";
const name = "Codegorrilla";

const ContextProvider = ({ children }) => {
  return (
    <AppContext.Provider value={{ phone, name }}>
      {children}
    </AppContext.Provider>
  );
};

export default ContextProvider;
