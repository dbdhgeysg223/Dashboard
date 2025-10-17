import React from 'react'
import Container from './components/Container'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <Container sidebar={<Sidebar></Sidebar>} dashboard={<Dashboard Navbar={<Navbar/>}></Dashboard>}></Container>
  )
}

export default App