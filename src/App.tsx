import { Route, Routes } from 'react-router-dom';
import './App.css'
// import Home from './pages/Home'
import SidebarLayout from './components/layout/SidebarLayout';
import Reports from './pages/Reports';
import Budgets from './pages/Budgets';
import Settings from './pages/settings';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';

function App() {
  return (
    <Routes>
      <Route path="/" element={<SidebarLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="transactions" element={<Transactions />} />
        <Route path="reports" element={<Reports />} />
        <Route path="budgets" element={<Budgets />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

export default App
