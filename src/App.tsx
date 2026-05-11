import Header from "./components/Header";
import Home from "./pages/Home";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-bg">
      <Header />
      <Home />
      <Footer />
    </div>
  );
}