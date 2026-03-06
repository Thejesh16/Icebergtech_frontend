import React, { useState } from "react";
import { Box, Container, Grid, Typography } from "@mui/material";
import { motion } from "framer-motion";
import palette from "../../../theme/palette"; // ← adjust path to your palette file

// ── Data ──────────────────────────────────────────────────────────────────────
const reasons = [
  {
    number: "01",
    title: "Business-Focused Solutions",
    description: "We build technology that solves real business problems — pragmatic, purposeful, and built for results.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 20l6-6 4 4 10-12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="4"  cy="20" r="1.5" fill="currentColor"/>
        <circle cx="10" cy="14" r="1.5" fill="currentColor"/>
        <circle cx="14" cy="18" r="1.5" fill="currentColor"/>
        <circle cx="24" cy="6"  r="1.5" fill="currentColor"/>
      </svg>
    ),
    color: "primary.400",
  },
  {
    number: "02",
    title: "Affordable Enterprise Software",
    description: "Powerful tools designed for startups, SMEs, and growing enterprises — without the enterprise price tag.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="3" y="8" width="22" height="16" rx="3" stroke="currentColor" strokeWidth="2"/>
        <path d="M9 8V6a5 5 0 0110 0v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M14 15v3M12 17h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="14" cy="15" r="1.5" fill="currentColor"/>
      </svg>
    ),
    color: "primary.500",
  },
  {
    number: "03",
    title: "Scalable Architecture",
    description: "Our solutions are built to scale as your business grows — from MVP to enterprise without rebuilding.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="11" y="3"  width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="2"/>
        <rect x="3"  y="19" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="2"/>
        <rect x="19" y="19" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="2"/>
        <path d="M14 9v4M14 13l-8 6M14 13l8 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    color: "primary.600",
  },
  {
    number: "04",
    title: "Agile Development Process",
    description: "Fast development cycles with continuous improvements — ship faster, iterate smarter, deliver more.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="2"/>
        <path d="M14 8v6l4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 5l2 2-2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: "tertiary.600",
  },
  {
    number: "05",
    title: "Dedicated Support Team",
    description: "Reliable technical support and long-term partnership — we're with you beyond launch day.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 3C8.477 3 4 7.477 4 13v4a3 3 0 006 0v-3a3 3 0 00-3-2.83V13a7 7 0 1114 0v1.17A3 3 0 0018 17v3a3 3 0 006 0v-4c0-5.523-4.477-10-10-10z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
      </svg>
    ),
    color: "primary.700",
  },
];

// Helper: resolve "primary.400" → palette.primary[400]
const resolveColor = (key) => {
  const [group, shade] = key.split(".");
  return palette[group]?.[shade] ?? key;
};

