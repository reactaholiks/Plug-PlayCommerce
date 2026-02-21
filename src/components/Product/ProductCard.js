import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Box,
  Typography,
  Button,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Chip,
  Rating,
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import FlashOnIcon from "@mui/icons-material/FlashOn";
import { addToCart } from "../../store/cartSlice";
import { selectFilteredProducts } from "../../store/productsSlice";

export default function ProductCard({ products: propProducts }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const reduxProducts = useSelector(selectFilteredProducts);
  const products = propProducts || reduxProducts;

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    dispatch(addToCart(product));
  };

  const handleBuyNow = (e, product) => {
    e.stopPropagation();
    navigate(`/product/${product.id}`);
  };

  const calculateDiscount = (original, current) => {
    return Math.round(((original - current) / original) * 100);
  };

  if (!products || products.length === 0) {
    return (
      <Box sx={{ textAlign: "center", py: 4 }}>
        <Typography variant="h6" color="text.secondary">
          No products found
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "flex",
        gap: 3,
        flexWrap: "wrap",
        justifyContent: "center",
        padding: 3,
      }}
    >
      {products.map((item) => (
        <Card
          key={item.id}
          onClick={() => navigate(`/product/${item.id}`)}
          sx={{
            width: 280,
            borderRadius: 2,
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            transition: "transform 0.3s, box-shadow 0.3s",
            cursor: "pointer",
            "&:hover": {
              transform: "translateY(-8px)",
              boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
            },
            position: "relative",
          }}
        >
          {/* Discount Badge */}
          {item.originalPrice > item.price && (
            <Chip
              label={`${calculateDiscount(item.originalPrice, item.price)}% OFF`}
              color="error"
              size="small"
              sx={{
                position: "absolute",
                top: 10,
                left: 10,
                fontWeight: "bold",
                zIndex: 1,
              }}
            />
          )}

          {/* Product Image */}
          <CardMedia
            component="img"
            height="200"
            image={item.image}
            alt={item.name}
            sx={{
              objectFit: "contain",
              padding: 2,
              backgroundColor: "#f8f9fa",
            }}
          />

          <CardContent sx={{ paddingBottom: 1 }}>
            {/* Category */}
            <Chip
              label={item.category}
              size="small"
              variant="outlined"
              sx={{ marginBottom: 1, fontSize: "0.7rem" }}
            />

            {/* Product Name */}
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                fontSize: "1rem",
                lineHeight: 1.3,
                height: "2.6rem",
                overflow: "hidden",
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
              }}
            >
              {item.name}
            </Typography>

            {/* Rating */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, my: 1 }}>
              <Rating value={item.rating} precision={0.5} size="small" readOnly />
              <Typography variant="body2" color="text.secondary">
                ({item.rating})
              </Typography>
            </Box>

            {/* Price */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, color: "#e53935" }}>
                ${item.price}
              </Typography>
              {item.originalPrice > item.price && (
                <Typography
                  variant="body2"
                  sx={{
                    textDecoration: "line-through",
                    color: "text.secondary",
                  }}
                >
                  ${item.originalPrice}
                </Typography>
              )}
            </Box>

            {/* Stock Status */}
            <Typography
              variant="body2"
              sx={{
                color: item.stock > 5 ? "green" : "orange",
                fontWeight: 500,
                mt: 0.5,
              }}
            >
              {item.stock > 5 ? "In Stock" : `Only ${item.stock} left!`}
            </Typography>
          </CardContent>

          <CardActions sx={{ padding: 2, paddingTop: 0, gap: 1 }}>
            {/* Add to Cart Button */}
            <Button
              variant="outlined"
              size="small"
              startIcon={<ShoppingCartIcon />}
              onClick={(e) => handleAddToCart(e, item)}
              sx={{
                flex: 1,
                borderColor: "#1976d2",
                color: "#1976d2",
                "&:hover": {
                  backgroundColor: "#1976d2",
                  color: "white",
                },
              }}
            >
              Add to Cart
            </Button>

            {/* Buy Now Button */}
            <Button
              variant="contained"
              size="small"
              startIcon={<FlashOnIcon />}
              onClick={(e) => handleBuyNow(e, item)}
              sx={{
                flex: 1,
                backgroundColor: "#ff9800",
                "&:hover": {
                  backgroundColor: "#f57c00",
                },
              }}
            >
              Buy Now
            </Button>
          </CardActions>
        </Card>
      ))}
    </Box>
  );
}
