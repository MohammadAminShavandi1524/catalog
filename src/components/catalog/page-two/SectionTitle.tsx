type SectionTitleProps = {
  title: string;
  subtitle?: string;
};

export default function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <div>
      <div className="mb-3 h-[4px] w-16 rounded-full bg-custom-primary" />

      <h2 className="text-[30px] font-extrabold text-primary">{title}</h2>

      {subtitle ? (
        <p className="mt-3 max-w-[90%] text-[15px] leading-[1.9] text-muted-foreground">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
