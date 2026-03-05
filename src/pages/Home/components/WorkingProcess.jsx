import React from "react";
import { Box, Container, Grid, Typography } from "@mui/material";
import { motion } from "framer-motion";

const steps = [
  { title: "Requirement Analysis" },
  { title: "Planning & Design" },
  { title: "Development" },
  { title: "Testing & Deployment" },
];

const WorkingProcess = () => {
  return (
    <Box sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">

        <Typography
          variant="h4"
          align="center"
          sx={{ fontWeight: 700, mb: 6 }}
        >
          Our Working Process
        </Typography>

        <Grid container spacing={4}>
          {steps.map((step, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <motion.div whileHover={{ scale: 1.05 }}>
                <Box
                  sx={{
                    textAlign: "center",
                    p: 4,
                    borderRadius: "10px",
                    border: "1px solid #E0E7EF",
                  }}
                >
                  <Typography
                    variant="h5"
                    sx={{ color: "primary.main", fontWeight: 700 }}
                  >
                    {index + 1}
                  </Typography>

                  <Typography variant="h6" sx={{ mt: 2 }}>
                    {step.title}
                  </Typography>
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>

      </Container>
    </Box>
  );
};

export default WorkingProcess;