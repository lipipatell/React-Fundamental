import React from 'react'
import Playlist from './Playlist.jsx'
import OrderStatus from './OrderStatus.jsx'
import FollowerList from './FollowerList.jsx'
import CartSummary from './CartSummary.jsx'

function App() {
  // Sample data for components
  const songs = [
    { title: "Shape of You", artist: "Ed Sheeran" },
    { title: "Believer", artist: "Imagine Dragons" },
    { title: "Perfect", artist: "Ed Sheeran" },
  ]

  const followers = ["john", "alex", "sara", "mike"]

  const cartItems = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 1000 },
  ]


  return (
    <div style={styles.app}>
      <h2 style={styles.header}>Props & Conditional Rendering</h2>
      <Playlist songs={songs} />
      <OrderStatus isDelivered={true} />
      <OrderStatus isDelivered={false} />
      <FollowerList followers={followers} />
      <CartSummary cartItems={cartItems} />
    </div>
  )
}

const styles = {
  app: {
    maxWidth: "720px",
    margin: "0 auto",
    padding: "28px",
    fontFamily: "Inter, system-ui, sans-serif",
    color: "#111827",
  },
  header: { marginTop: 0, marginBottom: "18px" },
}

export default App
