import React, { useContext } from "react";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import Exam from "./components/Exam";
import Login from "./components/Login";
import "./App.css";

function App() {
  const { user, logout, switchRole } = useContext(AuthContext);

  const questions = [
    { question: "2 + 2 = ?", options: ["3", "4", "5"] },
    { question: "Capital of France?", options: ["Berlin", "Paris", "London"] },
  ];

  const handleExamSubmit = (answers) => {
    console.log("Exam submitted", answers);
  };

  if (!user) return <Login />;

  return (
    <div className="app-container">
      <header>
        <h1>Online Exam System</h1>
        <div>
          <span>User: {user.username} ({user.role})</span>
          <button onClick={logout}>Logout</button>
          {user.role === "student" && (
            <button onClick={() => switchRole("teacher")}>Switch to Teacher</button>
          )}
          {user.role === "teacher" && (
            <button onClick={() => switchRole("student")}>Switch to Student</button>
          )}
        </div>
      </header>

      {user.role === "student" ? (
        <Exam questions={questions} onSubmit={handleExamSubmit} />
      ) : (
        <div className="teacher-panel">
          <h2>Teacher Dashboard</h2>
          <p>View and manage exams here.</p>
        </div>
      )}
    </div>
  );
}

export default function RootApp() {
  return (
    <AuthProvider>
      <App />
    </AuthProvider>
  );
}
