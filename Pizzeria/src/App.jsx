import "bootstrap/dist/css/bootstrap.min.css"; // Importamos CSS
import "bootstrap/dist/js/bootstrap.bundle";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import Pizza from "./pages/Pizza";
import Profile from "./pages/profile";
import NotFound from "./pages/NotFound";
import { Routes, Route } from "react-router";
import { cartProvider } from "../context/cartContext";

function App() {
  return (
    <>
      <cartProvider>
        <div>
          <NavBar></NavBar>
          <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="/home" element={<Home />}></Route>
            <Route path="/register" element={<Register />}></Route>
            <Route path="/login" element={<Login />}></Route>
            <Route path="/cart" element={<Cart />}></Route>
            <Route path="/pizza/p001" element={<Pizza />}></Route>
            <Route path="/profile" element={<Profile />}></Route>
            <Route path="*" element={<NotFound />}></Route>
          </Routes>
          <Footer></Footer>
        </div>
      </cartProvider>
    </>
  );
}
export default App;
