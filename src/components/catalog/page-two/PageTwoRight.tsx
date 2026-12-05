import Image from "next/image";
import type { ReactNode } from "react";

/* =========================
   BRAND COLORS
========================= */

const NAVY = "#002b53";
const DEEP = "#162c40";
const TEAL = "#229fbd";

/* =========================
   BRAND GRAPHIC ARTWORK
========================= */

function BrandArtwork() {
  return (
    <svg
      viewBox="0 0 794 1123"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ati-inner-ribbon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={TEAL} />
          <stop offset="0.45" stopColor={TEAL} />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
      </defs>

      {/* Header Geometry */}
      <path d="M0 0H447L418 35Q403 55 370 55H285L0 320Z" fill="#e6edf2" />

      <path
        d="M0 142Q62 44 131 0H361L216 182Q186 221 135 221Q81 221 44 275L0 337Z"
        fill={TEAL}
      />

      <path
        d="M0 143Q58 48 137 0H301L193 145Q163 185 115 189Q55 193 0 271Z"
        fill={DEEP}
      />

      {/* Header Thin Line */}
      <path
        d="M320 80H532Q545 80 554 70Q562 61 574 62"
        fill="none"
        stroke={TEAL}
        strokeWidth="1.3"
      />

      {/* Main Graphic Ribbon */}
      <path
        d="M-40 524L96 330Q130 286 184 286H740"
        fill="none"
        stroke="url(#ati-inner-ribbon)"
        strokeWidth="17"
      />

      {/* Connecting Ribbon */}
      <path
        d="M47 593Q73 680 145 680H574Q641 680 675 727L725 794"
        fill="none"
        stroke={TEAL}
        strokeWidth="23"
      />

      {/* First Metric Background */}
      <path
        d="
    M19 541
    C19 526 23 515 33 503
    L100 415
    Q118 391 152 391
    H286
    Q314 391 303 420
    L242 598
    Q234 628 204 628
    H45
    Q19 628 19 602
    Z
  "
        fill={DEEP}
      />

      {/* Second Metric Background */}
      <path
        d="M565 775H749Q781 775 781 809V966Q781 1001 746 1001H525Q493 1001 504 970L536 809Q543 775 565 775Z"
        fill="#e6edf2"
      />

      {/* First Section Outline */}
      <path
        d="M133 645H734Q775 645 777 616"
        fill="none"
        stroke="#7795a7"
        strokeWidth="1.1"
        strokeLinecap="round"
      />

      {/* Second Section Outline */}
      <path
        d="M32 1018Q32 1056 74 1056H724Q770 1056 775 1010"
        fill="none"
        stroke="#7795a7"
        strokeWidth="1.1"
        strokeLinecap="round"
      />

      {/* =========================
          FOOTER GEOMETRY
      ========================= */}

      {/* Continuous Navy Base */}
      <path
        d="
          M0 1094
          H480
          C500 1094 512 1094 524 1085
          C540 1073 557 1068 585 1068
          H794
          V1123
          H0
          Z
        "
        fill={DEEP}
      />

      {/* Teal Curved Shape */}
      <path
        d="
          M493 1123
          C504 1110 514 1095 524 1085
          C540 1073 557 1068 585 1068
          H650
          L606 1123
          Z
        "
        fill={TEAL}
      />

      {/* First White Separator */}
      <path
        d="
          M650 1068
          H665
          L621 1123
          H606
          Z
        "
        fill="#ffffff"
      />

      {/* Second White Separator */}
      <path
        d="
          M685 1068
          H700
          L656 1123
          H641
          Z
        "
        fill="#ffffff"
      />
    </svg>
  );
}

/* =========================
   FACTORY ILLUSTRATION
========================= */

function FactoryIcon() {
  return (
    <svg
      viewBox="0 0 180 130"
      className="h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      <g
        stroke="#a4c4d2"
        strokeWidth="2.8"
        strokeLinejoin="round"
        opacity="0.85"
      >
        {/* Factory Building */}
        <path
          d="M8 116H171
             M30 116V81L73 56V76L109 55V116
             M111 116V46H126V116
             M139 116V16H151V116"
        />

        {/* Chimneys */}
        <path
          d="M111 46V32H126V46
             M139 16V9H151V16
             M18 127H89"
        />

        {/* Windows */}
        <path
          d="M49 89H59V98H49Z
             M76 89H86V98H76Z
             M97 89H107V98H97Z"
          fill="#a4c4d2"
          stroke="none"
        />
      </g>
    </svg>
  );
}

/* =========================
   PRODUCTION LINE ILLUSTRATION
========================= */

