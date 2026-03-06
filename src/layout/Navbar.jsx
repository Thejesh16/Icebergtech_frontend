import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  IconButton,
  Drawer,
  Box,
  Slide,
  useScrollTrigger,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import { Link } from "react-router-dom";

import logo from "../assets/images/Finaltechlogo.jpg";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Our Services", path: "/services" },
  { name: "Our Product", path: "/products" },
  { name: "Blog", path: "/blog" },
  { name: "Contact Us", path: "/contact" },
];

function HideOnScroll(props) {
  const trigger = useScrollTrigger();

  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {props.children}
    </Slide>
  );
}

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawer = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <>
      <HideOnScroll>
        <AppBar
          position="sticky"
          elevation={0}
          sx={{
            backgroundColor: "background.paper",
            borderBottom: "1px solid",
            borderColor: "primary.100",
          }}
        >
          <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
            
            {/* Logo */}
            <Box component={Link} to="/" sx={{ display: "flex", alignItems: "center" }}>
              <img
                src={logo}
                alt="Icebergs"
                style={{ height: "90px" }}
              />
            </Box>

            {/* Desktop Menu */}
            <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1 }}>
              {navItems.map((item) => (
                <Button
                  key={item.name}
                  component={Link}
                  to={item.path}
                  sx={{
                    color: "primary.main",
                    fontWeight: 600,
                    fontSize: "1rem",
                    px: 2,
                    "&:hover": {
                      backgroundColor: "primary.50",
                    },
                  }}
                >
                  {item.name}
                </Button>
              ))}
            </Box>

            {/* Mobile Menu Icon */}
            <IconButton
              onClick={handleDrawer}
              sx={{
                display: { xs: "flex", md: "none" },
                color: "primary.main",
              }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </AppBar>
      </HideOnScroll>

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={mobileOpen} onClose={handleDrawer}>
        <Box
          sx={{
            width: 260,
            p: 2,
            backgroundColor: "background.paper",
            height: "100%",
          }}
        >
          {navItems.map((item) => (
            <Button
              key={item.name}
              component={Link}
              to={item.path}
              fullWidth
              onClick={handleDrawer}
              sx={{
                justifyContent: "flex-start",
                mb: 1,
                color: "primary.main",
                fontWeight: 600,
              }}
            >
              {item.name}
            </Button>
          ))}
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;