import { useState } from "react";
import Navbar from "./js/components/Navbar";
import Home from "./js/views/Home";
import LoginPage from "./js/views/LoginPage";
import RegisterPage from "./js/views/RegisterPage";
import Footer from "./js/components/Footer";
import Cart from "./js/views/Cart";

function App() {
  const [vista, setVista] = useState("home");

  return (
    <>
      <Navbar setVista={setVista} />

      {vista === "home" && <Home />}
      {vista === "login" && <LoginPage />}
      {vista === "register" && <RegisterPage />}
      <Cart />
      <Footer />
    </>
  );
}

export default App;