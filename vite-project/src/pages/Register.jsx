"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import LoginModal from "../components/LoginModal"

export default function Register() {
  const [isLogin, setIsLogin] = useState(false)
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black flex items-center justify-center">
      <LoginModal isLogin={isLogin} setIsLogin={setIsLogin} onSuccess={() => navigate("/")} />
    </div>
  )
}
