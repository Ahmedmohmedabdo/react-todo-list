/* eslint-disable react-refresh/only-export-components */

import { createContext, useContext, useState } from "react";
import MySnackBar from "../components/MySnackBar";

export const TaostContext = createContext({});

export const ToastProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [massage, setMassage] = useState("");

  function showHideToast(massagePrameter) {
    setMassage(massagePrameter);
    setOpen(true);

    setTimeout(() => {
      setOpen(false);
    }, 3000);
  }

  return (
    <TaostContext.Provider value={{ showHideToast }}>
      <MySnackBar open={open} massage={massage} />
      {children}
    </TaostContext.Provider>
  );
};

export function useToast() {
  return useContext(TaostContext);
}