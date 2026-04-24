import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { CakeView } from './features/cake/cakeView'
import { IcecreamView } from './features/icecream/IcecreamView'
import { UserView } from './features/user/UserView'

function App() {
  return (
      <div className="App">
        <CakeView/>
        <IcecreamView />
        <UserView />
      </div>
  )
}

export default App
