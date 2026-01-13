import { Link } from "react-router-dom";
import { useFavorites } from "./contexts/FavoritesContext.jsx";

export default function FavoritesPage() {
  const { מועדפים, הסרמועדף } = useFavorites();

  return (
    <div style={{ padding: 20 }}>
      <h2>מועדפים</h2>

      <div style={{ marginBottom: 12 }}>
        <Link to="/">חזרה לרשימה</Link>
      </div>

      {מועדפים.length === 0 ? (
        <div>אין עובדים במועדפים</div>
      ) : (
        מועדפים.map((עובד) => (
          <div
            key={עובד.id}
            style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}
          >
            <img src={עובד.thumbnail} style={{ borderRadius: 8 }} />
            <div style={{ fontWeight: "bold" }}>{עובד.name}</div>
            <div>{עובד.age} • {עובד.country}</div>

            <button onClick={() => הסרמועדף(עובד.id)} style={{ marginTop: 10 }}>
              הסר ממועדפים
            </button>
          </div>
        ))
      )}
    </div>
  );
}