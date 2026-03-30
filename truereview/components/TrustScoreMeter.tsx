'use client';
import { useEffect, useState } from 'react';
import { getTrustScoreColor } from '@/lib/utils';

interface TrustScoreMeterProps {
  score: number;
}

export default function TrustScoreMeter({ score }: TrustScoreMeterProps) {
  const [animated, setAnimated] = useState(false);
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = getTrustScoreColor(score);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col items-center gap-3">
      <svg width="200" height="200" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r={radius} fill="none" stroke="#caffea" strokeWidth="12" />
        <circle
          cx="100" cy="100" r={radius} fill="none"
          stroke={color} strokeWidth="12"
          strokeDasharray={circumference}
          strokeDashoffset={animated ? offset : circumference}
          strokeLinecap="round"
          transform="rotate(-90 100 100)"
          style={{ transition: 'stroke-dashoffset 1.5s ease-out' }}
        />
        <text x="100" y="100" textAnchor="middle" dominantBaseline="central"
          fontSize="36" fontWeight="900" fontFamily="var(--font-epilogue)" fill={color}>
          {score}
        </text>
        <text x="100" y="128" textAnchor="middle"
          fontSize="11" fontFamily="var(--font-inter)" fill="#1A1A1A" opacity="0.6">
          TRUST SCORE
        </text>
      </svg>
    </div>
  );
}
