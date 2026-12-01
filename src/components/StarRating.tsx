"use client";

import { useState } from "react";
import Star from "./Star";

interface StarRatingProps {
  maxRating?: number;
  color?: string;
  size?: number;
  message?: string[];
  onRate?: number;
}

const StarRating = ({
  maxRating = 5,
  color = "#fcc419",
  size = 48,
  message = [],
  onRate = 0,
}: StarRatingProps) => {
  const [rating, setRating] = useState<number>(onRate || 0);
  const [tempRating, setTempRating] = useState<number>(0);

  const handleClick = (rating: number): void => {
    setRating(rating);
  };

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <div
        className="flex items-center -space-x-1.5"
        role="group"
        aria-label="Product rating"
      >
        {Array.from({ length: maxRating }).map((_, i) => {
          const starValue = i + 1;
          return (
            <Star
              key={i}
              onRating={() => handleClick(starValue)}
              haverIn={() => setTempRating(starValue)}
              haverOut={() => setTempRating(0)}
              fill={tempRating ? tempRating >= starValue : rating >= starValue}
              color={color}
              size={size}
              label={`Rate ${starValue} out of ${maxRating} stars`}
            />
          );
        })}
      </div>
      <p
        className="m-0 leading-none"
        style={{ color, fontSize: `${size / 1.2}px` }}
      >
        {message.length === maxRating
          ? message[tempRating ? tempRating - 1 : rating - 1]
          : tempRating || rating || ""}
      </p>
    </div>
  );
};

export default StarRating;
