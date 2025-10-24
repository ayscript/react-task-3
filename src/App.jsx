import Counter from "./Components/Counter"
import LikeButton from "./Components/LikeButton"
import NameTag from "./Components/NameTag"


function App() {

  return (
    <>
    <div className="container">
      <div className="counterSection">
        <Counter />
      </div>
      <div>
        <LikeButton />
      </div>
      <NameTag />
    </div>
    </>
  )
}

export default App
