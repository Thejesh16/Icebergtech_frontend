import React from "react";
import { Box, Container, Grid, Typography } from "@mui/material";
import { motion } from "framer-motion";

const CompanyIntro = () => {
  return (
    <Box sx={{ py: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">

        <Grid container spacing={6} alignItems="center">

          <Grid item xs={12} md={6}>
            <motion.img
              src="/images/about-company.png"
              alt="company"
              style={{ width: "100%", borderRadius: "12px" }}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography
              variant="h4"
              sx={{ fontWeight: 700, mb: 2 }}
            >
              We Build Scalable Digital Products
            </Typography>

            <Typography sx={{ color: "text.secondary" }}>
              At Icebergs, we specialize in building enterprise-grade web
              applications and cloud infrastructure solutions. Our team
              combines modern development technologies with strategic
              thinking to deliver high-performance digital products.
            </Typography>

          </Grid>

        </Grid>

      </Container>
    </Box>
  );
};

export default CompanyIntro;