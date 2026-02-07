import { useState } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import "./App.css";
import { GET_USERS } from "./queries";
import { ADD_USER } from "./mutations";

function App() {
  const { data, loading, error } = useQuery(GET_USERS);
  const [addUser] = useMutation(ADD_USER, {
    refetchQueries: ["GetUsers"],
  });

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error 😢</p>;

  const handleSubmit = async () => {
    await addUser({ variables: { name, email } });
    setName("");
    setEmail("");
  };

  return (
    <div>
      <h1>Users</h1>

      <ul>
        {data.users.map((u) => (
          <li key={u.id}>
            {u.name} – {u.email}
          </li>
        ))}
      </ul>

      <h2>Add User</h2>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default App;
