import "../../styles/card.css";

const CardPizza = ({ name, price, ingredients, img }) => {
  return (
    <div className="card">
      <img src={img} alt={name} />

      <h2>{name}</h2>

      <ul>
        {ingredients.map((ing, index) => (
          <li key={index}>🍕 {ing}</li>
        ))}
      </ul>

      <p>${price.toLocaleString()}</p>

      <button>Ver más</button>
      <button>Añadir</button>
    </div>
  );
};

export default CardPizza;