import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Box } from "@mui/material";

const MainLayout = () => {
  return (
    <Box>
      <Navbar />

      <Box component="main" sx={{ minHeight: "80vh" }}>
        <Outlet />
      </Box>

      <Footer />
    </Box>
  );
};

export default MainLayout;