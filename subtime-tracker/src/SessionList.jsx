import React from "react";
import styles from "./sessionlist.module.css";

export default function SessionList({ sessions = [] }) {
  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Study Sessions</h2>
      <table className={styles.list} border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>Subject</th>
            <th>Start Time</th>
            <th>End Time</th>
            <th>Duration</th>
          </tr>
        </thead>
        <tbody>
          {sessions.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>
                No sessions added
              </td>
            </tr>
          ) : (
            sessions.map((session) => (
              <tr key={session.id}>
                <td>{session.subject}</td>
                <td>{session.startTime}</td>
                <td>{session.endTime}</td>
                <td>{session.duration}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
