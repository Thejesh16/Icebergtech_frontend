import React, { useRef } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardMedia,
} from "@mui/material";
import { motion, useMotionValue, useTransform } from "framer-motion";

const services = [
  {
    title: "Frontend Development",
    image: "/images/services/frontend.png",
    desc: "Modern responsive interfaces using React and Material UI.",
  },
  {
    title: "Backend Development",
    image: "/images/services/backend.png",
    desc: "Secure APIs and scalable backend systems.",
  },
  {
    title: "Full Stack Development",
    image: "/images/services/fullstack.png",
    desc: "Complete web applications from frontend to backend.",
  },
  {
    title: "DevOps Solutions",
    image: "/images/services/devops.png",
    desc: "CI/CD pipelines and cloud infrastructure.",
  },
  {
    title: "AI & Machine Learning",
    image: "/images/services/ai.png",
    desc: "Machine learning models and automation systems.",
  },
  {
    title: "Testing & QA",
    image: "/images/services/testing.png",
    desc: "Automated testing and quality assurance.",
  },
];

const ServicesSection = () => {
  const containerRef = useRef(null);

  const mouseX = useMotionValue(0);

  const translateX = useTransform(mouseX, [0, 1], ["0%", "-40%"]);

  const handleMouseMove = (e) => {
    const { left, width } = containerRef.current.getBoundingClientRect();
    const position = (e.clientX - left) / width;
    mouseX.set(position);
  };

  return (
    <Box
      sx={(theme) => ({
        py: { xs: 10, md: 14 },
        background: theme.palette.primary[50],
        overflow: "hidden",
      })}
    >
      <Container maxWidth="lg">

        {/* Heading */}
        <Box sx={{ textAlign: "center", mb: 8 }}>
          <Typography
            sx={{
              color: "secondary.main",
              fontWeight: 600,
              mb: 1,
            }}
          >
            Our Services
          </Typography>

          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              mb: 2,
              fontSize: { xs: "2rem", md: "2.5rem" },
            }}
          >
            Solutions We Provide
          </Typography>

          <Typography
            sx={{
              color: "text.secondary",
              maxWidth: 600,
              margin: "auto",
            }}
          >
            We provide modern web development, DevOps, AI solutions and
            enterprise applications.
          </Typography>
        </Box>

        {/* Horizontal Motion Section */}
        <Box
          ref={containerRef}
          onMouseMove={handleMouseMove}
          sx={{
            overflow: "hidden",
            cursor: "pointer",
          }}
        >
          <motion.div
            style={{
              display: "flex",
              gap: "24px",
              x: translateX,
            }}
          >
            {services.map((service, index) => (
              <Card
                key={index}
                sx={{
                  minWidth: 300,
                  borderRadius: "16px",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
                }}
              >
                <CardMedia
                  component="img"
                  image={service.image}
                  alt={service.title}
                  sx={{
                    height: 180,
                    objectFit: "contain",
                    p: 3,
                    background: "white",
                  }}
                />

                <CardContent sx={{ textAlign: "center" }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {service.title}
                  </Typography>

                  <Typography
                    sx={{
                      color: "text.secondary",
                      fontSize: "0.9rem",
                    }}
                  >
                    {service.desc}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </Box>

      </Container>
    </Box>
  );
};

export default ServicesSection;