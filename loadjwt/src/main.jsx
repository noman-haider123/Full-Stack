import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import Register from './Register.jsx'
import Login from './Login.jsx'
import Dashboard from './Dashboard.jsx'
import { ToastContainer } from 'react-toastify'
import Guest from './Guest.jsx'
import Protected from './Protected.jsx'
import Create from './Create.jsx'
import Edit from './Edit.jsx'

export default function Main() {
  return (
    <>
      <ToastContainer />
      <BrowserRouter>
        <Routes>
          <Route exact path="/" element={<Guest><Register /></Guest>} />
          <Route exact path="/login" element={<Guest><Login /></Guest>} />
          <Route exact path="/dashboard" element={<Protected><Dashboard /></Protected>} />
          <Route exact path="/create" element={<Protected><Create /></Protected>} />
          <Route exact path="/edit/:id" element={<Protected><Edit /></Protected>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Main />
  </StrictMode>,
)
