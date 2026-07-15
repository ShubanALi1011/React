import UserCard from "./components/UserCard"
import "./App.css"
import pakistan from './assets/pakistan.jpg'
import india from './assets/india.jpg'
import iran from './assets/iran.jpg'
import indonesia from './assets/indonesia.jpg'

let pak_desc = "This is Pakistan discription";
function App() {
  return (
    <div className="card-container">
      <UserCard picture={pakistan} name="Pakistan"/>
      <UserCard picture={india} name="India" />
      <UserCard picture={iran} name="Iran" />
      <UserCard picture={indonesia} name="Indonesia" />
    </div>
  )
}

export default App
