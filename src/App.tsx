import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Workout from './pages/Workout'
import Habits from './pages/Habits'
import Skincare from './pages/Skincare'
import Calendar from './pages/Calendar'
import Analytics from './pages/Analytics'
import BodyMetrics from './pages/BodyMetrics'
import Settings from './pages/Settings'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/workout" element={<Workout />} />
        <Route path="/habits" element={<Habits />} />
        <Route path="/skincare" element={<Skincare />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/body-metrics" element={<BodyMetrics />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  )
}
