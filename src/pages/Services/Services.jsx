import React from "react";
import { Box, Container, Typography } from "@mui/material";

const Services = () => {
  return (
    <Container sx={{ py: 10 }}>

      <Box id="frontend" sx={{ mb: 10 }}>
        <Typography variant="h4" color="primary.main">
          Frontend Development
        </Typography>
        <Typography>
          We build responsive and modern UI using React, Next.js and Material UI.
        </Typography>
      </Box>

      <Box id="backend" sx={{ mb: 10 }}>
        <Typography variant="h4" color="primary.main">
          Backend Development
        </Typography>
        <Typography>
          Secure APIs and scalable server architecture using Node.js.
        </Typography>
      </Box>

      <Box id="fullstack" sx={{ mb: 10 }}>
        <Typography variant="h4" color="primary.main">
          Full Stack Development
        </Typography>
        <Typography>
          End-to-end web application development.
        </Typography>
      </Box>

      <Box id="devops" sx={{ mb: 10 }}>
        <Typography variant="h4" color="primary.main">
          DevOps Solutions
        </Typography>
        <Typography>
          CI/CD pipelines, Docker, Kubernetes and cloud deployment.
        </Typography>
      </Box>

      <Box id="ai" sx={{ mb: 10 }}>
        <Typography variant="h4" color="primary.main">
          AI & Machine Learning
        </Typography>
        <Typography>
          Intelligent automation and predictive analytics solutions.
        </Typography>
      </Box>

      <Box id="qa" sx={{ mb: 10 }}>
        <Typography variant="h4" color="primary.main">
          Testing & Quality Assurance
        </Typography>
        <Typography>
          Automated testing, QA strategies and performance testing.
        </Typography>
      </Box>

    </Container>
  );
};

export default Services;