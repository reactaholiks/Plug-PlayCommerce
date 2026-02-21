import { Button, Typography } from "@mui/material";
import { useLocation } from "react-router-dom";

const NotFound = () => {
  const location = useLocation();

  return (
    <div>
      <Typography>404 - Not Found</Typography>
      <p>
        No match for <code>{location.pathname}</code>
      </p>
    </div>
  );
};

export default NotFound;
