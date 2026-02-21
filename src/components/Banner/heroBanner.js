import { Box, Typography } from "@mui/material";
import Image from "../common/Image";

const HeroBanner = () => {
  return (
    <Box
      sx={{
        height: "50vh",
        minHeight: 300,
        position: "relative",
      }}
    >
      <Image
        src="/banner-image.png"
        alt="Hero Banner"
        fallbackSrc={null}
        fallbackColor="#e0e0e0"
        width="100%"
        height="100%"
        objectFit="cover"
      />

      {/* Overlay Text */}
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          color: "#333",
          zIndex: 1,
        }}
      >
        <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
          Welcome to MyShop
        </Typography>
        <Typography variant="h6" sx={{ color: "#666" }}>
          Discover amazing products at great prices
        </Typography>
      </Box>
    </Box>
  );
};

export default HeroBanner;
