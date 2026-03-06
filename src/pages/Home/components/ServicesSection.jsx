import React, { useState } from "react";
import { Box, Container, Typography, useTheme } from "@mui/material";
import { motion } from "framer-motion";

/* ─── Card data — replace image URLs with your own imports later ── */
const cards = [
  {
    id: 0,
    size: "wide",
    title: "Cloud-based SaaS Architecture",
    desc: "Built on modern cloud infrastructure that scales automatically with your business needs.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&q=85&fit=crop&auto=format",
  },
  {
    id: 1,
    size: "wide",
    title: "Secure and Scalable Systems",
    desc: "Enterprise-grade security with end-to-end encryption and architecture that grows with you.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900&q=85&fit=crop&auto=format",
  },
  {
    id: 2,
    size: "small",
    title: "Customizable Workflows",
    desc: "Tailor every process and workflow to match your organization's unique operations.",
    image:
      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=700&q=85&fit=crop&auto=format",
  },
  {
    id: 3,
    size: "small",
    title: "Real-time Dashboards & Analytics",
    desc: "Live data visualizations and actionable insights to drive smarter business decisions.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&q=85&fit=crop&auto=format",
  },
  {
    id: 4,
    size: "small",
    title: "Integration-ready Platforms",
    desc: "Seamlessly connect with your existing tools, APIs, and third-party services.",
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=700&q=85&fit=crop&auto=format",
  },
  {
    id: 5,
    size: "small",
    title: "Role-based Access & Permissions",
    desc: "Granular user controls ensuring the right people have access to the right data.",
    image:
      "https://images.unsplash.com/photo-1633265486064-086b219458ec?w=700&q=85&fit=crop&auto=format",
  },
  {
    id: 6,
    size: "small",
    title: "Automated Reporting & Notifications",
    desc: "Scheduled reports and smart alerts keep your team informed without manual effort.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=85&fit=crop&auto=format",
  },
];

/* ─── Bento Card ─────────────────────────────────────────────── */
const BentoCard = ({ card, palette }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <Box
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      sx={{
        position: "relative",
        borderRadius: "20px",
        overflow: "hidden",
        cursor: "pointer",
        height: { xs: 260, md: 300 },
        border: `1px solid ${hovered ? palette.primary.main : palette.divider}`,
        transition: "all .3s ease",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
        boxShadow: hovered
          ? `0 20px 55px ${palette.primary.main}33`
          : `0 2px 12px ${palette.primary.main}22`,
        background: palette.background.paper,
      }}
    >
      {/* Background Image */}
      <Box
        component="img"
        src={card.image}
        alt={card.title}
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transition: "transform .65s ease",
          transform: hovered ? "scale(1.07)" : "scale(1)",
          filter: hovered ? "brightness(.32)" : "brightness(.52)",
        }}
      />

      {/* Top accent */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: `linear-gradient(90deg, ${palette.primary.main}, ${palette.primary[400]}, transparent)`,
          zIndex: 2,
        }}
      />

      {/* Gradient overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(5,15,24,0.9), rgba(5,15,24,0.35))",
          zIndex: 1,
        }}
      />

      {/* Text */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          p: 3,
          zIndex: 2,
        }}
      >
        <Typography
          sx={{
            color: "#fff",
            fontWeight: 800,
            fontSize: { xs: "1.05rem", md: "1.15rem" },
            mb: 1,
          }}
        >
          {card.title}
        </Typography>

        <Typography
          sx={{
            color: palette.tertiary[200],
            fontSize: "0.85rem",
            lineHeight: 1.6,
          }}
        >
          {card.desc}
        </Typography>
      </Box>
    </Box>
  );
};

/* ─── Main Section ───────────────────────────────────────────── */
const ServicesSection = () => {
  const theme = useTheme();
  const palette = theme.palette;

  const [row1Left, row1Right] = [cards[0], cards[1]];
  const row2 = cards.slice(2, 5);
  const row3 = cards.slice(5);

  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        background: palette.background.default,
        position: "relative",
      }}
    >
      <Container maxWidth="lg">

        {/* Header */}
        <Box sx={{ textAlign: "center", mb: { xs: 6, md: 9 } }}>
          <Typography
            sx={{
              fontWeight: 900,
              fontSize: { xs: "2rem", md: "3rem" },
              color: palette.text.primary,
              mb: 2,
            }}
          >
            Key Features of Our{" "}
            <Box
              component="span"
              sx={{
                background: `linear-gradient(135deg, ${palette.primary.main}, ${palette.primary[400]})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Technology
            </Box>
          </Typography>

          <Typography
            sx={{
              color: palette.text.secondary,
              maxWidth: 520,
              mx: "auto",
            }}
          >
            Everything you need to build, scale, and manage your digital
            operations in one unified platform.
          </Typography>
        </Box>

        {/* Row 1 */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: 2.5,
            mb: 2.5,
          }}
        >
          <BentoCard card={row1Left} palette={palette} />
          <BentoCard card={row1Right} palette={palette} />
        </Box>

        {/* Row 2 */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr" },
            gap: 2.5,
            mb: 2.5,
          }}
        >
          {row2.map((card) => (
            <BentoCard key={card.id} card={card} palette={palette} />
          ))}
        </Box>

        {/* Row 3 */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
            gap: 2.5,
            maxWidth: { md: "66%" },
            mx: "auto",
          }}
        >
          {row3.map((card) => (
            <BentoCard key={card.id} card={card} palette={palette} />
          ))}
        </Box>

      </Container>
    </Box>
  );
};

export default ServicesSection;