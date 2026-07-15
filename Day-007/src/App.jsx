import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


function App() {
  const [expanded, setExpanded] = useState(false);
  const [name, setName] = useState("");
  const [savedName, setSavedName] = useState("");
  const [liked, setLiked] = useState(false);
  const [hovered, setHovered] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSavedName(name);
    setName("");
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    alert("Delete Button Clicked");
  };

  const handleLike = (e) => {
    e.stopPropagation();
    setLiked(!liked);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f3f4f6",
      }}
    >
      <div
        onClick={() => setExpanded(!expanded)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          width: "400px",
          padding: "20px",
          borderRadius: "15px",
          backgroundColor: "white",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          border: hovered ? "2px solid blue" : "2px solid transparent",
          cursor: "pointer",
          transition: "0.3s",
        }}
      >
        <h2>Profile Card</h2>
        <p>Click Card to Expand / Collapse</p>

        <button onClick={handleDelete}>Delete</button>

        <button onDoubleClick={handleLike} style={{ marginLeft: "10px" }}>
          {liked ? "❤️ Liked" : "🤍 Double Click to Like"}
        </button>

        {expanded && (
          <div style={{ marginTop: "20px" }}>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Enter Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => console.log("Key Pressed:", e.key)}
                style={{
                  padding: "10px",
                  width: "100%",
                  marginBottom: "10px",
                }}
              />

              <button type="submit">Save</button>
            </form>

            {savedName && (
              <p style={{ marginTop: "10px" }}>
                Saved Name: <b>{savedName}</b>
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;