// ── Card ──────────────────────────────────────────────────────────────────────
const ReasonCard = ({ card, index, isActive, onClick }) => {
  const color = resolveColor(card.color);

  return (
    <motion.div
      custom={index}
      initial={{ opacity: 0, x: index % 2 === 0 ? -32 : 32 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      onClick={onClick}
      style={{ cursor: "pointer" }}
    >
      <Box
        sx={{
          position: "relative",
          borderRadius: "18px",
          overflow: "hidden",
          p: { xs: 3, md: 3.5 },
          border: `1px solid ${isActive ? `${palette.primary[400]}88` : `${palette.tertiary.main}1A`}`,
          background: isActive
            ? `linear-gradient(135deg, ${palette.primary[800]}F2 0%, ${palette.secondary[800]}FA 100%)`
            : `linear-gradient(135deg, ${palette.secondary[700]}B3 0%, ${palette.secondary[800]}D9 100%)`,
          backdropFilter: "blur(16px)",
          transition: "all 0.32s ease",
          boxShadow: isActive
            ? `0 12px 40px ${palette.primary.main}38, inset 0 1px 0 rgba(255,255,255,0.06)`
            : `0 2px 16px rgba(0,0,0,0.25)`,
          "&:hover": {
            borderColor: `${palette.primary[400]}66`,
            boxShadow: `0 8px 32px ${palette.primary.main}2E`,
            transform: "translateY(-2px)",
          },
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0, left: 0, right: 0,
            height: "2px",
            background: isActive
              ? `linear-gradient(90deg, transparent, ${color}, transparent)`
              : "transparent",
            transition: "background 0.3s ease",
          },
        }}
      >
        <Box sx={{ display: "flex", gap: 2.5, alignItems: "flex-start" }}>

          {/* Icon */}
          <Box sx={{ flexShrink: 0 }}>
            <Box
              sx={{
                width: 52, height: 52,
                borderRadius: "14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: isActive
                  ? `${color}33`
                  : `${palette.primary.main}1A`,
                border: `1px solid ${isActive ? `${color}55` : `${palette.primary.main}33`}`,
                color: isActive ? color : `${palette.tertiary.main}8C`,
                transition: "all 0.3s ease",
              }}
            >
              {card.icon}
            </Box>
          </Box>

          {/* Text */}
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
              <Typography
                sx={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "10px",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: isActive ? color : `${palette.primary[400]}80`,
                  transition: "color 0.3s ease",
                }}
              >
                {card.number}
              </Typography>
              <Box sx={{ flex: 1, height: "1px", background: isActive ? `${color}44` : `${palette.tertiary.main}1A` }} />
            </Box>

            <Typography
              sx={{
                fontSize: { xs: "15px", md: "16px" },
                fontWeight: 700,
                color: isActive ? palette.tertiary[100] : `${palette.tertiary[200]}BF`,
                mb: 0.8,
                letterSpacing: "-0.01em",
                lineHeight: 1.3,
                transition: "color 0.3s ease",
              }}
            >
              {card.title}
            </Typography>

            <Typography
              sx={{
                fontSize: "13.5px",
                color: isActive ? `${palette.tertiary[300]}BF` : `${palette.tertiary.main}73`,
                lineHeight: 1.7,
                transition: "color 0.3s ease",
              }}
            >
              {card.description}
            </Typography>
          </Box>
        </Box>
      </Box>
    </motion.div>
  );
};

