import react from "react";
import UserGreeting from "./UserGreeting";
import UserGreetingClass from "./UserGreetingClass";
import MiniProfile from "./MiniProject";


function App() {

  return (
    <>
      <div>
        <h1>Welcome to React JSX!</h1>

        <h3>Functional Component:</h3>
        <UserGreeting username="Lipi" />

        <h3>Class Component:</h3>
        <UserGreetingClass username="Lipi" />

        <h3>Mini Profile Component:</h3>
        <MiniProfile />

      </div>
    </>
  )
}

export default App
