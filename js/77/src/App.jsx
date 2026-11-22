import { useState } from 'react'
import Header from './Header';
import Form from './Form';
import NoExchange from './NoExchange';
import './App.css'

function App() {
  const [showConversion, setShowConversion] = useState(false);

  return (
    <>
      <Header />

      {!showConversion && <NoExchange />}

      <Form
        showConversion={showConversion}
        setShowConversion={setShowConversion}
      />
    </>
  )
}

export default App