function ProductionIcon() {
  return (
    <svg
      viewBox="0 0 210 135"
      className="h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      {/* Background Geometry */}
      <path d="M36 135L66 82H206L175 135Z" fill="#edf3f6" />

      <g
        stroke={NAVY}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Conveyor Belt */}
        <rect x="19" y="105" width="176" height="22" rx="11" fill="white" />

        {/* Conveyor Rollers */}
        {[34, 58, 82, 106, 130, 154, 179].map((x) => (
          <circle key={x} cx={x} cy="116" r="3" />
        ))}

        {/* Product Boxes */}
        {[39, 86, 133].map((x) => (
          <g key={x}>
            <path d={`M${x} 105V82H${x + 31}V105`} fill="white" />

            <path d={`M${x + 11} 82V88H${x + 21}V82`} stroke={TEAL} />
          </g>
        ))}

        {/* Robotic Arm */}
        <path
          d="M111 32V15Q111 8 121 8H191L183 19Q178 26 165 26H134"
          fill="white"
        />

        <circle cx="137" cy="24" r="8" fill="white" />

        {/* Gripper */}
        <path d="M119 28V49" />

        <circle cx="119" cy="53" r="5" fill={TEAL} />

        <path
          d="M116 57L104 65V73
             M122 57L133 65V73"
        />
      </g>
    </svg>
  );
}

/* =========================
   CNC MACHINE ILLUSTRATION
========================= */

function CncIcon() {
  return (
    <svg
      viewBox="0 0 210 140"
      className="h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      {/* Background Geometry */}
      <path d="M32 135L65 14H205L178 135Z" fill="#edf3f6" />

      <g
        stroke={NAVY}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Machine Body */}
        <path
          d="M19 133H190
             M28 133V49L51 25H151L180 49V133Z"
          fill="white"
        />

        {/* Machine Window */}
        <path d="M40 118V54L57 38H135V118Z" />

        {/* Control Panel */}
        <path d="M145 118V52H169V118Z" fill="#e6edf2" />

        {/* Display */}
        <path d="M150 59H164V73H150Z" fill={TEAL} />

        {/* Controls */}
        <path
          d="M150 83H164
             M150 91H164
             M150 99H164"
        />

        {/* Spindle */}
        <path
          d="M76 25V9H112V25
             M76 25H112V48H76Z"
          fill={TEAL}
        />

        <path d="M82 48H106V65H82Z" fill="#e6edf2" />

        {/* Cutting Tool */}
        <path d="M88 65H100L97 78H91Z" fill={NAVY} />

        {/* Cutting Details */}
        <path
          d="M94 78V87
             M94 96V105
             M81 91L75 86
             M106 91L112 86
             M85 101L80 108
             M102 101L108 108"
          stroke={TEAL}
        />

        {/* Workpiece */}
        <path d="M69 118V110H120V118" fill="#e6edf2" />
      </g>
    </svg>
  );
}

/* =========================
   BENEFITS COMPONENT
========================= */

