import { Sidebar } from './components/layout/Sidebar'
import { Dashboard } from './pages/Dashboard'

export default function App() {
  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#0f1117' }}>
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Dashboard />
      </div>
    </div>
  )
}
