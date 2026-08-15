import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { AppLayout } from './components/layout/AppLayout'
import DashboardPage from './pages/DashboardPage'
import AiAssistantPage from './pages/AiAssistantPage'
import FilesQuotesPage from './pages/FilesQuotesPage'
import TransportOrdersPage from './pages/TransportOrdersPage'
import FinancePage from './pages/FinancePage'
import MasterDataPage from './pages/MasterDataPage'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="ai-assistant" element={<AiAssistantPage />} />
            <Route path="files-quotes" element={<FilesQuotesPage />} />
            <Route path="transport-orders" element={<TransportOrdersPage />} />
            <Route path="finance" element={<FinancePage />} />
            <Route path="master-data" element={<MasterDataPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>
)
