type MetricBadgeProps = {
  text: string;
};

export default function MetricBadge({ text }: MetricBadgeProps) {
  return (
    <div className="inline-flex rounded-full border border-custom-primary/30 bg-secondary px-5 py-2.5 text-[16px] font-bold text-custom-primary">
      {text}
    </div>
  );
}
