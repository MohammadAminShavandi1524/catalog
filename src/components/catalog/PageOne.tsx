import {
  Mail,
  MapPin,
  Phone,
  Bot,
  Server,
  Layers,
  PenTool,
} from "lucide-react";

import Image from "next/image";

/* =========================
   COVER BRAND COLORS
========================= */

const COVER_NAVY = "#192e44";
const COVER_TEAL = "#158697";

/* =========================
   SERVICES DATA
========================= */

const services = [
  {
    title: "دستیار هوشمند (BOT)",
    icon: Bot,
    items: [
      "طراحی متناسب با نیاز سازمان",
      "پاسخ‌گویی شبانه‌روزی به کاربران",
      "ارجاع درخواست‌ها به تیم تخصصی",
    ],
  },
  {
    title: "مشاوره و تأمین سخت‌افزار",
    icon: Server,
    items: [
      "سرور و تجهیزات پردازشی",
      "لپ‌تاپ و کامپیوترهای شخصی",
      "ارتقای حافظه، ذخیره‌سازی و کارایی",
    ],
  },
  {
    title: "نرم‌افزارهای سازمانی",
    icon: Layers,
    items: [
      "مدیریت منابع سازمانی (ERP)",
      "مدیریت ارتباط با مشتری (CRM)",
      "مدیریت منابع انسانی (HRM / HCM)",
    ],
  },
  {
    title: "طراحی هویت بصری",
    icon: PenTool,
    items: [
      "طراحی لوگو و لوگوموشن",
      "کارت ویزیت و سربرگ A4 و A5",
      "طراحی پوستر و بنر تبلیغاتی",
    ],
  },
];

/* =========================
   FRONT COVER VECTOR ARTWORK
========================= */

function FrontCoverArtwork() {
  return (
    <svg
      viewBox="0 0 1055 1491"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 block h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Navy Background */}
      <rect
        x="0"
        y="0"
        width="1055"
        height="1491"
        fill={COVER_NAVY}
      />

      {/* Main Teal Brand Shape */}
      <path
        d="
          M0 498.5
          H570.5

          C728.1 493.9
           865.9 597.2
           868.5 760.5

          C869.9 882.1
           776.5 990.6
           655.5 1000.5

          H327.5

          L398.5 904.5

          C426.5 872.3
           457.5 859.4
           497.5 856.5

          H615.5

          C673.8 853
           721.9 811
           723.5 750.5

          C724.1 688.6
           671.4 640.6
           610.5 641.5

          H0

          Z
        "
        fill={COVER_TEAL}
      />

      {/* Secondary Teal Brand Shape */}
      <path
        d="
          M0 880.5

          C23 874.1
           47.2 871.7
           71.5 869.5

          H378.5

          L302.5 972.5

          C278.7 997.3
           251.6 1008.8
           219.5 1013.5

          H106.5

          C63.8 1016.3
           25.8 1032.4
           0 1068.5

          Z
        "
        fill={COVER_TEAL}
      />
    </svg>
  );
}

/* =========================
   PAGE ONE - OUTER COVER
========================= */

