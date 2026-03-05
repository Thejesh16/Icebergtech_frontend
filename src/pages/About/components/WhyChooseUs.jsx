import React from "react";
import { Box, Container, Grid, Typography } from "@mui/material";

const points = [
  "Expert development team",
  "Modern technologies",
  "Scalable architecture",
  "Agile development process",
  "Reliable support",
  "Enterprise quality solutions",
];

const WhyChooseUs = () => {
  return (
    <Box sx={{ py: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">

        <Typography
          variant="h4"
          align="center"
          sx={{ fontWeight: 700, mb: 6 }}
        >
          Why Choose Us
        </Typography>

        <Grid container spacing={4}>
          {points.map((point, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>

              <Box
                sx={{
                  p: 4,
                  borderRadius: 2,
                  border: "1px solid",
                  borderColor: "primary.100",
                  textAlign: "center",
                }}
              >
                <Typography sx={{ fontWeight: 600 }}>
                  {point}
                </Typography>
              </Box>

            </Grid>
          ))}
        </Grid>

      </Container>
    </Box>
  );
};

export default WhyChooseUs;