function Benefits({ items }: { items: string[] }) {
  return (
    <ul className="m-0 grid list-none gap-[7px] p-0">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-[9px] text-[15.5px] leading-[1.65] font-semibold text-primary"
        >
          <span
            aria-hidden="true"
            className="mt-2 size-2 shrink-0 bg-[#229fbd]"
          />

          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* =========================
   METRIC COMPONENT
========================= */

type MetricProps = {
  value: string;
  children: ReactNode;
  dark?: boolean;
};

function Metric({ value, children, dark = false }: MetricProps) {
  return (
    <div
      className={`flex h-full flex-col items-center justify-center text-center ${
        dark ? "text-white" : "text-primary"
      }`}
    >
      {/* Percentage */}
      <div
        dir="ltr"
        className={`flex items-baseline justify-center gap-[3px] leading-[1.16] font-black whitespace-nowrap tabular-nums ${
          dark
            ? "translate-x-[17px] text-[64px] text-[#42b4cc]"
            : "text-[68px] text-primary"
        }`}
      >
        {value}

        <span className={dark ? "text-[40px]" : "text-[42px]"}>٪</span>
      </div>

      {/* Divider */}
      <div
        className={`mt-3 mb-3 h-[2px] shrink-0 ${
          dark ? "w-[70%] bg-[#a4c4d2]" : "w-[76%] bg-[#229fbd]"
        }`}
      />

      {/* Description */}
      <p
        className={`m-0 leading-[1.5] font-extrabold ${
          dark ? "text-[19px]" : "text-[21px]"
        }`}
      >
        {children}
      </p>
    </div>
  );
}

/* =========================
   PAGE TWO - RIGHT SIDE
========================= */

export default function PageTwoRight() {
  return (
    <section
      dir="rtl"
      className="relative h-full w-full overflow-hidden bg-white font-IRANYekanX text-primary"
    >
      {/* Main Background Artwork */}
      <BrandArtwork />

      {/* =========================
          HEADER
      ========================= */}

      {/* Factory Illustration */}
      <div className="absolute top-[6.055%] left-[2.267%] h-[9.795%] w-[18.262%]">
        <FactoryIcon />
      </div>

      {/* Company Logo */}
      <div className="absolute top-[2.315%] left-[73.426%] h-[5.076%] w-[23.174%]">
        <Image
          src="/inner-brand-logo.webp"
          alt="آتی هوش بنیان"
          width={989}
          height={303}
          className="block h-auto w-full object-contain"
          priority
          unoptimized
        />
      </div>

      {/* Main Heading */}
      <h2 className="absolute top-[11.843%] left-[31.486%] m-0 w-[64.861%] text-right text-[38px] leading-[1.5] font-black tracking-normal">
        نرم‌افزارهای تخصصی صنعتی
      </h2>

      {/* Subtitle */}
      <p className="absolute top-[17.5%] left-[24.433%] m-0 w-[71.788%] text-right text-[16px] leading-[1.7] font-medium text-[#404b54]">
        راهکارهای هوشمند برای پایش، تحلیل و بهینه‌سازی فرایندهای تولید صنعتی
      </p>

      {/* =========================
          FIRST INDUSTRIAL SYSTEM
      ========================= */}

      {/* First System Title */}
      <h3 className="absolute top-[28.673%] left-[32.494%] m-0 w-[63.854%] text-right text-[22px] leading-[1.5] font-extrabold text-primary">
        پایش هوشمند خطوط تولید و محصول
      </h3>

      {/* First System Content */}
      <div className="absolute top-[32.4%] right-[3.779%] w-[53%]">
        {/* First System Description */}
        <p className="m-0 w-full text-justify text-[15.5px] leading-[1.72] font-normal text-[#303942] [text-align-last:right]">
          این سامانه با بهره‌گیری از سنسورهای پیشرفته و تحلیل هوشمند داده‌ها،
          عملکرد دستگاه‌های CNC و خطوط تولید صنعتی را به‌صورت لحظه‌ای پایش
          می‌کند. با شناسایی ناهنجاری‌ها و انحراف از شرایط استاندارد، امکان
          تشخیص زودهنگام خطاها، کاهش ضایعات و افزایش بهره‌وری را فراهم می‌سازد.
        </p>

        {/* Benefits & Production Illustration */}
        <div
          dir="rtl"
          className="mt-[16px] grid grid-cols-[minmax(0,1fr)_180px] items-center gap-2"
        >
          {/* First System Benefits */}
          <div className="min-w-0 [&>ul]:gap-[11px]">
            <Benefits
              items={[
                "تشخیص زودهنگام خطاها",
                "کاهش ضایعات تولید",
                "ارتقای کیفیت و بهره‌وری",
              ]}
            />
          </div>

          {/* Production Line Illustration */}
          <div className="h-[120px] w-full">
            <ProductionIcon />
          </div>
        </div>
      </div>

      {/* First Performance Metric */}
      <div className="absolute top-[38.646%] left-[6.927%] h-[14.604%] w-[25.819%]">
        <Metric value="۲۶٫۳" dark>
          کاهش تولید
          <br />
          محصولات معیوب
        </Metric>
      </div>

      {/* =========================
          SECOND INDUSTRIAL SYSTEM
      ========================= */}

      {/* Second System Title */}
      <h3 className="absolute top-[65.5%] left-[4.786%] m-0 w-[53%] text-right text-[22px] leading-[1.5] font-extrabold text-primary">
        پایش هوشمند سلامت خطوط تولید و <bdi dir="ltr">CNC</bdi>
      </h3>

      {/* Second System Content */}
      <div className="absolute top-[69.5%] left-[4.786%] w-[53%]">
        {/* Second System Description */}
        <p className="m-0 w-full text-justify text-[15.5px] leading-[1.72] font-normal text-[#303942] [text-align-last:right]">
          این سامانه با پایش لحظه‌ای وضعیت تجهیزات، تغییرات غیرعادی در عملکرد
          دستگاه‌ها را شناسایی می‌کند و پیش از وقوع خرابی‌های جدی به تیم نگهداری
          هشدار می‌دهد. مدیران تولید می‌توانند با بررسی روند عملکرد تجهیزات در
          داشبورد، تعمیرات را متناسب با برنامه تولید زمان‌بندی کنند و توقف‌های
          ناخواسته را کاهش دهند.
        </p>

        {/* Benefits & CNC Illustration */}
        <div
          dir="rtl"
          className="mt-[16px] grid grid-cols-[180px_minmax(0,1fr)] items-center gap-2"
        >
          {/* CNC Machine Illustration */}
          <div className="h-[120px] w-full translate-x-[10px]">
            <CncIcon />
          </div>

          {/* Second System Benefits */}
          <div className="min-w-0 [&>ul]:gap-[11px]">
            <Benefits
              items={[
                "پایش مستمر سلامت تجهیزات",
                "زمان‌بندی تعمیرات",
                "کاهش توقف‌های ناخواسته",
              ]}
            />
          </div>
        </div>
      </div>

      {/* Second Performance Metric */}
      <div className="absolute top-[72.573%] left-[68.136%] h-[14.604%] w-[28.212%]">
        <Metric value="۱۷٫۵">
          کاهش هزینه
          <br />
          تعمیر دستگاه
        </Metric>
      </div>
    </section>
  );
}
