import { createContext, useContext } from "react";

export const CvContext = createContext(null);

export function useCv() {
  const context = useContext(CvContext);
  if (!context) throw new Error("useCv must be used inside CvProvider");
  return context;
}
