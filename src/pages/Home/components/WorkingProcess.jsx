import React from "react";
import { Box, Container, Typography, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import AnchorIcon from "@mui/icons-material/Anchor";
import DesignServicesIcon from "@mui/icons-material/DesignServices";
import CodeIcon from "@mui/icons-material/Code";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";

const WorkingProcess = () => {
  const theme = useTheme();
  const palette = theme.palette;

  const steps = [
    {
      title: "Requirement Analysis",
      description:
        "We analyze your business needs and gather requirements to define the project scope clearly.",
      icon: <AnchorIcon sx={{ fontSize: 36 }} />,
      bg: `linear-gradient(160deg, ${palette.primary.main} 0%, ${palette.primary[700]} 100%)`,
    },
    {
      title: "Planning & Design",
      description:
        "Our team plans the architecture and creates intuitive UI/UX designs for the product.",
      icon: <DesignServicesIcon sx={{ fontSize: 36 }} />,
      bg: `linear-gradient(160deg, ${palette.secondary.main} 0%, ${palette.secondary[500]} 100%)`,
    },
    {
      title: "Development",
      description:
        "Developers build scalable and high-performance solutions using modern technologies.",
      icon: <CodeIcon sx={{ fontSize: 36 }} />,
      bg: `linear-gradient(160deg, ${palette.primary[400]} 0%, ${palette.primary.main} 100%)`,
    },
    {
      title: "Testing & Deployment",
      description:
        "We test thoroughly and deploy your application smoothly to production.",
      icon: <RocketLaunchIcon sx={{ fontSize: 36 }} />,
      bg: `linear-gradient(160deg, ${palette.tertiary.main} 0%, ${palette.tertiary[600]} 100%)`,
    },
  ];

  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        background: palette.background.default,
      }}
    >
      <Container maxWidth="lg">

        <Typography
          variant="h4"
          align="center"
          sx={{
            fontWeight: 700,
            mb: 8,
            color: palette.text.primary,
          }}
        >
          Our Working Process
        </Typography>

        {/* Single horizontal row */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: "stretch",
            justifyContent: "center",
          }}
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.55 }}
              whileHover={{ y: -8 }}
              style={{ flex: 1 }}
            >
              <Box
                sx={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  height: "100%",
                  mx: { xs: 1, sm: 0.75 },
                }}
              >
                {/* Number bubble */}
                <Box
                  sx={{
                    position: "relative",
                    zIndex: 2,
                    width: 62,
                    height: 62,
                    borderRadius: "50%",
                    background: step.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: `4px solid ${palette.background.default}`,
                    boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
                    mb: "-30px",
                  }}
                >
                  <Typography
                    sx={{
                      color: palette.primary.contrastText,
                      fontWeight: 800,
                      fontSize: "1.4rem",
                    }}
                  >
                    {index + 1}
                  </Typography>
                </Box>

                {/* Card body */}
                <Box
                  sx={{
                    width: "100%",
                    flex: 1,
                    background: step.bg,
                    borderRadius: "10px 10px 0 0",
                    pt: "44px",
                    pb: 3,
                    px: 2,
                    textAlign: "center",
                    color: palette.primary.contrastText,
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: 62,
                      left: 0,
                      right: 0,
                      height: "3px",
                      background: "rgba(255,255,255,0.2)",
                      borderRadius: "10px 10px 0 0",
                    },
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      mb: 1.5,
                      fontSize: { xs: "0.95rem", md: "1rem" },
                      lineHeight: 1.3,
                    }}
                  >
                    {step.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      opacity: 0.88,
                      lineHeight: 1.75,
                      fontSize: "0.83rem",
                    }}
                  >
                    {step.description}
                  </Typography>
                </Box>

                {/* Bottom arrow point */}
                <Box
                  sx={{
                    width: "100%",
                    background: step.bg,
                    clipPath:
                      "polygon(0 0, 100% 0, 100% 55%, 50% 100%, 0 55%)",
                    height: 70,
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "center",
                    pt: 0.5,
                    color: "rgba(255,255,255,0.9)",
                  }}
                >
                  {step.icon}
                </Box>

              </Box>
            </motion.div>
          ))}
        </Box>

      </Container>
    </Box>
  );
};

export default WorkingProcess;