import { createContext, useState } from "react";

export const Menu = createContext("");

export default function MenuContext({ children }) {
  const [isopen, setIsopen] = useState(() =>
    typeof window === "undefined" ? true : window.innerWidth >= 784,
  );
  return (
    <Menu.Provider value={{ isopen, setIsopen }}>{children}</Menu.Provider>
  );
}
