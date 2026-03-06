import React from "react";
import { Box, Container, Typography, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import HandshakeIcon from "@mui/icons-material/Handshake";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";

const WhyUsSection = () => {
  const theme = useTheme();

  const cards = [
    {
      icon: <EmojiEventsIcon />,
      title: "Modern SaaS Products",
      desc: "We design and develop powerful SaaS platforms that help businesses scale faster with secure, flexible, and cloud-ready solutions.",
    },
    {
      icon: <HandshakeIcon />,
      title: "Custom Software Solutions",
      desc: "From CRM platforms to enterprise systems, we build customized software tailored to business needs across industries.",
    },
    {
      icon: <WorkspacePremiumIcon />,
      title: "Automation & Business Growth",
      desc: "We help organizations simplify operations, improve customer relationships, and automate complex workflows using scalable technology.",
    },
  ];

  return (
    <Box
      sx={{
        pt: { xs: 4, md: 8 },
        pb: { xs: 4, md: 6 },
        position: "relative",
        overflow: "hidden",
        background: theme.palette.background.default,
      }}
    >
      <Box sx={{ position: "relative", zIndex: 2 }}>
        {/* Heading */}
        <Container maxWidth={false}>
          <Box sx={{ mb: { xs: 6, md: 8 } }}>
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: { xs: "1.8rem", md: "2.6rem" },
                color: theme.palette.primary.main,
                lineHeight: 1.3,
                maxWidth: "1100px",
              }}
            >
              Everything we build is grounded in three core principles that
              drive every decision and every line of code.
            </Typography>
          </Box>
        </Container>

        {/* Cards */}
        <Box sx={{ width: "100%" }}>
          <Container maxWidth={false} disableGutters>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: { xs: 3, md: 4 },
              }}
            >
              {cards.map((card, index) => {
                const isRight = index % 2 === 1;

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: isRight ? 80 : -80 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: { xs: 2, md: 3 },
                        py: { xs: 3, md: 3.5 },
                        px: { xs: 3, md: 5 },
                        width: { xs: "100%", md: "75%" },

                        ml: { md: isRight ? "auto" : 0 },
                        mr: { md: isRight ? 0 : "auto" },

                        background: `linear-gradient(
                          135deg,
                          ${theme.palette.primary[700]} 0%,
                          ${theme.palette.primary[800]} 100%
                        )`,

                        border: `1px solid ${theme.palette.primary[600]}`,
                        borderRadius: 2,

                        clipPath: {
                          xs: "none",
                          md: isRight
                            ? "polygon(40px 0,100% 0,100% 100%,40px 100%,0 50%)"
                            : "polygon(0 0,calc(100% - 40px) 0,100% 50%,calc(100% - 40px) 100%,0 100%)",
                        },

                        transition: "all .3s ease",

                        "&:hover": {
                          transform: "translateY(-4px)",
                          boxShadow: theme.shadows[6],
                        },
                      }}
                    >
                      {/* Icon */}
                      <Box
                        sx={{
                          width: { xs: 50, md: 60 },
                          height: { xs: 50, md: 60 },
                          borderRadius: "50%",
                          bgcolor: theme.palette.primary[600],
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: theme.palette.primary.contrastText,
                          flexShrink: 0,
                          boxShadow: theme.shadows[3],
                        }}
                      >
                        {card.icon}
                      </Box>

                      {/* Text */}
                      <Box sx={{ flex: 1 }}>
                        <Typography
                          sx={{
                            fontWeight: 700,
                            color: theme.palette.primary.contrastText,
                            fontSize: { xs: "1rem", md: "1.1rem" },
                            mb: 0.5,
                          }}
                        >
                          {card.title}
                        </Typography>

                        <Typography
                          sx={{
                            color: theme.palette.tertiary[200],
                            fontSize: { xs: "0.85rem", md: "0.9rem" },
                            lineHeight: 1.7,
                          }}
                        >
                          {card.desc}
                        </Typography>
                      </Box>

                      {/* Step Number */}
                      <Box
                        sx={{
                          width: 36,
                          height: 36,
                          borderRadius: "50%",
                          border: `2px solid ${theme.palette.primary[500]}`,
                          display: { xs: "none", md: "flex" },
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <Typography
                          sx={{
                            fontWeight: 700,
                            fontSize: "0.85rem",
                            color: theme.palette.primary[200],
                          }}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </Typography>
                      </Box>
                    </Box>
                  </motion.div>
                );
              })}
            </Box>
          </Container>
        </Box>
      </Box>
    </Box>
  );
};

export default WhyUsSection;