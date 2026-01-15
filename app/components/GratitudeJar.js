"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import styles from "./GratitudeJar.module.css";
import Login from "./Login";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export default function GratitudeJar() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const [dropping, setDropping] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isLidOpening, setIsLidOpening] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check authentication status on mount
  useEffect(() => {
    const authStatus = localStorage.getItem('gratitude_jar_auth');
    if (authStatus === 'authenticated') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = () => {
    localStorage.setItem('gratitude_jar_auth', 'authenticated');
    setIsAuthenticated(true);
  };

  // Fetch notes from API
  useEffect(() => {
    if (isAuthenticated) {
      setMounted(true);
      fetchNotes();
    }
  }, [isAuthenticated]);

  // Show login if not authenticated
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  const fetchNotes = async () => {
    try {
      const response = await axios.get(`${API_URL}/notes`);
      setNotes(response.data);
    } catch (error) {
      console.error('Error fetching notes:', error);
    } finally {
      setLoading(false);
    }
  };

  const addNote = async () => {
    if (!text.trim()) return;

    setDropping(true);

    setTimeout(async () => {
      try {
        const now = new Date();
        const response = await axios.post(`${API_URL}/notes`, {
          text: text.trim(),
          date: now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          time: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        });

        setNotes([...notes, response.data]);
        setText("");
      } catch (error) {
        console.error('Error adding note:', error);
      } finally {
        setDropping(false);
      }
    }, 900);
  };

  const deleteNote = async (id) => {
    try {
      await axios.delete(`${API_URL}/notes/${id}`);
      setNotes(notes.filter(note => note.id !== id));
    } catch (error) {
      console.error('Error deleting note:', error);
    }
  };

  const toggleJar = () => {
    if (!isOpen) {
      // Opening sequence
      setIsOpen(true);
      setIsLidOpening(true);
      
      // After lid opens, show grid
      setTimeout(() => {
        setIsLidOpening(false);
      }, 500);
    } else {
      // Closing jar
      setIsLidOpening(false);
      setIsOpen(false);
    }
  };

  const fillLevel = Math.min((notes.length / 365) * 100, 100);

  // Get level info
  const getLevel = () => {
    const count = notes.length;
    if (count < 26) return { level: 1, name: "Beginning" };
    if (count < 101) return { level: 2, name: "Growing" };
    if (count < 251) return { level: 3, name: "Thriving" };
    return { level: 4, name: "Abundant" };
  };

  const levelInfo = getLevel();

  if (!mounted) {
    return null; // Prevent hydration mismatch
  }

  return (
   <> <div className={styles.scene}>
      <h1 className={styles.title}>One-Year Good Things Jar</h1>
      <p className={styles.subtitle}>Collect your moments of joy, one paper at a time</p>

      <div className={styles.jarArea}>
        <div 
          className={`${styles.jar} ${isOpen ? styles.jarOpen : ''}`}
          onClick={toggleJar}
          title="Click to view all memories"
        >
          <div className={`${styles.jarLid} ${isOpen ? styles.lidOpen : ''}`}></div>
          <div className={styles.jarFill} style={{ height: `${fillLevel}%` }}>
            <div className={styles.jarLabel}>Good Things Jar</div>
          </div>
        </div>

        {dropping && <div className={styles.fallingPaper}></div>}
      </div>

      {isOpen && (
        <div className={styles.notesModal} onClick={toggleJar}>
            <div className={styles.notesContainer} onClick={(e) => e.stopPropagation()}>
              <h2>Your Good Things ✨</h2>
              <div className={styles.notesList}>
                {notes.map((note, i) => {
                  const row = Math.floor(i / 5);
                  const col = i % 5;
                  
                  return (
                    <div 
                      key={note.id} 
                      className={styles.noteCard}
                    >
                      <button 
                        className={styles.deleteBtn}
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteNote(note.id);
                        }}
                        title="Delete this memory"
                      >
                        ×
                      </button>
                      <span className={styles.noteNumber}>#{i + 1}</span>
                      <p>{note.text}</p>
                      <div className={styles.noteDateTime}>
                        <span className={styles.noteDate}>{note.date}</span>
                        <span className={styles.noteTime}>{note.time}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
              <button className={styles.closeBtn} onClick={toggleJar}>Close Jar</button>
            </div>
          </div>
        )}

      <div className={styles.stats}>
        <p className={styles.counter}>
          <strong>{notes.length}</strong> / 365 good things
        </p>
        <p className={styles.level}>
          Level {levelInfo.level}: <em>{levelInfo.name}</em>
        </p>
        <div className={styles.progressBar}>
          <div 
            className={styles.progressFill} 
            style={{ width: `${fillLevel}%` }}
          ></div>
        </div>
      </div>

      <div className={styles.inputArea}>
        <textarea
          placeholder="Write a good thing that happened today..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && e.ctrlKey) {
              addNote();
            }
          }}
        />
        <button onClick={addNote}>Add to Jar ✨</button>
        <p className={styles.hint}>Tip: Press Ctrl+Enter to add quickly</p>
      </div>
    </div></>
  );
}
