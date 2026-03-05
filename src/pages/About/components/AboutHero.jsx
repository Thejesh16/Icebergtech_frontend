import React from "react";
import { Box, Container, Typography } from "@mui/material";

const AboutHero = () => {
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
          About Icebergs
        </Typography>

        <Typography
          sx={{
            maxWidth: "700px",
            mx: "auto",
            color: "text.secondary",
          }}
        >
          We are a technology company focused on building modern software,
          scalable web applications, DevOps infrastructure, and AI-driven
          solutions for businesses worldwide.
        </Typography>

      </Container>
    </Box>
  );
};

export default AboutHero;