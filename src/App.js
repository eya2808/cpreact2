import './App.css';
import { Card, Button } from "react-bootstrap";
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";
import product from "./product";

const firstName = "Eya"; // try "" to test "Hello, there!"

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <Card className="card-custom">
        <Image className="product-image" />
        <Name />
        <Price />
        <Description />
        <div style={{ marginTop: "15px" }}>
          <Button variant="primary" style={{ marginRight: "10px" }}>Add to Cart</Button>
          <Button variant="outline-secondary">Wishlist</Button>
        </div>
      </Card>

      {/* Greeting */}
      <div className="greeting">
        <div>
          {firstName ? <h2>Hello, {firstName}!</h2> : <h2>Hello, there!</h2>}
        </div>
        {firstName && <img src={product.image} alt="User" />}
      </div>
    </div>
  );
}

export default App;
