import { useState, createContext } from 'react'
import ChildA from './components/ChildA'
import './App.css';

// Step 1: Create Context
// const UserContext = createContext();

const ThemeContext = createContext();

// Step 2: Wrap all the child inside a provider
// Step 3: Pass the value
// Step 4: Consumer k andr jaake consume krlo

function App() {
  // const [user, setUser] = useState({ name: "Love" });
  const [theme, setTheme] = useState('light');
  return (
    // <UserContext.Provider value={user}>
    //   <ChildA />
    // </UserContext.Provider>

    <ThemeContext.Provider value={{
      theme, setTheme
    }}>
      <div id='container' style={{
        backgroundColor : theme == 'light'  ? "beige":"black"
      }}>
        <ChildA />
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
// export { UserContext };
export { ThemeContext }