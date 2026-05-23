import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Products from "./pages/Products";
import CartList from "./pages/CartList";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Products />} />

        <Route
          path="/cart"
          element={<CartList />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;