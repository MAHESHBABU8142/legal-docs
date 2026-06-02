import { BrowserRouter, Routes, Route } from "react-router-dom";
import NotFoundPage from "./features/not-found/pages/not-found-page";
import PrivacyPage from "./features/thoughto/pages/PrivacyPage";
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/thoughto/privacy" element={<PrivacyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
