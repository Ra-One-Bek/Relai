import React, { useRef } from 'react';

const TrailEffect = React.forwardRef<HTMLDivElement, { color: string }>(
  ({ color }, ref) => {
    return (
      <div
        ref={ref}
        className="absolute inset-0 overflow-hidden rounded-xl z-0 pointer-events-none"
      />
    );
  }
);

export default TrailEffect;
