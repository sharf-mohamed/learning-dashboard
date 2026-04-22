type ProgressCardProps = {
  number: string;
  label: string;
  subText: string;
};

export default function ProgressCard({
  number,
  label,
  subText,
}: ProgressCardProps) {
  return (
    <div className="progress-card">
      <div className="progress-number">{number}</div>
      <div className="progress-label">{label}</div>
      <div className="progress-sub">{subText}</div>
    </div>
  );
}