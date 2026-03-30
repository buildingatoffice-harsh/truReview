interface AnalysisChipProps {
  label: string;
  type: 'fake' | 'real' | 'warning';
}

export default function AnalysisChip({ label, type }: AnalysisChipProps) {
  const styles = {
    fake: 'bg-[#F5A623] text-[#1A1A1A]',
    real: 'bg-[#caffea] text-[#1B4D3E]',
    warning: 'bg-[#FFF3CD] text-[#1A1A1A]',
  };
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold font-inter ${styles[type]}`}>
      {label}
    </span>
  );
}
