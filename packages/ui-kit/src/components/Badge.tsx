import React from 'react';

export type BadgeTrack = 'react' | 'architecture' | 'devops' | 'default';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  track?: BadgeTrack;
}

export const Badge: React.FC<BadgeProps> = ({
  track = 'default',
  className = '',
  children,
  ...props
}) => (
  <span
    className={`uikit-badge uikit-badge--${track} ${className}`.trim()}
    {...props}
  >
    {children}
  </span>
);
