export default function PageTwo() {
  return (
    <div className="grid h-full w-full grid-cols-2">
      {/* Right Side */}
      <div className="relative flex items-center justify-center">
        <span className="text-3xl font-bold text-primary">بخش داخلی راست</span>
      </div>

      {/* Left Side */}
      <div className="relative flex items-center justify-center">
        <span className="text-3xl font-bold text-primary">بخش داخلی چپ</span>
      </div>
    </div>
  );
}
