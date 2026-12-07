"use client";

import React, { useState } from "react";
import Image, { type ImageProps } from "next/image";

/* If the optimized (Cloudinary-transformed) image fails, fall back to the original URL */
const SafeImage: React.FC<ImageProps> = ({
  alt,
  unoptimized,
  onError,
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <Image
      {...rest}
      alt={alt}
      unoptimized={failed || unoptimized}
      onError={(e) => {
        if (!failed) setFailed(true);
        onError?.(e);
      }}
    />
  );
};

export default SafeImage;