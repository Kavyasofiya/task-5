import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/users"
      );

      setUsers(res.data);

    } catch (error) {
      console.log(error);
    }

  };

  const toggleAvailability = async (id) => {

    try {

      await axios.put(
        `http://localhost:5000/api/toggle/${id}`
      );

      fetchUsers();

    } catch (error) {
      console.log(error);
    }

  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (

    <div className="container">

      <div className="navbar">
        <div className="nav-item">
          Dashboard
        </div>

        <div className="nav-item active">
          Team
        </div>
      </div>

      <h1 className="title">
        Team Availability Tracker.
      </h1>

      <div className="table-header">

        <h2>
          Team Availability
        </h2>

        <span>
          Available Status
        </span>

      </div>

      <div className="users">

        {users.map((user) => (

          <div
            className="user-card"
            key={user.id}
          >

            <div className="left">

              <h2>
                {user.name}
              </h2>

            </div>

            <div className="right">

              <div
                className={
                  user.available
                    ? "status available"
                    : "status busy"
                }
              >

                <span className="dot"></span>

                {user.available
                  ? "AVAILABLE"
                  : "BUSY"}

              </div>

              <button
                onClick={() =>
                  toggleAvailability(user.id)
                }
              >
                Toggle
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>

  );
}

export default App;