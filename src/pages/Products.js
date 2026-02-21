import { Box, CircularProgress, Typography, Container } from "@mui/material";
import { lazy, Suspense } from "react";
import { useSelector } from "react-redux";
import { selectSearchQuery } from "../store/productsSlice";

const ProductCard = lazy(() => import("../components/Product/ProductCard"));

const Products = () => {
  const searchQuery = useSelector(selectSearchQuery);

  return (
    <Container sx={{ py: 2 }}>
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 2, textAlign: "center" }}>
        {searchQuery ? `Search results for: "${searchQuery}"` : "All Products"}
      </Typography>

      <Suspense
        fallback={
          <Box sx={{ display: "flex", justifyContent: "center", padding: 4 }}>
            <CircularProgress />
          </Box>
        }
      >
        <ProductCard />
      </Suspense>
    </Container>
  );
};

export default Products;
