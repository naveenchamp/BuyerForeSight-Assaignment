import { useEffect, useRef, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Home from './components/Home/index.jsx'
import UserProfile from './components/UserProfile/index.jsx'
import './App.css'

const apiStatusConstants = {
  PROCESS: 'PROCESS',
  SUCCESS: 'SUCCESS',
  FAILURE: 'FAILURE',
}

const buyersApiUrl = 'https://jsonplaceholder.typicode.com/users'

const App = () =>{
  const [buyersData, setBuyersData] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.PROCESS)
  const [errorMessage, setErrorMessage] = useState('')
  const abortControllerRef = useRef(null)
  const requestSequenceRef = useRef(0)

  const loadBuyerProfiles = async () => {
    abortControllerRef.current?.abort()

    const controller = new AbortController()
    const requestId = requestSequenceRef.current + 1

    abortControllerRef.current = controller
    requestSequenceRef.current = requestId
    setApiStatus(apiStatusConstants.PROCESS)
    setErrorMessage('')

    try {
      const response = await fetch(buyersApiUrl, {
        signal: controller.signal,
      })

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      const data = await response.json()
      if (requestId !== requestSequenceRef.current) {
        return
      }

      setBuyersData(data)
      setApiStatus(apiStatusConstants.SUCCESS)
    } catch (error) {
      if (error.name === 'AbortError') {
        return
      }

      if (requestId !== requestSequenceRef.current) {
        return
      }

      setBuyersData([])
      setErrorMessage(
        'We could not fetch the buyer data right now. Please retry in a moment.',
      )
      setApiStatus(apiStatusConstants.FAILURE)
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null
      }
    }
  }

  useEffect(() => {
    loadBuyerProfiles()

    return () => {
      abortControllerRef.current?.abort()
    }
  }, [])

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Routes>
          <Route path="/" element={<Navigate to="/Dashboard" replace />} />
          <Route
            path="/Dashboard"
            element={
              <Home
                buyersData={buyersData}
                apiStatus={apiStatus}
                errorMessage={errorMessage}
                onReload={loadBuyerProfiles}
              />
            }
          />
          <Route
            path="/user/:id"
            element={
              <UserProfile
                buyersData={buyersData}
                apiStatus={apiStatus}
                errorMessage={errorMessage}
                onReload={loadBuyerProfiles}
              />
            }
          />
          <Route path="*" element={<Navigate to="/Dashboard" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
