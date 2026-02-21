import { useState } from "react";
import { Box, Skeleton } from "@mui/material";

const FALLBACK_COLOR = "#e0e0e0";
const DEFAULT_FALLBACK_IMAGE = "/placeholder.png";

const Image = ({
  src,
  alt = "image",
  fallbackSrc = DEFAULT_FALLBACK_IMAGE,
  fallbackColor = FALLBACK_COLOR,
  fallbackContent = null,
  width = "100%",
  height = "100%",
  objectFit = "cover",
  borderRadius = 0,
  showSkeleton = true,
  sx = {},
  ...props
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const handleLoad = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  // If error and has custom fallback content (like an icon)
  if (hasError && fallbackContent) {
    return (
      <Box
        sx={{
          width,
          height,
          backgroundColor: fallbackColor,
          borderRadius,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          ...sx,
        }}
        {...props}
      >
        {fallbackContent}
      </Box>
    );
  }

  // If error and no fallback image, show colored box
  if (hasError && !fallbackSrc) {
    return (
      <Box
        sx={{
          width,
          height,
          backgroundColor: fallbackColor,
          borderRadius,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          ...sx,
        }}
        {...props}
      />
    );
  }

  return (
    <Box
      sx={{
        position: "relative",
        width,
        height,
        backgroundColor: fallbackColor,
        borderRadius,
        overflow: "hidden",
        ...sx,
      }}
    >
      {/* Loading Skeleton */}
      {showSkeleton && isLoading && (
        <Skeleton
          variant="rectangular"
          animation="wave"
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            borderRadius,
          }}
        />
      )}

      {/* Image */}
      <Box
        component="img"
        src={hasError ? fallbackSrc : src}
        alt={alt}
        onLoad={handleLoad}
        onError={handleError}
        sx={{
          width: "100%",
          height: "100%",
          objectFit,
          borderRadius,
          opacity: isLoading ? 0 : 1,
          transition: "opacity 0.3s ease",
        }}
        {...props}
      />
    </Box>
  );
};

export default Image;
