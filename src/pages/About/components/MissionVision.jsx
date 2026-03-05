import React from "react";
import { Box, Container, Grid, Typography, Card, CardContent } from "@mui/material";

const MissionVision = () => {
  return (
    <Box sx={{ py: { xs: 8, md: 10 }, background: "background.default" }}>
      <Container maxWidth="lg">

        <Grid container spacing={4}>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>

                <Typography
                  variant="h5"
                  sx={{ fontWeight: 700, color: "primary.main", mb: 2 }}
                >
                  Our Mission
                </Typography>

                <Typography color="text.secondary">
                  To empower businesses through innovative technology
                  solutions, enabling them to grow faster and operate
                  more efficiently in the digital era.
                </Typography>

              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>

                <Typography
                  variant="h5"
                  sx={{ fontWeight: 700, color: "primary.main", mb: 2 }}
                >
                  Our Vision
                </Typography>

                <Typography color="text.secondary">
                  To become a global technology partner for businesses
                  seeking scalable digital transformation and
                  next-generation software solutions.
                </Typography>

              </CardContent>
            </Card>
          </Grid>

        </Grid>

      </Container>
    </Box>
  );
};

export default MissionVision;