import Cart from "./Cart";
export default function CartModal() {
  return (
    <dialog id="modal" open>
      <h2>Your cart</h2>
      <Cart />
      <form>
        <button>Buy</button>
      </form>
    </dialog>
  );
}
