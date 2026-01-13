import { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext(null);
const מפתח = "מועדפים_עובדים_v1";

export function FavoritesProvider({ children }) {
  const [מועדפים, setמועדפים] = useState([]);

  useEffect(() => {
    try {
      const שמור = localStorage.getItem(מפתח);
      if (שמור) setמועדפים(JSON.parse(שמור));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(מפתח, JSON.stringify(מועדפים));
    } catch {}
  }, [מועדפים]);

  const האםמועדף = (id) => מועדפים.some((x) => x.id === id);

  const הוסףמועדף = (employee) => {
    setמועדפים((prev) => {
      if (prev.some((x) => x.id === employee.id)) return prev;
      return [...prev, employee];
    });
  };

  const הסרמועדף = (id) => {
    setמועדפים((prev) => prev.filter((x) => x.id !== id));
  };

  return (
    <FavoritesContext.Provider value={{ מועדפים, האםמועדף, הוסףמועדף, הסרמועדף }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("FavoritesContext missing");
  return ctx;
}