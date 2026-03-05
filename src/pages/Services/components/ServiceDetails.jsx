import React from "react";
import { Box, Container, Grid, Typography } from "@mui/material";

const serviceDetails = [
  {
    title: "Frontend Development",
    description:
      "We build responsive and modern user interfaces using technologies like React, Next.js, and Material UI."
  },
  {
    title: "Backend Development",
    description:
      "Our backend services focus on scalable APIs, database architecture, and secure server-side applications."
  },
  {
    title: "Full-Stack Development",
    description:
      "End-to-end web application development including frontend, backend, and database integration."
  },
  {
    title: "DevOps Solutions",
    description:
      "CI/CD pipelines, containerization, and cloud infrastructure using Docker, Kubernetes, and AWS."
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    description:
      "AI-powered solutions including predictive analytics, automation, and intelligent systems."
  },
  {
    title: "Testing & Quality Assurance",
    description:
      "Comprehensive testing strategies including automation testing, performance testing, and QA processes."
  },
];

const ServiceDetails = () => {
  return (
    <Box sx={{ py: { xs: 8, md: 10 }, background: "background.default" }}>
      <Container maxWidth="lg">

        <Grid container spacing={4}>

          {serviceDetails.map((service, index) => (
            <Grid item xs={12} md={6} key={index}>

              <Box
                sx={{
                  p: 4,
                  borderRadius: 2,
                  border: "1px solid",
                  borderColor: "primary.100",
                }}
              >

                <Typography
                  variant="h5"
                  sx={{ fontWeight: 700, color: "primary.main", mb: 2 }}
                >
                  {service.title}
                </Typography>

                <Typography color="text.secondary">
                  {service.description}
                </Typography>

              </Box>

            </Grid>
          ))}

        </Grid>

      </Container>
    </Box>
  );
};

export default ServiceDetails;