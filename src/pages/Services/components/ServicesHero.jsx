import React from "react";
import { Box, Container, Typography } from "@mui/material";

const ServicesHero = () => {
  return (
    <Box
      sx={{
        background: "linear-gradient(135deg,#EDF4F8,#D6E6F0)",
        py: { xs: 8, md: 10 },
        textAlign: "center",
      }}
    >
      <Container maxWidth="lg">

        <Typography
          variant="h3"
          sx={{ fontWeight: 700, color: "primary.main", mb: 2 }}
        >
          Our Services
        </Typography>

        <Typography sx={{ maxWidth: "700px", mx: "auto", color: "text.secondary" }}>
          We provide a wide range of technology services including web
          development, cloud infrastructure, AI solutions, and quality
          assurance to help businesses grow digitally.
        </Typography>

      </Container>
    </Box>
  );
};

export default ServicesHero;