interface OrganicDividerProps {
  direction: 'dark-to-light' | 'light-to-dark';
}

export default function OrganicDivider({ direction }: OrganicDividerProps) {
  const topColor = direction === 'dark-to-light' ? '#1B4D3E' : '#FFFFFF';
  const bottomColor = direction === 'dark-to-light' ? '#FFFFFF' : '#1B4D3E';
  return (
    <div style={{ backgroundColor: bottomColor, marginTop: '-2px', lineHeight: 0 }}>
      <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', width: '100%' }}>
        <path
          d="M0,0 C240,80 480,0 720,40 C960,80 1200,20 1440,50 L1440,0 L0,0 Z"
          fill={topColor}
        />
      </svg>
    </div>
  );
}
