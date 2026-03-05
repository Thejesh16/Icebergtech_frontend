import React from "react";
import { Box, Container, Grid, Typography, Button, Stack } from "@mui/material";
import { motion } from "framer-motion";

const textVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
};

const imageVariant = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7 } }
};

const AboutSection = () => {
  return (
    <Box
      sx={{
        position: "relative",
        py: { xs: 10, md: 14 },
        background: "background.default",
        overflow: "hidden",
      }}
    >
      {/* Decorative Background */}
      <Box
        sx={{
          position: "absolute",
          width: 350,
          height: 350,
          background: "primary.100",
          borderRadius: "50%",
          filter: "blur(120px)",
          left: -100,
          bottom: -100,
          opacity: 0.6,
        }}
      />

      <Container maxWidth="lg">
        <Grid container spacing={8} alignItems="center">

          {/* IMAGE */}
          <Grid item xs={12} md={6}>
            <motion.div
              variants={imageVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <Box
                component="img"
                src="/images/about.png"
                alt="about"
                sx={{
                  width: "100%",
                  borderRadius: "16px",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
                }}
              />
            </motion.div>
          </Grid>

          {/* TEXT */}
          <Grid item xs={12} md={6}>
            <motion.div
              variants={textVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <Typography
                sx={{
                  color: "secondary.main",
                  fontWeight: 600,
                  mb: 1,
                }}
              >
                About Us
              </Typography>

              <Typography
                variant="h3"
                sx={{
                  fontWeight: 700,
                  mb: 3,
                  lineHeight: 1.2,
                  fontSize: { xs: "2rem", md: "2.6rem" },
                }}
              >
                We Build Modern & Scalable
                <Box component="span" sx={{ color: "primary.main" }}>
                  {" "}Digital Products
                </Box>
              </Typography>

              <Typography
                sx={{
                  color: "text.secondary",
                  mb: 4,
                  fontSize: "1.05rem",
                }}
              >
                Icebergs is a technology company delivering scalable digital
                products, AI solutions, DevOps infrastructure, and enterprise
                web applications designed for performance and growth.
              </Typography>

              {/* Feature Points */}
              <Stack spacing={1.5} sx={{ mb: 4 }}>
                <Typography sx={{ color: "text.secondary" }}>
                  ✔ Modern Web Development
                </Typography>
                <Typography sx={{ color: "text.secondary" }}>
                  ✔ Cloud & DevOps Solutions
                </Typography>
                <Typography sx={{ color: "text.secondary" }}>
                  ✔ Artificial Intelligence Integration
                </Typography>
              </Stack>

              {/* CTA */}
              <Button
                variant="contained"
                size="large"
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: "10px",
                }}
              >
                Learn More
              </Button>
            </motion.div>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
};

export default AboutSection;