import React, { useState } from "react";
import Form from "./Form";
import Timer from "./Timer";
import SessionList from "./SessionList";
import Header from "./Header";

export default function App() {
  const [sessions, setSessions] = useState([]);
  const [currentSubject, setCurrentSubject] = useState("");

  return (
    <div style={{ padding: "20px" }}>
      <Header />

      <Form setCurrentSubject={setCurrentSubject} currentSubject={currentSubject} />

      <Timer
        currentSubject={currentSubject}
        setCurrentSubject={setCurrentSubject}
        addSession={(session) => setSessions([...sessions, session])}
      />
      <SessionList sessions={sessions} />
    </div>
  );
}
