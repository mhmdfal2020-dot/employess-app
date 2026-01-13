import { Link, useParams } from "react-router-dom";
import { useEmployees } from "./contexts/EmployeesContext.jsx";
import { useFavorites } from "./contexts/FavoritesContext.jsx";
import EmployeeMap from "./EmployeeMap";

export default function EmployeeDetails() {
  const { id } = useParams();
  const { עובדים, טוען, שגיאה } = useEmployees();
  const { האםמועדף, הוסףמועדף, הסרמועדף } = useFavorites();

  if (טוען) return <div style={{ padding: 20 }}>טוען...</div>;
  if (שגיאה) return <div style={{ padding: 20 }}>{שגיאה}</div>;

  const עובד = עובדים.find((x) => x.login.uuid === id);

  if (!עובד) {
    return (
      <div style={{ padding: 20 }}>
        <div>עובד לא נמצא</div>
        <Link to="/">חזרה לרשימה</Link>
      </div>
    );
  }

  const employeeId = עובד.login.uuid;
  const name = `${עובד.name.first} ${עובד.name.last}`;
  const age = עובד.dob.age;
  const country = עובד.location.country;
  const city = עובד.location.city;
  const street = `${עובד.location.street.name} ${עובד.location.street.number}`;
  const email = עובד.email;
  const phone = עובד.phone;
  const large = עובד.picture.large;

  const lat = Number(עובד.location.coordinates.latitude);
  const lng = Number(עובד.location.coordinates.longitude);

  const מועדף = האםמועדף(employeeId);

  return (
    <div style={{ padding: 20 }}>
      <div style={{ marginBottom: 12 }}>
        <Link to="/">חזרה לרשימה</Link>
        {" | "}
        <Link to="/מועדפים">מועדפים</Link>
      </div>

      <h2>פרטי עובד</h2>

      <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
        <img src={large} style={{ borderRadius: 10 }} />

        <div>
          <div style={{ fontSize: 18, fontWeight: "bold" }}>{name}</div>
          <div>{age} • {country}, {city}</div>
          <div>{street}</div>
          <div>{email}</div>
          <div>{phone}</div>

          <button
            onClick={() => {
              if (מועדף) {
                הסרמועדף(employeeId);
              } else {
                הוסףמועדף({
                  id: employeeId,
                  name,
                  age,
                  country,
                  thumbnail: עובד.picture.thumbnail,
                });
              }
            }}
            style={{ marginTop: 12 }}
          >
            {מועדף ? "הסר ממועדפים" : "הוסף למועדפים"}
          </button>
        </div>
      </div>

      <EmployeeMap lat={lat} lng={lng} />
    </div>
  );
}