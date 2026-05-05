import Header from "./components/Header";
import Shop from "./components/Shop";
import CartModal from "./components/CartModal";
import { useState } from "react";
function App() {
  let [baza, setBaza] = useState(100);
  function onAddItemToCart(id) {
    console.log(id + " добавлен");
  }
  return (
    <>
      <CartModal />
      <Header />
      <Shop addItem={onAddItemToCart} />
    </>
  );
}
export default App;
