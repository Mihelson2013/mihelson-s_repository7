import Product from "./Product";
import { DUMMY_PRODUCTS } from "../dummy-products";
export default function Shop({ addItem }) {
  return (
    <section id="shop">
      <h2>Clothing for everyone</h2>
      <ul id="products">
        {DUMMY_PRODUCTS.map((product) => (
          <li>
            <Product onAdd={() => addItem(product.id)} card={{ ...product }} />
          </li>
        ))}
      </ul>
    </section>
  );
}
