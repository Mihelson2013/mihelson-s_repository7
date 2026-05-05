export default function Product({ onAdd, card }) {
  return (
    <div className="product">
      <img src={card.image}></img>
      <div className="product-content">
        <div>
          <h2>{card.title}</h2>
          <p>{card.price}</p>
          <p>{card.description}</p>
        </div>
        <p className="product-actions">
          <button onClick={onAdd}>Add to cart</button>
        </p>
      </div>
    </div>
  );
}
