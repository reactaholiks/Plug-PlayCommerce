import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  Box,
  Typography,
  Button,
  Chip,
  Rating,
  Container,
  Grid,
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { selectProductById } from "../store/productsSlice";
import { addToCart } from "../store/cartSlice";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const product = useSelector(selectProductById(id));

  if (!product) {
    return (
      <Container sx={{ py: 4, textAlign: "center" }}>
        <Typography variant="h5">Product not found</Typography>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate("/products")}
          sx={{ mt: 2 }}
        >
          Back to Products
        </Button>
      </Container>
    );
  }

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  const calculateDiscount = (original, current) => {
    return Math.round(((original - current) / original) * 100);
  };

  return (
    <Container sx={{ py: 4 }}>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate(-1)}
        sx={{ mb: 3 }}
      >
        Back
      </Button>

      <Grid container spacing={4}>
        {/* Product Image */}
        <Grid item xs={12} md={6}>
          <Box
            sx={{
              backgroundColor: "#f8f9fa",
              borderRadius: 2,
              p: 4,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{
                maxWidth: "100%",
                maxHeight: "400px",
                objectFit: "contain",
              }}
            />
          </Box>
        </Grid>

        {/* Product Details */}
        <Grid item xs={12} md={6}>
          <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
            <Chip label={product.category} variant="outlined" />
            {product.originalPrice > product.price && (
              <Chip
                label={`${calculateDiscount(product.originalPrice, product.price)}% OFF`}
                color="error"
                size="small"
              />
            )}
          </Box>

          <Typography variant="h4" sx={{ fontWeight: 600, mb: 2 }}>
            {product.name}
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
            <Rating value={product.rating} precision={0.5} readOnly />
            <Typography variant="body2" color="text.secondary">
              ({product.rating})
            </Typography>
          </Box>

          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            {product.description}
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
            <Typography variant="h4" sx={{ fontWeight: 700, color: "#e53935" }}>
              ${product.price}
            </Typography>
            {product.originalPrice > product.price && (
              <Typography
                variant="h6"
                sx={{ textDecoration: "line-through", color: "text.secondary" }}
              >
                ${product.originalPrice}
              </Typography>
            )}
          </Box>

          <Typography
            variant="body1"
            sx={{
              color: product.stock > 5 ? "green" : "orange",
              fontWeight: 500,
              mb: 3,
            }}
          >
            {product.stock > 5 ? "In Stock" : `Only ${product.stock} left!`}
          </Typography>

          <Button
            variant="contained"
            size="large"
            startIcon={<ShoppingCartIcon />}
            onClick={handleAddToCart}
            sx={{ minWidth: 200 }}
          >
            Add to Cart
          </Button>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ProductDetail;
