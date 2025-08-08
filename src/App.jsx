import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [counter, setCounter] = useState(0)
  const [numberList, setNumberList] = useState([])
  const [sortOrder, setSortOrder] = useState('asc')

  // we get saved numbers when page loads
  useEffect(() => {
    const saved = localStorage.getItem('numberList')
    if (saved) {
      setNumberList(JSON.parse(saved))
    }
  }, [])

  // we can save numbers to browser storage when list changes
  useEffect(() => {
    localStorage.setItem('numberList', JSON.stringify(numberList))
  }, [numberList])

  const incrementCounter = () => {
    setCounter(counter + 1)
  }

  const decrementCounter = () => {
    if (counter > 0) {
      setCounter(counter - 1)
    }
  }

  const addToList = () => {
    if (counter > 0 && !numberList.includes(counter)) {
      setNumberList([...numberList, counter])
      setCounter(0) 
      // make counter zero after adding
    }
  }

  const sortList = () => {
    const newOrder = sortOrder === 'asc' ? 'desc' : 'asc'
    setSortOrder(newOrder)
    
    const sortedList = [...numberList].sort((a, b) => {
      return newOrder === 'asc' ? a - b : b - a
    })
    setNumberList(sortedList)
  }

  const clearList = () => {
    setNumberList([])
  }

  // find smallest and biggest numbers
  const getMinMax = () => {
    if (numberList.length === 0) return { min: null, max: null }
    return {
      min: Math.min(...numberList),
      max: Math.max(...numberList)
    }
  }

  const { min, max } = getMinMax()

  return (
    <div className="container">
      <h1>Counter & List App</h1>
      
      <div className="counter-box">
        <h2>Counter</h2>
        <div className="buttons">
          <button className="minus-btn" onClick={decrementCounter}>
            -
          </button>
          <div className="number-display">
            <span className="number">{counter}</span>
          </div>
          <button className="plus-btn" onClick={incrementCounter}>
            +
          </button>
        </div>
        <button 
          className="add-btn" 
          onClick={addToList}
          disabled={counter === 0 || numberList.includes(counter)}
        >
          Add to List
        </button>
      </div>

      <div className="list-box">
        <h2>Number List</h2>
        <div className="controls">
          <button className="sort-btn" onClick={sortList}>
            Sort ({sortOrder === 'asc' ? 'Low to High' : 'High to Low'})
          </button>
          <button className="clear-btn" onClick={clearList}>
            Reset
          </button>
        </div>
        
        {numberList.length === 0 ? (
          <p className="no-numbers">No numbers added yet</p>
        ) : (
          <ul className="numbers">
            {numberList.map((number, index) => (
              <li 
                key={index} 
                className={`item ${
                  number === min ? 'smallest' : ''
                } ${number === max ? 'biggest' : ''}`}
              >
                {number}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default App
