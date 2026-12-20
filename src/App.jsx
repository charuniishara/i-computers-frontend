import "./App.css";
import ProductCard from "./components/productCard.jsx";
import { FaGoogle } from "react-icons/fa";

function App() {
  return (
    <div>
      <ProductCard
        name="Apple iPhone 56"
        price="$100"
        src="https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTzZ_XFPGQR3MvyOFSuHTS_z_o_LlfrxX2CLOHF9RoQRvBzDjeCK90mizQokHHabnHxRu410IecUOqGNqE"
      />
      <ProductCard
        name="Apple iPhone 56"
        price="$100"
        src="https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTzZ_XFPGQR3MvyOFSuHTS_z_o_LlfrxX2CLOHF9RoQRvBzDjeCK90mizQokHHabnHxRu410IecUOqGNqE"
      />
      <ProductCard
        name="Apple iPhone 56"
        price="$100"
        src="https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTzZ_XFPGQR3MvyOFSuHTS_z_o_LlfrxX2CLOHF9RoQRvBzDjeCK90mizQokHHabnHxRu410IecUOqGNqE"
      />
      <FaGoogle className="text-md" />
    </div>
  );
}
export default App;
