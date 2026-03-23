import React, { useState } from 'react';

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  name: string;
  size?: 'sm' | 'md' | 'lg';
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  name,
  size = 'md',
  className = '',
  ...props
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`uikit-avatar uikit-avatar--${size} ${className}`.trim()}
      title={name}
      {...props}
    >
      {src && !imgError ? (
        <img src={src} alt={name} onError={() => setImgError(true)} />
      ) : (
        getInitials(name)
      )}
    </div>
  );
};
