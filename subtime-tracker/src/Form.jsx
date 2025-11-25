import { useState } from "react";
import styles from "./form.module.css";

export default function Form({ setCurrentSubject, currentSubject }) {
  return (
    <form className={styles.field}>
      <input
        type="text"
        placeholder="Enter subject..."
        value={currentSubject}
        onChange={(e) => setCurrentSubject(e.target.value)}
      />
    </form>
  );
}
