import Image from "next/image";

export default function PageOne() {
  return (
    <div className="grid h-full w-full grid-cols-2" dir="ltr">
      {/* Front Cover - Left Side */}
      <div
        dir="rtl"
        className="relative h-full w-full overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/first-bg.webp')",
        }}
      >
        {/* Content */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-10">
          <div className="max-w-[78%]">
            <div className="mb-5">
              <Image
                src="/logo-2.png"
                alt="آتی هوش بنیان"
                width={260}
                height={90}
                className="h-auto w-[220px] object-contain"
                priority
              />
            </div>

            <h2 className="mb-4 text-[26px] leading-[1.8] font-bold text-white">
              آتی هوش بنیان؛ همراه کسب‌وکارها در مسیر تحول دیجیتال و توسعه
              هوشمند
            </h2>

            <p className="text-[16px] leading-[2.1] text-white/90">
              شرکت فنی و مهندسی آتی هوش بنیان، ارائه‌دهنده راهکارهای تخصصی
              فناوری اطلاعات، زیرساخت‌های سازمانی و نرم‌افزارهای صنعتی است که با
              هدف افزایش بهره‌وری، بهینه‌سازی فرایندها و ایجاد زیرساختی پایدار
              برای آینده فعالیت می‌کند. ما با بهره‌گیری از دانش فنی و فناوری‌های
              روز، فناوری را به ابزاری مؤثر برای رشد، توسعه و پیشرفت کسب‌وکارها
              تبدیل می‌کنیم.
            </p>
          </div>
        </div>
      </div>

      {/* Back Cover - Right Side */}
      <div
        dir="rtl"
        className="relative h-full w-full overflow-hidden bg-background"
      >
        {/* Back Cover Content */}
      </div>
    </div>
  );
}
