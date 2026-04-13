import Header from "../components/Header";
import CardPizza from "../components/CardPizza";
import "../../styles/home.css";
import napo from "../../img/napolitana.jpg";
import espa from "../../img/española.jpg";
import peppe from "../../img/pepperoni.jpeg"
import { pizzas } from "../data/pizzas";

const Home = () => {
  return (
    <div>
      <Header />
      <div className="pizzas-container">
        {pizzas.map((pizza) => (
          <CardPizza
            key={pizza.id}
            name={pizza.name}
            price={pizza.price}
            ingredients={pizza.ingredients}
            img={pizza.img}
          />
        ))}
      </div>

    </div>
  );
};

export default Home;