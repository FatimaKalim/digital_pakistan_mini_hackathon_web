import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { ProgressProvider } from './context/ProgressContext'
import { ChallengesPage } from './pages/ChallengesPage'
import { ComparisonPage } from './pages/ComparisonPage'
import { ExplorerPage } from './pages/ExplorerPage'
import { HomePage } from './pages/HomePage'
import { LanguageBridgePage } from './pages/LanguageBridgePage'
import { PassportPage } from './pages/PassportPage'

export default function App() {
  return (
    <ProgressProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/explore" element={<ExplorerPage />} />
            <Route path="/languages" element={<LanguageBridgePage />} />
            <Route path="/challenges" element={<ChallengesPage />} />
            <Route path="/compare" element={<ComparisonPage />} />
            <Route path="/passport" element={<PassportPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </HashRouter>
    </ProgressProvider>
  )
}
