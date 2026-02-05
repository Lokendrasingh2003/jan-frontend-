'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Box,
  Card,
  Typography,
  Button,
  IconButton,
  Chip,
  Stack,
  Switch,
} from '@mui/material';
import {
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  Edit as EditIcon,
  Add as AddIcon,
  Delete as DeleteIcon,
  Campaign as MarketingIcon,
  Shield as InsuranceIcon,
  LocalHospital as BloodIcon,
  WarningAmber as EmergencyIcon,
} from '@mui/icons-material';
import { AdminDashboardSlide, CarouselProps, SlideTypeConfig } from '../types/dashboard';

const getSlideTypeInfo = (type: string) => {
  switch (type) {
    case 'marketing':
      return {
        label: 'Marketing',
        icon: MarketingIcon,
        bgColor: '#F3F4F6',
        badgeBg: '#E5E7EB',
        textColor: '#374151',
      };
    case 'insurance':
      return {
        label: 'Insurance',
        icon: InsuranceIcon,
        bgColor: '#EEE7FF',
        badgeBg: '#DDD6FE',
        textColor: '#4C1D95',
      };
    case 'blood':
      return {
        label: 'Blood Bank',
        icon: BloodIcon,
        bgColor: '#FEE2E2',
        badgeBg: '#FECACA',
        textColor: '#7F1D1D',
      };
    case 'emergency':
      return {
        label: 'Emergency Alert',
        icon: EmergencyIcon,
        bgColor: '#FEF3C7',
        badgeBg: '#FDE68A',
        textColor: '#78350F',
      };
    default:
      return {
        label: 'Info',
        icon: MarketingIcon,
        bgColor: '#F3F4F6',
        badgeBg: '#E5E7EB',
        textColor: '#374151',
      };
  }
};