// ── Central Display ───────────────────────────────────────────────────────────
const CentralDisplay = ({ activeIndex }) => {
  const active    = reasons[activeIndex];
  const color     = resolveColor(active.color);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: 4, py: { xs: 2, md: 0 } }}>

      {/* Heading */}
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
        <Box sx={{ textAlign: "center" }}>
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              mb: 2.5,
              px: 2, py: 0.7,
              borderRadius: "100px",
              border: `1px solid ${palette.primary[400]}66`,
              background: `${palette.primary.main}1A`,
              backdropFilter: "blur(8px)",
            }}
          >
            <Box sx={{ width: 7, height: 7, borderRadius: "50%", background: palette.primary[400], boxShadow: `0 0 8px ${palette.primary[400]}` }} />
            <Typography sx={{ fontSize: "10px", color: palette.tertiary.main, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Our Advantage
            </Typography>
          </Box>

          <Typography
            component="h2"
            sx={{
              fontSize: { xs: "28px", sm: "32px", md: "38px", lg: "44px" },
              fontWeight: 900,
              color: palette.secondary.contrastText,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
              mb: 1.5,
            }}
          >
            Why Choose
            <Box
              component="span"
              sx={{
                display: "block",
                background: `linear-gradient(135deg, ${palette.primary[400]} 0%, ${palette.tertiary.main} 55%, ${palette.tertiary[100]} 100%)`,
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                animation: "shimmer 4s linear infinite",
              }}
            >
              IcebergTech?
            </Box>
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "13px", md: "14.5px" },
              color: `${palette.tertiary.main}99`,
              lineHeight: 1.75,
              maxWidth: "260px",
              mx: "auto",
            }}
          >
            Technology that moves your business forward — reliably and efficiently.
          </Typography>
        </Box>
      </motion.div>

      {/* Active card spotlight */}
      <motion.div
        key={activeIndex}
        initial={{ opacity: 0, scale: 0.88, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        style={{ width: "100%", maxWidth: "280px" }}
      >
        <Box
          sx={{
            borderRadius: "20px",
            p: 3.5,
            background: `linear-gradient(145deg, ${palette.primary[800]} 0%, ${palette.primary[700]} 100%)`,
            border: `1px solid ${color}44`,
            boxShadow: `0 20px 60px ${palette.primary.main}4D, 0 0 0 1px ${color}22`,
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0, left: 0, right: 0,
              height: "3px",
              background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
            },
          }}
        >
          {/* Glow blob */}
          <Box sx={{ position: "absolute", width: "140px", height: "140px", background: `radial-gradient(circle, ${color}22 0%, transparent 70%)`, filter: "blur(30px)", top: "-20px", left: "50%", transform: "translateX(-50%)", pointerEvents: "none" }} />

          {/* Icon */}
          <Box
            sx={{
              width: 64, height: 64,
              borderRadius: "18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: `linear-gradient(135deg, ${color}33, ${color}18)`,
              border: `1px solid ${color}44`,
              color: color,
              mx: "auto",
              mb: 2,
              position: "relative",
              zIndex: 1,
            }}
          >
            {React.cloneElement(active.icon, { width: 32, height: 32 })}
          </Box>

          <Typography sx={{ fontFamily: "'DM Mono', monospace", fontSize: "10px", color: color, letterSpacing: "0.12em", mb: 1, fontWeight: 700, position: "relative", zIndex: 1 }}>
            {active.number} / 05
          </Typography>
          <Typography sx={{ fontSize: "16px", fontWeight: 800, color: palette.tertiary[100], mb: 1.2, letterSpacing: "-0.01em", position: "relative", zIndex: 1 }}>
            {active.title}
          </Typography>
          <Typography sx={{ fontSize: "12.5px", color: `${palette.tertiary[300]}B8`, lineHeight: 1.7, position: "relative", zIndex: 1 }}>
            {active.description}
          </Typography>
        </Box>
      </motion.div>

      {/* Step dots */}
      <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
        {reasons.map((_, i) => (
          <Box
            key={i}
            sx={{
              width: i === activeIndex ? 24 : 7,
              height: 7,
              borderRadius: "4px",
              background: i === activeIndex ? palette.primary[400] : `${palette.primary.main}4D`,
              transition: "all 0.3s ease",
              cursor: "pointer",
              boxShadow: i === activeIndex ? `0 0 8px ${palette.primary[400]}88` : "none",
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

// ── Main Section ──────────────────────────────────────────────────────────────
const AboutSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        py: { xs: 10, md: 14 },
        background: `
          radial-gradient(ellipse at 0% 0%,   ${palette.primary[800]}E6 0%, transparent 55%),
          radial-gradient(ellipse at 100% 100%, ${palette.secondary[500]}D9 0%, transparent 55%),
          radial-gradient(ellipse at 50% 50%,  ${palette.primary.main}26 0%, transparent 70%),
          linear-gradient(160deg,
            ${palette.secondary[500]} 0%,
            ${palette.primary[800]} 20%,
            ${palette.primary[800]} 42%,
            ${palette.secondary[500]} 65%,
            ${palette.secondary[600]} 85%,
            ${palette.secondary[700]} 100%
          )
        `,
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",

        "@keyframes shimmer": {
          "0%":   { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center"  },
        },
        "@keyframes pulseRing": {
          "0%, 100%": { transform: "scale(1)",    opacity: 0.15 },
          "50%":      { transform: "scale(1.08)", opacity: 0.3  },
        },
        "@keyframes rotateSlow": {
          "0%":   { transform: "rotate(0deg)"   },
          "100%": { transform: "rotate(360deg)" },
        },
      }}
    >
      {/* Top separator */}
      <Box sx={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: `linear-gradient(90deg, transparent 0%, ${palette.tertiary.main}33 30%, ${palette.primary[400]}80 50%, ${palette.tertiary.main}33 70%, transparent 100%)`, zIndex: 1 }} />

      {/* Ambient glow — top left */}
      <Box sx={{ position: "absolute", width: { xs: 300, md: 500 }, height: { xs: 300, md: 500 }, background: `radial-gradient(circle, ${palette.primary[800]} 0%, transparent 70%)`, borderRadius: "50%", filter: "blur(80px)", top: -120, left: -100, opacity: 0.55, zIndex: 0 }} />

      {/* Ambient glow — bottom right */}
      <Box sx={{ position: "absolute", width: { xs: 250, md: 420 }, height: { xs: 250, md: 420 }, background: `radial-gradient(circle, ${palette.primary.main} 0%, transparent 70%)`, borderRadius: "50%", filter: "blur(100px)", bottom: -100, right: -60, opacity: 0.18, zIndex: 0 }} />

      {/* Rotating ring — outer */}
      <Box sx={{ position: "absolute", width: { xs: 300, md: 520 }, height: { xs: 300, md: 520 }, borderRadius: "50%", border: `1px dashed ${palette.primary.main}26`, top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 0, animation: "rotateSlow 40s linear infinite", pointerEvents: "none" }} />

      {/* Rotating ring — inner */}
      <Box sx={{ position: "absolute", width: { xs: 200, md: 360 }, height: { xs: 200, md: 360 }, borderRadius: "50%", border: `1px solid ${palette.primary.main}1A`, top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 0, animation: "rotateSlow 28s linear infinite reverse", pointerEvents: "none" }} />

      {/* Pulse ring */}
      <Box sx={{ position: "absolute", width: { xs: 380, md: 640 }, height: { xs: 380, md: 640 }, borderRadius: "50%", border: `2px solid ${palette.primary.main}33`, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "pulseRing 5s ease-in-out infinite", zIndex: 0, pointerEvents: "none" }} />

      {/* Grid texture */}
      <Box sx={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(${palette.primary.main}0D 1px, transparent 1px), linear-gradient(90deg, ${palette.primary.main}0D 1px, transparent 1px)`, backgroundSize: "56px 56px", zIndex: 0, pointerEvents: "none" }} />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Grid container spacing={{ xs: 4, md: 5 }} alignItems="center">

          {/* LEFT — cards 01, 02, 03 */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
              {reasons.slice(0, 3).map((card, i) => (
                <ReasonCard
                  key={card.number}
                  card={card}
                  index={i}
                  isActive={activeIndex === i}
                  onClick={() => setActiveIndex(i)}
                />
              ))}
            </Box>
          </Grid>

          {/* CENTER */}
          <Grid size={{ xs: 12, md: 4 }}>
            <CentralDisplay activeIndex={activeIndex} />
          </Grid>

          {/* RIGHT — cards 04, 05 + stats */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
              {reasons.slice(3).map((card, i) => (
                <ReasonCard
                  key={card.number}
                  card={card}
                  index={i + 3}
                  isActive={activeIndex === i + 3}
                  onClick={() => setActiveIndex(i + 3)}
                />
              ))}

              {/* Stats grid */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <Box
                  sx={{
                    borderRadius: "18px",
                    p: 3,
                    background: `linear-gradient(135deg, ${palette.primary[800]}99 0%, ${palette.secondary[800]}CC 100%)`,
                    border: `1px solid ${palette.primary.main}33`,
                    backdropFilter: "blur(12px)",
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 2,
                  }}
                >
                  {[
                    { value: "200+", label: "Projects Done"  },
                    { value: "5+",   label: "Years Active"   },
                    { value: "50+",  label: "Clients Served" },
                    { value: "99%",  label: "Uptime SLA"     },
                  ].map((stat) => (
                    <Box key={stat.label} sx={{ textAlign: "center" }}>
                      <Typography
                        sx={{
                          fontSize: { xs: "22px", md: "26px" },
                          fontWeight: 900,
                          background: `linear-gradient(135deg, ${palette.primary[400]}, ${palette.tertiary.main})`,
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                          lineHeight: 1,
                          mb: 0.4,
                        }}
                      >
                        {stat.value}
                      </Typography>
                      <Typography sx={{ fontSize: "11px", color: `${palette.tertiary.main}80`, fontWeight: 500 }}>
                        {stat.label}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </motion.div>
            </Box>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
};

export default AboutSection;