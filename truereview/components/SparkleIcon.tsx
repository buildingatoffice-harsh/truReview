interface SparkleIconProps {
  size?: number;
  color?: string;
  opacity?: number;
}

export default function SparkleIcon({ size = 24, color = '#F5A623', opacity = 1 }: SparkleIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ opacity }} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z" />
    </svg>
  );
}
