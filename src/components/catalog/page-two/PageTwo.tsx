import PageTwoLeft from "./PageTwoLeft";
import PageTwoRight from "./PageTwoRight";


export default function PageTwo() {
  return (
    <div
      dir="ltr"
      className="grid h-full w-full grid-cols-2 overflow-hidden bg-white"
    >
      {/* Left Side */}
      <div dir="rtl" className="relative h-full w-full overflow-hidden">
        <PageTwoLeft />
      </div>

      {/* Right Side */}
      <div dir="rtl" className="relative h-full w-full overflow-hidden">
        <PageTwoRight />
      </div>
    </div>
  );
}
