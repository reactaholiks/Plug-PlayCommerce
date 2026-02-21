import { Box } from "@mui/material";
import Header from "../components/Header/Header";
import { createContext, useEffect, useState } from "react";
import FooterTrade from "../components/Footer/Footer";
import { useMobileCheck } from "../utils/useMobileUtility";
import MobileHeader from "../components/Header/MobileHeader";

export const productContext = createContext();

const MainLayout = ({ children }) => {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const isMobile = useMobileCheck();

  return (
    <productContext.Provider value={{ theme }}>
      {isMobile ? (
        <MobileHeader theme={theme} toggleTheme={toggleTheme} />
      ) : (
        <Header toggleTheme={toggleTheme} theme={theme} />
      )}
      <Box
        component="main"
        sx={{
          minHeight: "calc(100vh - 200px)",
          backgroundColor: theme === "dark" ? "#121212" : "#fff",
        }}
      >
        {children}
      </Box>
      <FooterTrade />
    </productContext.Provider>
  );
};

export default MainLayout;
