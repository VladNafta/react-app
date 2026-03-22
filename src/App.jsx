import "./App.css";
import UserCard from "./components/UserCard";

function App() {
  const users = [
    { name: "Іван Петренко", age: 25, city: "Київ" },
    { name: "Марія Коваленко", age: 28, city: "Львів" },
    { name: "Петро Сидоренко", age: 30, city: "Одеса" },
    { name: "Анна Волощенко", age: 24, city: "Харків" },
  ];

  const handleGreet = (name) => {
    alert("Привіт, " + name);
  };

  return (
    <main id="users">
      <h2>Користувачі</h2>
      <div className="users-container">
        {users.map((user, index) => (
          <UserCard
            key={index}
            name={user.name}
            age={user.age}
            city={user.city}
            onGreet={() => handleGreet(user.name)}
          />
        ))}
      </div>
    </main>
  );
}

export default App;
