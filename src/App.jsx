import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
  const [person] = useState({
    fullName: "Ada Lovelace",
    bio: "Mathematician, writer, and the first computer programmer.",
    imgSrc: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Ada_Lovelace_portrait.jpg",
    profession: "Mathematician & Programmer"
  });

  const [shows, setShows] = useState(false);
  const [timeSinceMount, setTimeSinceMount] = useState(0);

  // Timer to count seconds since component mounted
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeSinceMount((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container mt-5 text-center">
      <h1 className="mb-4">Person Profile</h1>
      <button
        className="btn btn-primary mb-3"
        onClick={() => setShows((prev) => !prev)}
      >
        {shows ? "Hide Profile" : "Show Profile"}
      </button>

      {shows && (
        <div className="card p-3 shadow mx-auto" style={{ maxWidth: "400px" }}>
          <img
            src={person.imgSrc}
            alt={person.fullName}
            className="card-img-top rounded"
            style={{ height: "300px", objectFit: "cover" }}
          />
          <div className="card-body">
            <h3 className="card-title">{person.fullName}</h3>
            <p className="card-text">{person.bio}</p>
            <h5 className="text-muted">{person.profession}</h5>
          </div>
        </div>
      )}

      <p className="mt-4 text-secondary">
        Time since mount: {timeSinceMount} seconds
      </p>
    </div>
  );
}
