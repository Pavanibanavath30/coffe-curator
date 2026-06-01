import { useState, useEffect } from 'react'

function App() {
  const [coffees, setCoffees] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCoffees()
  }, [])

  const fetchCoffees = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/coffees')
      const data = await response.json()
      setCoffees(data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching coffees:', error)
      setLoading(false)
    }
  }

  const handleVote = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/coffees/${id}/vote`, {
        method: 'POST',
      })
      const updatedCoffee = await response.json()

      // Update state locally
      setCoffees(prev => prev.map(c => c.id === id ? updatedCoffee : c).sort((a, b) => b.votes - a.votes))
    } catch (error) {
      console.error('Error voting:', error)
    }
  }

  return (
    <div className="container">
      <header>
        <h1>Coffee Curator</h1>
        <p>Discover and vote for your favorite brews</p>
      </header>

      {loading ? (
        <div className="loading">Brewing your experience...</div>
      ) : (
        <div className="coffee-grid">
          {coffees.map((coffee) => (
            <div key={coffee.id} className="coffee-card">
              <img src={coffee.image_url} alt={coffee.name} className="coffee-image" />
              <div className="coffee-info">
                <h2>{coffee.name}</h2>
                <p>{coffee.description}</p>
                <div className="card-footer">
                  <span className="vote-count">{coffee.votes} votes</span>
                  <button
                    className="vote-button"
                    onClick={() => handleVote(coffee.id)}
                  >
                    <span>☕</span> Vote
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App
