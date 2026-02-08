// UI Components - Reusable components for Admin Dashboard
export { default as StatsCard } from './StatsCard';
export type { StatsCardProps } from './StatsCard';

export { default as DashboardCard } from './DashboardCard';
export type { DashboardCardProps, DashboardCardAction } from './DashboardCard';

export { default as CustomDataTable } from './CustomDataTable';
export type { CustomDataTableProps, Column, RowAction } from './CustomDataTable';

export { default as CustomChip } from './CustomChip';
export type { CustomChipProps, StatusType, ChipSize } from './CustomChip';

export { default as LoadingSpinner } from './LoadingSpinner';
export type { LoadingSpinnerProps, LoadingSize, LoadingVariant } from './LoadingSpinner';

export { default as ConfirmDialog } from './ConfirmDialog';
export type { ConfirmDialogProps, DialogType } from './ConfirmDialog';

export { default as EmptyState } from './EmptyState';
export type { EmptyStateProps, EmptyStateType } from './EmptyState';

// Animation Components
export { default as AnimatedCard } from './AnimatedCard';
export type { AnimatedCardProps } from './AnimatedCard';

export { default as FadeIn } from './FadeIn';
export type { FadeInProps } from './FadeIn';

// Loading & Error Components
export { default as LoadingSkeleton } from './LoadingSkeleton';
export type { LoadingSkeletonProps, SkeletonVariant } from './LoadingSkeleton';

export { default as ErrorBoundary } from './ErrorBoundary';
export type { ErrorBoundaryProps } from './ErrorBoundary';
