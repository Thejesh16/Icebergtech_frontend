import React from "react";
import { Box, Container, Grid, Typography, Card, CardContent } from "@mui/material";
import { motion } from "framer-motion";

const services = [
  "Frontend Development",
  "Backend Development",
  "Full-Stack Development",
  "DevOps Solutions",
  "Artificial Intelligence & Machine Learning",
  "Testing & Quality Assurance",
];

const ServicesGrid = () => {
  return (
    <Box sx={{ py: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">

        <Grid container spacing={4}>
          {services.map((service, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>

              <motion.div whileHover={{ scale: 1.05 }}>
                <Card
                  sx={{
                    height: "100%",
                    textAlign: "center",
                    p: 3,
                    border: "1px solid",
                    borderColor: "primary.100",
                  }}
                >
                  <CardContent>

                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 600 }}
                    >
                      {service}
                    </Typography>

                  </CardContent>
                </Card>
              </motion.div>

            </Grid>
          ))}
        </Grid>

      </Container>
    </Box>
  );
};

export default ServicesGrid;