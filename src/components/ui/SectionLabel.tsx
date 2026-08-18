import React from 'react';
import { cn } from '../../utils/cn';

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export const SectionLabel: React.FC<SectionLabelProps> = ({ children, className }) => (
  <span className={cn('text-eyebrow', className)}>{children}</span>
);
