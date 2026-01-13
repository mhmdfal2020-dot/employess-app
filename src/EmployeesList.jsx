import { useState } from "react";
import { Link } from "react-router-dom";
import { useEmployees } from "./contexts/EmployeesContext.jsx";
import { useFavorites } from "./contexts/FavoritesContext.jsx";

export default function EmployeesList() {
  const { עובדים, טוען, שגיאה } = useEmployees();
  const { האםמועדף, הוסףמועדף, הסרמועדף } = useFavorites();
  const [חיפוש, setחיפוש] = useState("");

  if (טוען) return <div style={{ padding: 20 }}>טוען...</div>;
  if (שגיאה) return <div style={{ padding: 20 }}>{שגיאה}</div>;

  const עובדיםמסוננים = עובדים.filter((עובד) =>
    `${עובד.name.first} ${עובד.name.last}`
      .toLowerCase()
      .includes(חיפוש.toLowerCase())
  );

  return (
    <div style={{ padding: 10 }}>
      <h2 style={{ marginBottom: 10 }}>רשימת עובדים</h2>

      <input
        value={חיפוש}
        onChange={(e) => setחיפוש(e.target.value)}
        placeholder="חיפוש לפי שם"
        style={{
          marginBottom: 14,
          padding: 8,
          width: 260,
          borderRadius: 8,
          border: "1px solid #ccc",
        }}
      />

      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        {עובדיםמסוננים.map((עובד) => {
          const id = עובד.login.uuid;
          const name = `${עובד.name.first} ${עובד.name.last}`;
          const country = עובד.location.country;
          const age = עובד.dob.age;
          const thumbnail = עובד.picture.thumbnail;
          const מועדף = האםמועדף(id);

          return (
            <div
              key={id}
              style={{
                width: 260,
                border: "1px solid #ddd",
                borderRadius: 12,
                padding: 12,
              }}
            >
              <Link
                to={`/עובד/${id}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <img src={thumbnail} style={{ borderRadius: 8 }} />
                  <div>
                    <div style={{ fontWeight: "bold" }}>{name}</div>
                    <div>{age} • {country}</div>
                  </div>
                </div>
              </Link>

              <button
                onClick={() => {
                  if (מועדף) {
                    הסרמועדף(id);
                  } else {
                    הוסףמועדף({ id, name, country, age, thumbnail });
                  }
                }}
                style={{
                  marginTop: 12,
                  width: "100%",
                  padding: 8,
                  borderRadius: 10,
                  border: "1px solid #ccc",
                }}
              >
                {מועדף ? "הסר ממועדפים" : "הוסף למועדפים"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}