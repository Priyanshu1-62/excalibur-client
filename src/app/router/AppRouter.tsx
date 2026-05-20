import { Routes, Route } from "react-router-dom"
import HomePage from "../../pages/HomePage"
import GamePage from "../../pages/GamePage"
import AuthPage from "../../pages/AuthPage"

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />}/>
      <Route path="/auth" element={<AuthPage />}/>
      <Route path="/game" element={<GamePage />}/>
    </Routes>
  )
}

export default AppRouter