import { Typography, Container } from "@mui/material";
import { useSelector } from "react-redux";
import HeroBanner from "../components/Banner/heroBanner";
import ProductCard from "../components/Product/ProductCard";
import { selectAllProducts } from "../store/productsSlice";

const Home = () => {
  const products = useSelector(selectAllProducts);
  const featuredProducts = products.slice(0, 4);

  return (
    <div>
      <HeroBanner />

      <Container sx={{ py: 4 }}>
        <Typography
          variant="h4"
          sx={{ fontWeight: 600, mb: 3, textAlign: "center" }}
        >
          Featured Products
        </Typography>
        <ProductCard products={featuredProducts} />
      </Container>
    </div>
  );
};

export default Home;
