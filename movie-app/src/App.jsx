import React, { useState } from 'react'
import Search from './components/search'

const App = () => {
  const [searchTerm, setSearchTerm] = useState('') // State to hold the search term

  return (
    <main>
      <div className='pattern'/>

      <div className='wrapper'>
        <img src="./hero.png" alt="Hero Banner" />

        <header>
          <h1>Find <span className='text-gradient'>Movies</span> You'll Enjoy Without Hassle</h1>
        </header>

        <Search />
      </div>
    </main>
  )
}

export default App



