import type { ReactNode } from "react";

type ContentCardProps = {
  title: string;
  content: string;
  children?: ReactNode;
};

export default function ContentCard({
  title,
  content,
  children,
}: ContentCardProps) {
  return (
    <div className="rounded-2xl border border-border bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.05)]">
      <h3 className="text-[22px] leading-[1.8] font-bold text-primary">
        {title}
      </h3>

      <p className="mt-3 text-[15px] leading-[2.1] text-foreground text-justify">
        {content}
      </p>

      {children ? <div className="mt-5">{children}</div> : null}
    </div>
  );
}
