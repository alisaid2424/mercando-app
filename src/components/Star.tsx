interface StarProps {
  onRating: () => void;
  fill: boolean;
  haverIn: () => void;
  haverOut: () => void;
  color: string;
  size: number;
  label: string;
}

const Star = ({
  onRating,
  fill,
  haverIn,
  haverOut,
  color,
  size,
  label,
}: StarProps) => {
  const touchSize = Math.max(size, 24);
  return (
    <button
      type="button"
      onClick={onRating}
      onMouseEnter={haverIn}
      onMouseLeave={haverOut}
      aria-pressed={fill}
      aria-label={label}
      className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      style={{ width: `${touchSize}px`, height: `${touchSize}px` }}
    >
      {fill ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill={color}
          stroke={color}
          aria-hidden="true"
          focusable="false"
          style={{ width: `${size}px`, height: `${size}px` }}
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke={color}
          aria-hidden="true"
          focusable="false"
          style={{ width: `${size}px`, height: `${size}px` }}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
          />
        </svg>
      )}
    </button>
  );
};

export default Star;
