import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
}

export const Card: React.FC<CardProps> = ({
  interactive = false,
  className = '',
  children,
  ...props
}) => (
  <div
    className={`uikit-card ${interactive ? 'uikit-card--interactive' : ''} ${className}`.trim()}
    {...props}
  >
    {children}
  </div>
);
