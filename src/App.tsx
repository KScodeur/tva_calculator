import Header from "./components/Header";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";

export default function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <div className="min-h-screen flex flex-col bg-bg">
        <Header />
        <Home />
        <Footer />
      </div>
    </I18nextProvider>
  );
}