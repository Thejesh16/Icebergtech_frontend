import React, { useState } from "react";
import { Box, Typography, Container, Chip, useTheme } from "@mui/material";
import { motion } from "framer-motion";

// ── SVG Icons ─────────────────────────────────────────────
const icons = {
  crm: (
    <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
      <rect x="4" y="8" width="32" height="24" rx="4" stroke="currentColor" strokeWidth="2"/>
      <path d="M4 14h32" stroke="currentColor" strokeWidth="2"/>
      <circle cx="14" cy="24" r="3" stroke="currentColor" strokeWidth="1.8"/>
      <path d="M8 31c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M26 20h6M26 24h4M26 28h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
};

// ── Featured Card ──────────────────────────────────────────
const FeaturedCard = ({ service, palette }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65 }}
    >
      <Box
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        sx={{
          position: "relative",
          borderRadius: "24px",
          overflow: "hidden",
          transition: "all .35s ease",
          transform: hovered ? "translateY(-5px)" : "translateY(0)",
          boxShadow: hovered
            ? `0 32px 80px ${palette.primary.main}40`
            : `0 4px 24px ${palette.primary.main}22`,
          background: `linear-gradient(160deg, ${palette.primary[800]} 0%, ${palette.primary[700]} 60%, ${palette.primary[600]} 100%)`,
          border: `1px solid ${palette.primary[600]}`,
        }}
      >
        {/* Image */}
        <Box
          component="img"
          src={service.image}
          alt={service.title}
          sx={{
            width: "100%",
            height: { xs: 220, md: 360 },
            objectFit: "cover",
            transition: "transform .7s",
            transform: hovered ? "scale(1.05)" : "scale(1)",
            filter: "brightness(.75)",
          }}
        />

        {/* Title */}
        <Box sx={{ p: { xs: 3, md: 4 } }}>
          <Typography
            sx={{
              fontSize: { xs: 24, md: 34 },
              fontWeight: 800,
              color: "#fff",
            }}
          >
            {service.title}
          </Typography>

          <Typography
            sx={{
              color: palette.tertiary[200],
              mt: 1,
              fontSize: { xs: 14, md: 16 },
              lineHeight: 1.8,
            }}
          >
            {service.desc}
          </Typography>
        </Box>
      </Box>
    </motion.div>
  );
};

// ── Service Card ───────────────────────────────────────────
const ServiceCard = ({ service, index, palette }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      style={{ height: "100%" }}
    >
      <Box
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        sx={{
          height: "100%",
          borderRadius: "20px",
          overflow: "hidden",
          background: palette.background.paper,
          border: `1px solid ${palette.divider}`,
          transition: "all .3s",
          transform: hovered ? "translateY(-6px)" : "none",
        }}
      >
        <Box
          component="img"
          src={service.image}
          alt={service.title}
          sx={{
            width: "100%",
            height: 180,
            objectFit: "cover",
          }}
        />

        <Box sx={{ p: 3 }}>
          <Typography
            sx={{
              fontWeight: 800,
              fontSize: 18,
              color: palette.text.primary,
            }}
          >
            {service.title}
          </Typography>

          <Typography
            sx={{
              fontSize: 13,
              color: palette.text.secondary,
              mt: 1,
              lineHeight: 1.7,
            }}
          >
            {service.desc}
          </Typography>
        </Box>
      </Box>
    </motion.div>
  );
};

// ── Main Section ───────────────────────────────────────────
const ProductsServices = () => {
  const theme = useTheme();
  const palette = theme.palette;

  const services = [
    {
      id: "saas",
      title: "SaaS Products",
      desc: "Our flagship CRM platform helps businesses manage customers, sales pipelines, and teams efficiently.",
      featured: true,
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&q=85",
    },
    {
      id: "custom",
      title: "Custom Software",
      desc: "We design scalable software tailored to your business.",
      featured: false,
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=85",
    },
    {
      id: "web",
      title: "Web & Mobile Apps",
      desc: "Modern high-performance apps for every device.",
      featured: false,
      image:
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=85",
    },
    {
      id: "automation",
      title: "Business Automation",
      desc: "Automate operations and increase productivity.",
      featured: false,
      image:
        "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=800&q=85",
    },
    {
      id: "consulting",
      title: "IT Consulting",
      desc: "Digital strategies and technology guidance.",
      featured: false,
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=85",
    },
  ];

  const featured = services.filter((s) => s.featured);
  const rest = services.filter((s) => !s.featured);

  return (
    <Box
      sx={{
        background: palette.background.default,
        py: { xs: 10, md: 14 },
      }}
    >
      <Container maxWidth="lg">

        {/* Header */}
        <Box textAlign="center" mb={{ xs: 6, md: 8 }}>
          <Typography
            sx={{
              fontSize: { xs: 32, md: 48 },
              fontWeight: 900,
              color: palette.text.primary,
            }}
          >
            Products & Services
          </Typography>

          <Typography
            sx={{
              mt: 2,
              maxWidth: 520,
              mx: "auto",
              color: palette.text.secondary,
              fontSize: { xs: 14, md: 16 },
            }}
          >
            End-to-end technology solutions built to scale with your business.
          </Typography>
        </Box>

        {/* Featured */}
        <Box mb={5}>
          {featured.map((service) => (
            <FeaturedCard
              key={service.id}
              service={service}
              palette={palette}
            />
          ))}
        </Box>

        {/* Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              lg: "repeat(4,1fr)",
            },
            gap: 3,
          }}
        >
          {rest.map((service, i) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={i}
              palette={palette}
            />
          ))}
        </Box>

      </Container>
    </Box>
  );
};

export default ProductsServices;