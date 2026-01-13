import { createContext, useContext, useEffect, useState } from "react";

const EmployeesContext = createContext(null);

export function EmployeesProvider({ children }) {
  const [עובדים, setעובדים] = useState([]);
  const [טוען, setטוען] = useState(true);
  const [שגיאה, setשגיאה] = useState("");

  useEffect(() => {
    setטוען(true);
    setשגיאה("");

    fetch("https://randomuser.me/api/?results=20&seed=google&nat=us,ca,gb")
      .then((res) => res.json())
      .then((data) => {
        setעובדים(data.results || []);
        setטוען(false);
      })
      .catch(() => {
        setשגיאה("שגיאה בטעינת עובדים");
        setטוען(false);
      });
  }, []);

  return (
    <EmployeesContext.Provider value={{ עובדים, טוען, שגיאה }}>
      {children}
    </EmployeesContext.Provider>
  );
}

export function useEmployees() {
  const ctx = useContext(EmployeesContext);
  if (!ctx) throw new Error("EmployeesContext missing");
  return ctx;
}