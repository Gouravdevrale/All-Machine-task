import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard'
import Form from './components/Form'
import ListGroup from './components/ListGroup'

const App = () => {


  return (
    <>
      <Navbar />
      <div className='p-8'>
        <Form />
        <Dashboard />
        <ListGroup />
      </div>
    </>
  )
}

export default App
