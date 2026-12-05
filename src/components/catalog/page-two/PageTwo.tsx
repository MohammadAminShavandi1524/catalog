import PageTwoLeft from "./PageTwoLeft";
import PageTwoRight from "./PageTwoRight";

export default function PageTwo() {
  return (
    <div
      dir="ltr"
      className="relative grid h-full w-full grid-cols-2 overflow-hidden bg-white"
    >
      {/* Left Side */}
      <div dir="rtl" className="relative h-full w-full overflow-hidden">
        <PageTwoLeft />
      </div>

      {/* Right Side */}
      <div dir="rtl" className="relative h-full w-full overflow-hidden">
        <PageTwoRight />
      </div>

      {/* Footer Seam Correction */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 z-10 h-[2.5824%] w-[6px] -translate-x-1/2 bg-[#162c40]"
      />
    </div>
  );
}
