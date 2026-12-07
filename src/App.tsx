import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { CommandsPage } from './pages/CommandsPage';
import { HomePage } from './pages/HomePage';
import { HostingPage } from './pages/HostingPage';
import { TermuxPage } from './pages/TermuxPage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/termux" element={<TermuxPage />} />
          <Route path="/hosting" element={<HostingPage />} />
          <Route path="/commands" element={<CommandsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
