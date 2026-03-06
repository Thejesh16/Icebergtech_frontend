import React from "react";
import { Box, Typography, Button, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import heroBg from "../../../assets/images/hero.png";

const HeroSection = () => {
  const theme = useTheme();
  const palette = theme.palette;

  const particles = [
    { width: 5, height: 5, background: palette.primary[400], top: "22%", left: "4%", animationDuration: "6s", animationDelay: "0s" },
    { width: 4, height: 4, background: palette.tertiary[200], top: "60%", left: "8%", animationDuration: "8s", animationDelay: "1s" },
    { width: 6, height: 6, background: palette.primary.main, top: "40%", left: "1%", animationDuration: "7s", animationDelay: "0.5s" },
    { width: 3, height: 3, background: palette.tertiary.main, top: "80%", left: "16%", animationDuration: "5s", animationDelay: "1.5s" },
    { width: 4, height: 4, background: palette.primary[400], top: "15%", left: "42%", animationDuration: "9s", animationDelay: "2s" },
    { width: 5, height: 5, background: palette.primary[500], top: "70%", left: "55%", animationDuration: "7s", animationDelay: "0.8s" },
  ];

  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
      }}
    >

      {/* Background Image */}
      <Box
        component="img"
        src={heroBg}
        alt=""
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "contrast(1.05) saturate(1.1) brightness(0.45)",
          zIndex: 0,
        }}
      />

      {/* Top/Bottom vignette */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(
            180deg,
            ${palette.secondary[900]}CC 0%,
            transparent 20%,
            transparent 80%,
            ${palette.secondary[900]}CC 100%
          )`,
          zIndex: 1,
        }}
      />

      {/* Grid overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(${palette.primary[400]}22 1px, transparent 1px),
            linear-gradient(90deg, ${palette.primary[400]}22 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          zIndex: 1,
        }}
      />

      {/* Ambient glow left */}
      <Box
        sx={{
          position: "absolute",
          width: { xs: 300, md: 580 },
          height: { xs: 300, md: 580 },
          background: `radial-gradient(circle, ${palette.primary.main}44 0%, transparent 65%)`,
          borderRadius: "50%",
          filter: "blur(80px)",
          top: "-12%",
          left: "-6%",
          zIndex: 1,
        }}
      />

      {/* Ambient glow right */}
      <Box
        sx={{
          position: "absolute",
          width: { xs: 200, md: 420 },
          height: { xs: 200, md: 420 },
          background: `radial-gradient(circle, ${palette.tertiary.main}33 0%, transparent 65%)`,
          borderRadius: "50%",
          filter: "blur(65px)",
          bottom: "-10%",
          right: "5%",
          zIndex: 1,
        }}
      />

      {/* Floating particles */}
      {particles.map((p, i) => (
        <Box
          key={i}
          sx={{
            position: "absolute",
            width: p.width,
            height: p.height,
            borderRadius: "50%",
            background: p.background,
            top: p.top,
            left: p.left,
            zIndex: 2,
          }}
        />
      ))}

      {/* Content */}
      <Box
        sx={{
          position: "relative",
          zIndex: 4,
          width: "100%",
          px: { xs: 3, sm: 6, md: 10, lg: 14 },
          py: { xs: 12, md: 0 },
          maxWidth: { xs: "100%", md: "720px", lg: "800px" },
        }}
      >

        {/* Badge */}
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1.2,
              mb: 3,
              px: 2.2,
              py: 0.8,
              borderRadius: "100px",
              border: `1px solid ${palette.primary[400]}`,
              background: `${palette.secondary[900]}99`,
              backdropFilter: "blur(12px)",
            }}
          >
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: palette.primary[400],
              }}
            />
          </Box>
        </motion.div>

        {/* Heading */}
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
          <Typography
            component="h1"
            sx={{
              fontWeight: 500,
              lineHeight: 1.06,
              mb: 2.5,
              fontSize: { xs: "30px", sm: "34px", md: "44px", lg: "55px" },
              letterSpacing: "-0.03em",
              whiteSpace: "nowrap",
            }}
          >
            <Box
              component="span"
              sx={{
                background: `linear-gradient(125deg, ${palette.primary[400]} 0%, ${palette.tertiary.main} 50%, ${palette.tertiary[100]} 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Hello From IcebergTech
            </Box>
          </Typography>
        </motion.div>

        {/* Subtitle */}
        <Typography
          sx={{
            fontSize: { xs: "13px", md: "17px" },
            color: palette.tertiary[100],
            fontWeight: 600,
            mb: 3,
          }}
        >
          Innovative Surface Deep-Tech Development Solutions
        </Typography>

        {/* Body */}
        <Typography
          sx={{
            color: palette.tertiary[200],
            mb: 5,
            fontSize: { xs: "14px", md: "16px" },
            lineHeight: 1.9,
            maxWidth: "520px",
          }}
        >
          Empowering businesses with scalable software, intelligent automation,
          and powerful digital products. At Icebergtech, we build technology
          that helps startups, SMEs, and enterprises streamline operations,
          improve productivity, and accelerate growth.
        </Typography>

        {/* Buttons */}
        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
          <Button
            variant="contained"
            sx={{
              background: palette.tertiary[100],
              color: palette.primary[700],
              borderRadius: "50px",
              px: 4,
              py: 1.4,
              fontWeight: 700,
              textTransform: "none",
              "&:hover": {
                background: palette.primary[700],
                color: palette.primary.contrastText,
              },
            }}
          >
            Start Now
          </Button>

          <Button
            variant="outlined"
            sx={{
              borderColor: palette.primary[400],
              color: palette.tertiary.main,
              borderRadius: "50px",
              px: 4,
              py: 1.4,
              textTransform: "none",
              "&:hover": {
                background: `${palette.primary[400]}22`,
              },
            }}
          >
            Explore
          </Button>
        </Box>

      </Box>
    </Box>
  );
};

export default HeroSection;