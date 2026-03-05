import React from "react";
import { Box, Container, Grid, Typography, Button } from "@mui/material";
import { motion } from "framer-motion";

import heroImage from "../../../assets/image/hero-bg.jpg";
import hero from "../../../assets/image/hero.png";


const HeroSection = () => {
  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        py: { xs: 10, md: 14 },

        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "70%", // reduces image size
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          opacity: 0.15, // reduce opacity
          zIndex: 0,
        },
      }}
    >
      {/* Decorative Blur */}
      <Box
        sx={{
          position: "absolute",
          width: 400,
          height: 400,
          background: "primary.500",
          borderRadius: "50%",
          filter: "blur(120px)",
          top: -100,
          right: -100,
          opacity: 0.5,
        }}
      />

      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 1,
        }}
      >
        <Grid container spacing={6} alignItems="center">
          {/* LEFT CONTENT */}
          <Grid size={{ xs: 12, md: 6 }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <Typography
                sx={{
                  color: "secondary.main",
                  fontWeight: 600,
                  mb: 2,
                }}
              >
                Modern Software Development
              </Typography>

              <Typography
                variant="h2"
                sx={{
                  fontWeight: 800,
                  lineHeight: 1.2,
                  mb: 3,
                  fontSize: { xs: "2.3rem", md: "3.2rem" },
                }}
              >
                Build{" "}
                <Box component="span" sx={{ color: "primary.main" }}>
                  Scalable Digital
                </Box>{" "}
                Solutions
              </Typography>

              <Typography
                sx={{
                  color: "text.secondary",
                  mb: 4,
                  fontSize: "1.1rem",
                  maxWidth: 520,
                }}
              >
                We build intelligent digital systems powered by modern
                technology, AI & Machine Learning, and rigorous quality testing.
                From scalable web and mobile applications to enterprise-grade
                software, our solutions are engineered for performance and
                long-term growth. We are also the creators of IcebergTech CRM,
                our proprietary platform designed to streamline sales and
                operations with clarity, intelligence, and control.
              </Typography>

              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                <Button variant="contained" size="large">
                  Get Started
                </Button>

                <Button variant="outlined" size="large">
                  Our Services
                </Button>
              </Box>
            </motion.div>
          </Grid>

          {/* RIGHT IMAGE */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box sx={{ display: "flex", justifyContent: "center" }}>
              <motion.img
                src={hero}
                alt="hero"
                style={{
                  width: "100%",
                  maxWidth: "520px",
                }}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default HeroSection;