export default function PageOne() {
  return (
    <div className="grid h-full w-full grid-cols-2" dir="ltr">
      {/* =========================
          FRONT COVER - LEFT SIDE
      ========================= */}

      <div
        dir="rtl"
        className="relative h-full w-full overflow-hidden"
        style={{
          backgroundColor: COVER_NAVY,
        }}
      >
        {/* Front Cover Vector Background */}
        <FrontCoverArtwork />

        {/* Front Cover Content */}
        <div className="absolute bottom-[5.5%] left-[7.5%] z-10 flex w-[64.5%] flex-col">
          {/* Logo */}
          <div className="mb-4 self-end">
            <Image
              src="/LogoType-Color.png"
              alt="آتی هوش بنیان"
              width={989}
              height={303}
              className="h-auto w-[300px] object-contain"
              priority
              unoptimized
            />
          </div>

          {/* Title */}
          <h2 className="mb-1.5 w-full text-right text-[16px] font-bold text-white">
            آتی هوش بنیان؛ همراه کسب‌وکارها در مسیر تحول دیجیتال و توسعه هوشمند
          </h2>

          {/* Description */}
          <p
            className="w-full text-justify text-[13.5px] leading-[1.9] font-normal text-white"
            style={{
              textAlignLast: "right",
              letterSpacing: "normal",
              wordSpacing: "normal",
              fontKerning: "normal",
            }}
          >
            شرکت فنی و مهندسی آتی هوش بنیان، ارائه‌دهنده راهکارهای تخصصی فناوری
            اطلاعات، زیرساخت‌های سازمانی و نرم‌افزارهای صنعتی است که با هدف
            افزایش بهره‌وری، بهینه‌سازی فرایندها و ایجاد زیرساختی پایدار برای
            آینده فعالیت می‌کند. ما با بهره‌گیری از دانش فنی و فناوری‌های روز،
            فناوری را به ابزاری مؤثر برای رشد، توسعه و پیشرفت کسب‌وکارها تبدیل
            می‌کنیم.
          </p>
        </div>
      </div>

      {/* =========================
          BACK COVER - RIGHT SIDE
      ========================= */}

      <div
        dir="rtl"
        className="relative flex h-full w-full flex-col overflow-hidden bg-white"
      >
        {/* Back Cover Image */}
        <div className="relative h-[78%] w-full shrink-0 overflow-hidden bg-[#30363d]">
          <Image
            src="/mainbg-second.png"
            alt="تصویر پشت جلد آتی هوش بنیان"
            fill
            sizes="794px"
            className="object-cover object-top"
            priority
            unoptimized
          />

          {/* =========================
              SERVICES CONTENT
          ========================= */}

          {/* Background Overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(15,31,48,0.40) 0%, rgba(15,31,48,0.20) 65%, rgba(15,31,48,0.05) 100%)",
            }}
          />

          {/* Services Wrapper */}
          <div className="absolute inset-x-[7%] top-[17%] z-10">
            {/* Section Title */}
            <h3 className="mb-9 text-center text-[32px] leading-[1.6] font-extrabold text-white">
              خدمات تکمیلی آتی هوش بنیان
            </h3>

            {/* Services Grid */}
            <div className="grid auto-rows-fr grid-cols-2 gap-6">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.title}
                    className="flex min-h-[205px] flex-col rounded-[10px] border border-white/20 bg-[#162c40]/95 p-5"
                  >
                    {/* Card Header */}
                    <div className="mb-4 flex min-h-[50px] shrink-0 items-center gap-3 border-b-[1.5px] border-solid border-white/25 pb-3">
                      <Icon
                        size={service.icon === Bot ? 28 : 23}
                        strokeWidth={1.8}
                        className="shrink-0 text-custom-primary"
                      />

                      <h4 className="text-[20px] leading-[1.6] font-bold text-white">
                        {service.title}
                      </h4>
                    </div>

                    {/* Service Items */}
                    <ul className="flex flex-col gap-2.5">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5"
                        >
                          <span className="mt-[11px] h-[5px] w-[5px] shrink-0 rounded-full bg-custom-primary" />

                          <span className="text-[15px] leading-[1.8] font-normal text-white">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* =========================
            CONTACT INFORMATION
        ========================= */}

        <div className="relative flex h-[22%] w-full shrink-0 items-center justify-center bg-white">
          {/* Brand Accent Line */}
          <div className="absolute inset-x-0 top-0 h-[4px] bg-custom-primary" />

          {/* Contact Container */}
          <div className="flex w-fit max-w-[88%] items-center justify-center gap-7">
            {/* QR Code Section */}
            <div className="flex w-[150px] shrink-0 flex-col items-center justify-center">
              <Image
                src="/qr-code.png"
                alt="QR Code آتی هوش بنیان"
                width={1160}
                height={1160}
                className="h-[140px] w-[140px] object-contain"
                priority
                unoptimized
              />

              <span className="mt-1.5 text-center text-[13px] font-semibold text-primary">
                مشاهده وب‌سایت
              </span>
            </div>

            {/* Vertical Divider */}
            <div className="h-[180px] w-[1.5px] shrink-0 bg-border" />

            {/* Contact Information */}
            <div className="w-max min-w-0 max-w-[420px]">
              {/* Section Title */}
              <h3 className="mb-3 text-[24px] leading-[1.5] font-extrabold text-primary">
                ارتباط با ما
              </h3>

              {/* Contact Details */}
              <div className="flex flex-col gap-2 text-primary">
                {/* Email */}
                <div className="flex items-center gap-2.5">
                  <Mail
                    size={18}
                    strokeWidth={2}
                    className="shrink-0 text-custom-primary"
                  />

                  <span
                    dir="ltr"
                    lang="en"
                    className="font-Montserrat text-[15px] font-medium"
                  >
                    info@atihooshbonyan.com
                  </span>
                </div>

                {/* Phone Numbers */}
                <div className="flex items-center gap-2.5">
                  <Phone
                    size={18}
                    strokeWidth={2}
                    className="shrink-0 text-custom-primary"
                  />

                  <div
                    dir="ltr"
                    lang="en"
                    className="flex items-center gap-4 font-Montserrat text-[15px] font-medium tabular-nums"
                  >
                    <span>09006079834</span>

                    <span className="h-3.5 w-px bg-border-secondary" />

                    <span>09126956223</span>
                  </div>
                </div>

                <div className="gap-y-2">
                  {/* Central Office Address */}
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      size={18}
                      strokeWidth={2}
                      className="mt-[3px] shrink-0 text-custom-primary"
                    />

                    <div className="text-[14px] leading-[1.85] text-foreground">
                      <p>
                        <span className="font-bold text-primary">
                          دفتر مرکزی:{" "}
                        </span>
                        چیتگر، برج آرتمیس، بلوک <bdi dir="ltr">T2</bdi> غربی،
                        طبقه ۱۸،
                      </p>

                      <p>واحدهای ۱ و ۲، شرکت آتی هوش بنیان</p>
                    </div>
                  </div>

                  {/* Second Address */}
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      size={18}
                      strokeWidth={2}
                      className="mt-[3px] shrink-0 text-custom-primary"
                    />

                    <p className="text-[14px] leading-[1.85] text-foreground">
                      تهران، بزرگراه اشرفی اصفهانی، بلوار مخبری، پلاک ۱۰، واحد ۱۰
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}