export default function Carousel({ slides, onEdit, onToggle }: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);

  // Auto-slide functionality
  useEffect(() => {
    if (!autoPlay || isHovered || slides.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [autoPlay, isHovered, slides.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  if (slides.length === 0) {
    return null;
  }

  const currentSlide = slides[currentIndex];
  const typeInfo = getSlideTypeInfo(currentSlide.type);
  const TypeIcon = typeInfo.icon;

  return (
    <Box
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* CAROUSEL CARD */}
      <Card
        sx={{
          backgroundColor: typeInfo.bgColor,
          borderRadius: '16px',
          border: '1px solid #E5E7EB',
          overflow: 'hidden',
          position: 'relative',
          marginBottom: 3,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'stretch',
            minHeight: '300px',
            position: 'relative',
          }}
        >
          {/* BACKGROUND IMAGE */}
          {currentSlide.image && (
            <Box
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                overflow: 'hidden',
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: 'rgba(0, 0, 0, 0.5)',
                },
              }}
            >
              <Image
                src={currentSlide.image}
                alt={currentSlide.title}
                fill
                style={{ objectFit: 'cover' }}
                priority
              />
            </Box>
          )}
          {/* LEFT ARROW */}
          <IconButton
            onClick={handlePrev}
            sx={{
              position: 'absolute',
              left: 16,
              top: '50%',
              transform: 'translateY(-50%)',
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              color: '#FFFFFF',
              zIndex: 10,
              '&:hover': {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
              },
            }}
          >
            <ChevronLeftIcon />
          </IconButton>

          {/* SLIDE CONTENT */}
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              padding: '40px',
              paddingLeft: '80px',
              paddingRight: '80px',
              position: 'relative',
              zIndex: 2,
              backgroundColor: currentSlide.image ? 'transparent' : typeInfo.bgColor,
            }}
          >
            <Box sx={{ maxWidth: '800px' }}>
              {/* BADGE */}
              <Chip
                icon={<TypeIcon sx={{ fontSize: 16 }} />}
                label={typeInfo.label}
                sx={{
                  backgroundColor: currentSlide.image ? 'rgba(255, 255, 255, 0.9)' : typeInfo.badgeBg,
                  color: currentSlide.image ? typeInfo.textColor : typeInfo.textColor,
                  fontWeight: 600,
                  fontSize: '12px',
                  marginBottom: 2,
                }}
              />

              {/* TITLE */}
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  color: currentSlide.image ? '#FFFFFF' : '#001F5C',
                  marginBottom: 1,
                  fontSize: '32px',
                  textShadow: currentSlide.image ? '0 2px 8px rgba(0, 0, 0, 0.3)' : 'none',
                }}
              >
                {currentSlide.title}
              </Typography>

              {/* DESCRIPTION */}
              <Typography
                variant="body1"
                sx={{
                  color: currentSlide.image ? '#F3F4F6' : '#4B5563',
                  fontSize: '16px',
                  marginBottom: 2,
                  lineHeight: 1.6,
                  textShadow: currentSlide.image ? '0 1px 4px rgba(0, 0, 0, 0.3)' : 'none',
                }}
              >
                {currentSlide.description}
              </Typography>

              {/* CTA BUTTON */}
              {currentSlide.ctaText && (
                <Button
                  variant="contained"
                  href={currentSlide.ctaLink}
                  sx={{
                    backgroundColor: '#E67E22',
                    color: '#FFFFFF',
                    fontWeight: 600,
                    textTransform: 'none',
                    borderRadius: '8px',
                    paddingX: 3,
                    paddingY: 1.5,
                    '&:hover': {
                      backgroundColor: '#D46D11',
                    },
                  }}
                >
                  {currentSlide.ctaText}
                </Button>
              )}

              {/* SCHEDULE INFO */}
              <Typography
                variant="caption"
                sx={{
                  display: 'block',
                  color: currentSlide.image ? '#E5E7EB' : '#6B7280',
                  marginTop: 2,
                  fontSize: '12px',
                }}
              >
                📅 {currentSlide.startDate} to {currentSlide.endDate}
              </Typography>
            </Box>
          </Box>

          {/* RIGHT ARROW */}
          <IconButton
            onClick={handleNext}
            sx={{
              position: 'absolute',
              right: 16,
              top: '50%',
              transform: 'translateY(-50%)',
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              color: '#FFFFFF',
              zIndex: 10,
              '&:hover': {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
              },
            }}
          >
            <ChevronRightIcon />
          </IconButton>

          {/* SLIDE COUNTER */}
          <Box
            sx={{
              position: 'absolute',
              bottom: 16,
              right: 16,
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              color: '#FFFFFF',
              padding: '6px 12px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: 600,
            }}
          >
            {currentIndex + 1} / {slides.length}
          </Box>
        </Box>
      </Card>

      {/* ADMIN CONTROLS */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingX: 1,
          paddingY: 2,
          backgroundColor: '#F9FAFB',
          borderRadius: '12px',
          border: '1px solid #E5E7EB',
        }}
      >
        {/* LEFT: SLIDE INDICATORS */}
        <Stack direction="row" spacing={1}>
          {slides.map((slide, index) => (
            <Box
              key={slide.id}
              onClick={() => setCurrentIndex(index)}
              sx={{
                width: index === currentIndex ? 32 : 8,
                height: 8,
                backgroundColor:
                  index === currentIndex ? '#E67E22' : '#D1D5DB',
                borderRadius: '4px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                  backgroundColor: index === currentIndex ? '#E67E22' : '#9CA3AF',
                },
              }}
            />
          ))}
        </Stack>

        {/* RIGHT: ACTION BUTTONS & TOGGLE */}
        <Stack direction="row" spacing={2} alignItems="center">
          {/* ADD BUTTON */}
          <Button
            variant="outlined"
            size="small"
            startIcon={<AddIcon />}
            onClick={() => onAdd?.()}
            sx={{
              color: '#10B981',
              borderColor: '#10B981',
              fontWeight: 600,
              textTransform: 'none',
              fontSize: '12px',
              '&:hover': {
                backgroundColor: '#ECFDF5',
                borderColor: '#10B981',
              },
            }}
          >
            Add
          </Button>

          {/* EDIT BUTTON */}
          <Button
            variant="outlined"
            size="small"
            startIcon={<EditIcon />}
            onClick={() => onEdit?.(currentSlide.id)}
            sx={{
              color: '#3B82F6',
              borderColor: '#3B82F6',
              fontWeight: 600,
              textTransform: 'none',
              fontSize: '12px',
              '&:hover': {
                backgroundColor: '#EFF6FF',
                borderColor: '#3B82F6',
              },
            }}
          >
            Edit
          </Button>

          {/* DELETE BUTTON */}
          <Button
            variant="outlined"
            size="small"
            startIcon={<DeleteIcon />}
            onClick={() => onDelete?.(currentSlide.id)}
            sx={{
              color: '#DC2626',
              borderColor: '#DC2626',
              fontWeight: 600,
              textTransform: 'none',
              fontSize: '12px',
              '&:hover': {
                backgroundColor: '#FEE2E2',
                borderColor: '#DC2626',
              },
            }}
          >
            Delete
          </Button>

          {/* DIVIDER */}
          <Box sx={{ width: '1px', height: '24px', backgroundColor: '#E5E7EB' }} />

          {/* STATUS TEXT & TOGGLE */}
          <Typography variant="caption" sx={{ color: '#6B7280', fontSize: '12px' }}>
            {currentSlide.isActive ? 'Active' : 'Inactive'}
          </Typography>

          <Switch
            checked={currentSlide.isActive}
            onChange={(e) => onToggle?.(currentSlide.id, e.target.checked)}
            size="small"
            sx={{
              '& .MuiSwitch-switchBase.Mui-checked': {
                color: '#E67E22',
              },
              '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                backgroundColor: '#E67E22',
              },
            }}
          />
        </Stack>
      </Box>
    </Box>
  );
}
