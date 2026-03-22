import "./UserCard.css";

function UserCard({ name, age, city, onGreet }) {
  return (
    <div className="user-card">
      <h3>{name}</h3>
      <p>
        <strong>Вік:</strong> {age} років
      </p>
      <p>
        <strong>Місто:</strong> {city}
      </p>
      <button className="greet-btn" onClick={onGreet}>
        Показати вітання
      </button>
    </div>
  );
}

export default UserCard;
