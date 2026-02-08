'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Box, Typography, Button, IconButton, useTheme, alpha } from '@mui/material';
import {
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  OpenInNew as OpenInNewIcon,
} from '@mui/icons-material';
import { DashboardCard } from '@/app/components/UI';
import type { Banner } from '@/app/types';

interface BannerCarouselProps {
  banners: Banner[];
}

export default function BannerCarousel({ banners: propBanners }: BannerCarouselProps) {
  const theme = useTheme();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const banners = propBanners.filter((b) => b.status === 'active');

  const goToSlide = useCallback(
    (index: number) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setCurrentSlide(index);
      setTimeout(() => setIsTransitioning(false), 500);
    },
    [isTransitioning]
  );

  const goToNext = useCallback(() => {
    goToSlide((currentSlide + 1) % banners.length);
  }, [currentSlide, banners.length, goToSlide]);

  const goToPrevious = useCallback(() => {
    goToSlide((currentSlide - 1 + banners.length) % banners.length);
  }, [currentSlide, banners.length, goToSlide]);

  // Auto-play functionality
  useEffect(() => {
    if (isPaused || banners.length <= 1) return;

    const interval = setInterval(() => {
      goToNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, goToNext, banners.length]);

  const handleBannerClick = (banner: Banner) => {
    if (banner.targetUrl) {
      window.open(banner.targetUrl, banner.targetUrlNewTab ? '_blank' : '_self');
    }
  };

  if (banners.length === 0) {
    return null;
  }

  return (
    <DashboardCard
      title="Marketing Campaigns"
      subtitle="Active promotional banners"
    >
      <Box
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        sx={{
          position: 'relative',
          width: '100%',
          height: { xs: 200, sm: 250, md: 300 },
          borderRadius: 2,
          overflow: 'hidden',
          bgcolor: 'background.default',
        }}
      >
        {/* Banner Slides */}
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            height: '100%',
          }}
        >
          {banners.map((banner, index) => (
            <Box
              key={banner.id}
              onClick={() => handleBannerClick(banner)}
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                opacity: currentSlide === index ? 1 : 0,
                transform:
                  currentSlide === index
                    ? 'scale(1) translateX(0)'
                    : currentSlide > index
                    ? 'scale(0.95) translateX(-50px)'
                    : 'scale(0.95) translateX(50px)',
                transition: 'all 0.5s ease-in-out',
                cursor: banner.targetUrl ? 'pointer' : 'default',
                pointerEvents: currentSlide === index ? 'auto' : 'none',
              }}
            >
              {/* Background Image */}
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  backgroundImage: `url(${banner.imageUrl || banner.mobileImageUrl || ''})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: `linear-gradient(to top, ${alpha(
                      theme.palette.common.black,
                      0.7
                    )}, ${alpha(theme.palette.common.black, 0.2)})`,
                  },
                }}
              />

              {/* Content Overlay */}
              <Box
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  p: { xs: 2, sm: 3 },
                  zIndex: 1,
                  color: 'white',
                }}
              >
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 700,
                    mb: 1,
                    fontSize: { xs: '1.25rem', sm: '1.5rem' },
                    textShadow: '0 2px 4px rgba(0,0,0,0.5)',
                  }}
                >
                  {banner.title}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    mb: 2,
                    opacity: 0.9,
                    fontSize: { xs: '0.875rem', sm: '1rem' },
                    textShadow: '0 1px 2px rgba(0,0,0,0.5)',
                  }}
                >
                  {banner.description}
                </Typography>
                {banner.targetUrl && (
                  <Button
                    variant="contained"
                    size="small"
                    endIcon={<OpenInNewIcon />}
                    sx={{
                      bgcolor: 'white',
                      color: theme.palette.primary.main,
                      fontWeight: 600,
                      textTransform: 'none',
                      '&:hover': {
                        bgcolor: alpha(theme.palette.common.white, 0.9),
                      },
                    }}
                  >
                    View Campaign
                  </Button>
                )}
              </Box>
            </Box>
          ))}
        </Box>

        {/* Navigation Arrows */}
        {banners.length > 1 && (
          <>
            <IconButton
              onClick={goToPrevious}
              disabled={isTransitioning}
              sx={{
                position: 'absolute',
                left: 8,
                top: '50%',
                transform: 'translateY(-50%)',
                bgcolor: alpha(theme.palette.common.white, 0.9),
                zIndex: 2,
                '&:hover': {
                  bgcolor: theme.palette.common.white,
                },
                '&.Mui-disabled': {
                  bgcolor: alpha(theme.palette.common.white, 0.5),
                },
              }}
            >
              <ChevronLeftIcon />
            </IconButton>
            <IconButton
              onClick={goToNext}
              disabled={isTransitioning}
              sx={{
                position: 'absolute',
                right: 8,
                top: '50%',
                transform: 'translateY(-50%)',
                bgcolor: alpha(theme.palette.common.white, 0.9),
                zIndex: 2,
                '&:hover': {
                  bgcolor: theme.palette.common.white,
                },
                '&.Mui-disabled': {
                  bgcolor: alpha(theme.palette.common.white, 0.5),
                },
              }}
            >
              <ChevronRightIcon />
            </IconButton>
          </>
        )}

        {/* Navigation Dots */}
        {banners.length > 1 && (
          <Box
            sx={{
              position: 'absolute',
              bottom: 16,
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              gap: 1,
              zIndex: 2,
            }}
          >
            {banners.map((_, index) => (
              <Box
                key={index}
                onClick={() => goToSlide(index)}
                sx={{
                  width: currentSlide === index ? 24 : 8,
                  height: 8,
                  borderRadius: 4,
                  bgcolor:
                    currentSlide === index
                      ? theme.palette.common.white
                      : alpha(theme.palette.common.white, 0.5),
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    bgcolor: alpha(theme.palette.common.white, 0.8),
                  },
                }}
              />
            ))}
          </Box>
        )}

        {/* Pause Indicator */}
        {isPaused && banners.length > 1 && (
          <Box
            sx={{
              position: 'absolute',
              top: 16,
              right: 16,
              px: 2,
              py: 0.5,
              borderRadius: 1,
              bgcolor: alpha(theme.palette.common.white, 0.9),
              color: theme.palette.text.primary,
              fontSize: '0.75rem',
              fontWeight: 600,
              zIndex: 2,
            }}
          >
            Paused
          </Box>
        )}
      </Box>

      {/* Manage Button */}
      <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
        <Button
          variant="outlined"
          size="small"
          startIcon={<OpenInNewIcon />}
          onClick={() => window.open('/banners', '_self')}
          sx={{
            textTransform: 'none',
            borderRadius: 2,
          }}
        >
          Manage Banners
        </Button>
      </Box>
    </DashboardCard>
  );
}
