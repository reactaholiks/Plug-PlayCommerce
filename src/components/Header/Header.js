import { useState } from "react";
import {
  AppBar,
  Box,
  Typography,
  Button,
  Badge,
  IconButton,
  TextField,
  InputAdornment,
} from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate, useLocation } from "react-router-dom";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import SearchIcon from "@mui/icons-material/Search";
import StorefrontIcon from "@mui/icons-material/Storefront";
import { setSearchQuery, selectSearchQuery } from "../../store/productsSlice";
import Image from "../common/Image";

const Header = ({ theme, toggleTheme }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { title: "Home", path: "/home" },
    { title: "Products", path: "/products" },
    { title: "About Us", path: "/about" },
    { title: "Contact", path: "/contactUs" },
  ];

  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  const totalAmount = useSelector((state) => state.cart.totalAmount);
  const searchQuery = useSelector(selectSearchQuery);
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setLocalSearch(value);
    dispatch(setSearchQuery(value));

    if (location.pathname !== "/products") {
      navigate("/products");
    }
  };

  return (
    <AppBar
      position="sticky"
      sx={{
        height: "6vw",
        minHeight: "70px",
        backgroundColor: theme === "dark" ? "#1a1a2e" : "#c5cfd8",
        padding: "0 2vw",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        {/* Left: Logo and Brand Name */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Image
            src="/logo.png"
            alt="Logo"
            fallbackSrc={null}
            fallbackColor="transparent"
            width={40}
            height={40}
            objectFit="contain"
            showSkeleton={false}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              "& .fallback-icon": {
                color: theme === "dark" ? "#fff" : "#1976d2",
              },
            }}
            fallbackContent={
              <StorefrontIcon
                sx={{
                  fontSize: 32,
                  color: theme === "dark" ? "#fff" : "#1976d2",
                }}
              />
            }
          />
          <Typography
            variant="h6"
            noWrap
            component={Link}
            to="/home"
            sx={{
              fontSize: "1.146vw",
              minFontSize: "16px",
              textDecoration: "none",
              color: theme === "dark" ? "#fff" : "inherit",
              fontWeight: 700,
            }}
          >
            MyShop
          </Typography>
        </Box>

        {/* Center: Navigation Links */}
        <Box sx={{ display: "flex", gap: 3 }}>
          {navLinks.map((link) => (
            <Button
              key={link.title}
              component={Link}
              to={link.path}
              sx={{
                color: theme === "dark" ? "#fff" : "text.primary",
                fontWeight: 500,
                fontSize: "1.146vw",
                padding: "0.885vw 1.302vw",
                "&:hover": {
                  backgroundColor:
                    theme === "dark"
                      ? "rgba(255,255,255,0.1)"
                      : "rgba(0,0,0,0.05)",
                },
              }}
            >
              {link.title}
            </Button>
          ))}
        </Box>

        {/* Search Field */}
        <TextField
          size="small"
          placeholder="Search products..."
          value={localSearch}
          onChange={handleSearchChange}
          sx={{
            width: 220,
            backgroundColor:
              theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.8)",
            borderRadius: 1,
            "& .MuiOutlinedInput-root": {
              "& fieldset": { border: "none" },
            },
            "& input": {
              color: theme === "dark" ? "#fff" : "inherit",
              "&::placeholder": {
                color: theme === "dark" ? "rgba(255,255,255,0.7)" : "gray",
              },
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon
                  sx={{ color: theme === "dark" ? "#fff" : "gray" }}
                />
              </InputAdornment>
            ),
          }}
        />

        {/* Right: Cart and Theme Toggle */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {/* Cart Icon with Badge */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              cursor: "pointer",
              padding: "8px 16px",
              borderRadius: "8px",
              backgroundColor:
                theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)",
              "&:hover": {
                backgroundColor:
                  theme === "dark"
                    ? "rgba(255,255,255,0.2)"
                    : "rgba(0,0,0,0.1)",
              },
            }}
          >
            <IconButton
              size="large"
              sx={{
                color: theme === "dark" ? "#fff" : "#1976d2",
                padding: 0,
              }}
            >
              <Badge
                badgeContent={totalQuantity}
                color="error"
                sx={{
                  "& .MuiBadge-badge": {
                    fontSize: "0.75rem",
                    fontWeight: "bold",
                  },
                }}
              >
                <ShoppingCartIcon />
              </Badge>
            </IconButton>
            <Box sx={{ display: { xs: "none", md: "block" } }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 600,
                  color: theme === "dark" ? "#fff" : "text.primary",
                  lineHeight: 1.2,
                }}
              >
                Cart
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: "#e53935",
                  fontWeight: 700,
                }}
              >
                ${totalAmount.toFixed(2)}
              </Typography>
            </Box>
          </Box>

          {/* Theme Toggle */}
          <Button
            variant="outlined"
            onClick={toggleTheme}
            sx={{
              fontSize: "0.875rem",
              padding: "8px 16px",
              borderColor: theme === "dark" ? "#fff" : "#1976d2",
              color: theme === "dark" ? "#fff" : "#1976d2",
              "&:hover": {
                backgroundColor:
                  theme === "dark"
                    ? "rgba(255,255,255,0.1)"
                    : "rgba(25, 118, 210, 0.1)",
                borderColor: theme === "dark" ? "#fff" : "#1976d2",
              },
            }}
          >
            {theme === "light" ? "Dark" : "Light"}
          </Button>
        </Box>
      </Box>
    </AppBar>
  );
};

export default Header;
