export default function Cart({ items }) {
  return <ul id="cart-items"></ul>;
}
// {items.map((item) => {
//         return (
//           <li>
//             <div>
//               <span>{item.title}</span>
//               <span>{item.price}</span>
//             </div>
//             <div>
//               <button>-</button>
//               <span>{item.quantity}</span>
//               <button>+</button>
//             </div>
//           </li>
//         );
//       })}
