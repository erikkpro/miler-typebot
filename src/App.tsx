import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ChatPage from './pages/ChatPage';
import Upsell1Page from './pages/Upsell1Page';
import Upsell2Page from './pages/Upsell2Page';
import BackRedirectPage from './pages/BackRedirectPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ChatPage />} />
        <Route path="/upsell1" element={<Upsell1Page />} />
        <Route path="/upsell2" element={<Upsell2Page />} />
        <Route path="/back-redirect" element={<BackRedirectPage />} />
      </Routes>
    </BrowserRouter>
  );
}
