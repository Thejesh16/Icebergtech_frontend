import React from "react";
import { Box, Container, Grid, Typography, Link } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

const Footer = () => {
  return (
    <Box
      sx={{
        backgroundColor: "primary.main",
        color: "#fff",
        mt: 6,
        pt: 6,
        pb: 3,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          
          {/* Company Info */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Icebergs
            </Typography>

            <Typography variant="body2">
              We build scalable digital solutions including frontend,
              backend, DevOps, AI/ML, and enterprise software
              to help businesses grow.
            </Typography>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} md={2}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Quick Links
            </Typography>

            <Link component={RouterLink} to="/" color="inherit" underline="none" display="block">
              Home
            </Link>

            <Link component={RouterLink} to="/about" color="inherit" underline="none" display="block">
              About Us
            </Link>

            <Link component={RouterLink} to="/blog" color="inherit" underline="none" display="block">
              Blog
            </Link>

            <Link component={RouterLink} to="/contact" color="inherit" underline="none" display="block">
              Contact
            </Link>
          </Grid>

          {/* Services */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Services
            </Typography>

            <Link component={RouterLink} to="/services/frontend-development" color="inherit" underline="none" display="block">
              Frontend Development
            </Link>

            <Link component={RouterLink} to="/services/backend-development" color="inherit" underline="none" display="block">
              Backend Development
            </Link>

            <Link component={RouterLink} to="/services/full-stack-development" color="inherit" underline="none" display="block">
              Full Stack Development
            </Link>

            <Link component={RouterLink} to="/services/devops-solutions" color="inherit" underline="none" display="block">
              DevOps Solutions
            </Link>
          </Grid>

          {/* Contact */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Contact
            </Typography>

            <Typography variant="body2">
              Chennai, Tamil Nadu
            </Typography>

            <Typography variant="body2">
              info@icebergs.com
            </Typography>

            <Typography variant="body2">
              +91 98765 43210
            </Typography>
          </Grid>

        </Grid>

        {/* Bottom */}
        <Box
          sx={{
            borderTop: "1px solid rgba(255,255,255,0.3)",
            mt: 4,
            pt: 2,
            textAlign: "center",
          }}
        >
          <Typography variant="body2">
            © {new Date().getFullYear()} Icebergs. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;