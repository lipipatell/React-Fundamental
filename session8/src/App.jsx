import { useState } from 'react'
import SearchBar from './SearchBar'
import LoginForm from './LoginForm'
import AddToPlaylist from './AddToPlaylist'
import FeedbackForm from './FeedbackForm'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={styles.appContainer}>
      <h1>useRef Examples</h1>

      <SearchBar />

      <hr/>

      <LoginForm />

      <hr/>

      <AddToPlaylist />

      <hr/>

      <FeedbackForm />
    </div>
  )
}

const styles = {
  appContainer: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
};

export default App
