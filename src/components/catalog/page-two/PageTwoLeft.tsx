import {
  Activity,
  Building2,
  Cctv,
  LayoutDashboard,
  Network,
  PhoneCall,
  Server,
  ShieldCheck,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";

/* =========================
   BRAND COLORS
========================= */

const DEEP = "#162c40";
const TEAL = "#229fbd";

/* =========================
   IT SERVICES DATA
========================= */

type ITService = {
  title: string;
  icon: LucideIcon;
};

const rightServices: ITService[] = [
  {
    title: "طراحی و اجرای شبکه",
    icon: Network,
  },
  {
    title: "پایش و پشتیبانی شبکه",
    icon: Activity,
  },
  {
    title: "مجازی‌سازی شبکه و سرور",
    icon: Server,
  },
];

const leftServices: ITService[] = [
  {
    title: "امنیت و پشتیبان‌گیری",
    icon: ShieldCheck,
  },
  {
    title: "سامانه‌های حفاظتی",
    icon: Cctv,
  },
  {
    title: "تلفن VoIP و ایمیل",
    icon: PhoneCall,
  },
];

/* =========================
   WEBSITE SERVICES DATA
========================= */

const websiteServices = [
  {
    title: "وب‌سایت‌های سازمانی",
    description: [
      "معرفی برند، خدمات و",
      "توانمندی‌های مجموعه‌های",
      "شرکتی، صنعتی و سازمانی",
    ],
    icon: Building2,
  },
  {
    title: "سامانه‌های تحت وب",
    description: [
      "آموزش و ارائه خدمات،",
      "رزرو نوبت و مدیریت",
      "درخواست‌های کاربران",
    ],
    icon: LayoutDashboard,
  },
  {
    title: "فروشگاه‌های آنلاین",
    description: [
      "عرضه و فروش محصولات،",
      "مدیریت سفارش‌ها و حضور",
      "در بازارهای آنلاین",
    ],
    icon: ShoppingCart,
  },
];

/* =========================
   BRAND GRAPHIC ARTWORK
========================= */

function LeftBrandArtwork() {
  return (
    <svg
      viewBox="0 0 794 1123"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        {/* Left Ribbon Gradient */}
        <linearGradient
          id="ati-left-ribbon"
          gradientUnits="userSpaceOnUse"
          x1="48"
          y1="565"
          x2="355"
          y2="565"
        >
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.85" stopColor={TEAL} />
          <stop offset="1" stopColor={TEAL} />
        </linearGradient>
      </defs>

      {/* Header Light Geometry */}
      <path
        d="
          M0 0
          H252
          L207 55
          Q190 78 155 78
          H0
          Z
        "
        fill="#e6edf2"
      />

      {/* Header Teal Geometry */}
      <path
        d="
          M0 0
          H190
          L147 55
          Q130 75 94 75
          H0
          Z
        "
        fill={TEAL}
      />

      {/* Header Navy Geometry */}
      <path
        d="
          M0 0
          H173
          L133 45
          Q121 60 94 60
          H0
          Z
        "
        fill={DEEP}
      />

      {/* =========================
          CONTINUOUS MAIN RIBBON
      ========================= */}

      <path
        d="
          M48 565
          H640
          C700 565 735 551.1 770 501.18
          L806 449.82
        "
        fill="none"
        stroke="url(#ati-left-ribbon)"
        strokeWidth="17"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* =========================
          FOOTER GEOMETRY
      ========================= */}

      <g transform="translate(794 0) scale(-1 1)">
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
      </g>
    </svg>
  );
}

/* =========================
   NETWORK CONNECTIONS
========================= */

function NetworkConnections() {
  const connectionPaths = [
    "M256 44H269C286 44 292 64 310 78",
    "M256 135H286",
    "M256 226H269C286 226 292 206 310 192",
  ];

  return (
    <svg
      viewBox="0 0 734 270"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      {/* Left Network Connections */}
      <g
        fill="none"
        stroke={TEAL}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {connectionPaths.map((path) => (
          <path key={path} d={path} />
        ))}
      </g>

      {/* Right Network Connections */}
      <g
        transform="translate(734 0) scale(-1 1)"
        fill="none"
        stroke={TEAL}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {connectionPaths.map((path) => (
          <path key={path} d={path} />
        ))}
      </g>

      {/* Central Hub */}
      <circle
        cx="367"
        cy="135"
        r="86"
        fill={DEEP}
        style={{
          filter: "drop-shadow(0px 8px 16px rgba(22, 44, 64, 0.42))",
        }}
      />
    </svg>
  );
}

/* =========================
   IT SERVICE NODE
========================= */

function ServiceNode({
  service,
  side,
}: {
  service: ITService;
  side: "left" | "right";
}) {
  const Icon = service.icon;

  return (
    <div
      dir="ltr"
      className={`flex h-full w-full items-center gap-2 border-0 bg-[#e6edf2] shadow-[0_8px_18px_rgba(22,44,64,0.18)] ${
        side === "left"
          ? "flex-row rounded-[12px_9999px_9999px_12px] pl-3 pr-[4px]"
          : "flex-row-reverse rounded-[9999px_12px_12px_9999px] pr-3 pl-[4px]"
      }`}
    >
      {/* Service Title */}
      <div
        dir="rtl"
        className="flex min-w-0 flex-1 items-center justify-center text-center"
      >
        <h3 className="m-0 text-[15.5px] leading-[1.4] font-bold whitespace-nowrap text-primary">
          {service.title}
        </h3>
      </div>

      {/* Circular Service Icon */}
      <div className="flex size-[58px] shrink-0 items-center justify-center rounded-full border-0 bg-white shadow-[0_6px_14px_rgba(22,44,64,0.20)]">
        <Icon
          size={30}
          strokeWidth={1.8}
          className="text-primary"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
/* =========================
   INFRASTRUCTURE ILLUSTRATION
========================= */

function InfrastructureIcon() {
  return (
    <svg
      viewBox="0 0 96 74"
      className="h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      {/* Server Units */}
      <g
        stroke="#dce9ef"
        strokeWidth="2.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* First Server */}
        <rect x="26" y="3" width="44" height="17" rx="3" />

        {/* Second Server */}
        <rect x="26" y="25" width="44" height="17" rx="3" />

        {/* Server Details */}
        <path d="M53 11.5H62M53 33.5H62" />

        {/* Connected Devices */}
        <rect x="7" y="57" width="19" height="13" rx="2" />

        <rect x="38.5" y="57" width="19" height="13" rx="2" />

        <rect x="70" y="57" width="19" height="13" rx="2" />
      </g>

      {/* Network Connections */}
      <path
        d="
          M48 42V49
          M16.5 57V49H79.5V57
          M48 49V57
        "
        stroke="#42b4cc"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Server Status Indicators */}
      <circle cx="34" cy="11.5" r="2" fill="#42b4cc" />

      <circle cx="34" cy="33.5" r="2" fill="#42b4cc" />
    </svg>
  );
}

/* =========================
   IT NETWORK DIAGRAM
========================= */

function ITNetworkDiagram() {
  return (
    <div className="relative h-full w-full">
      {/* Network Connections */}
      <NetworkConnections />

      {/* Left Services */}
      <div className="absolute top-[11px] left-0 grid h-[248px] w-[35%] grid-rows-3 gap-[25px]">
        {leftServices.map((service) => (
          <ServiceNode key={service.title} service={service} side="left" />
        ))}
      </div>

      {/* Right Services */}
      <div className="absolute top-[11px] right-0 grid h-[248px] w-[35%] grid-rows-3 gap-[25px]">
        {rightServices.map((service) => (
          <ServiceNode key={service.title} service={service} side="right" />
        ))}
      </div>

      {/* Central Network Hub */}
      <div className="absolute top-1/2 left-1/2 flex size-[154px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center">
        <div className="flex -translate-y-[4px] flex-col items-center gap-[5px]">
          {/* Infrastructure Illustration */}
          <div className="h-[66px] w-[86px]">
            <InfrastructureIcon />
          </div>

          {/* Central Title */}
          <h3 className="m-0 text-center text-[21px] leading-[1.3] font-extrabold text-white">
            زیرساخت
            <br />
            سازمانی
          </h3>
        </div>
      </div>
    </div>
  );
}

/* =========================
   WEBSITE CONNECTIONS
========================= */

function WebsiteConnections() {
  return (
    <svg
      viewBox="0 0 734 280"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      {/* Main Horizontal Branch */}
      <path
        d="
          M117 31
          V23
          Q117 13 127 13
          H607
          Q617 13 617 23
          V31
        "
        fill="none"
        stroke={TEAL}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Central Branch */}
      <path
        d="M367 13V31"
        fill="none"
        stroke={TEAL}
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Website Connection Nodes */}
      <g fill={TEAL}>
        {[117, 367, 617].map((x) => (
          <circle key={x} cx={x} cy="31" r="3.5" />
        ))}
      </g>
    </svg>
  );
}

/* =========================
   WEBSITE SERVICE CARD
========================= */

function WebsiteServiceCard({
  service,
}: {
  service: (typeof websiteServices)[number];
}) {
  const Icon = service.icon;

  return (
    <div className="relative flex h-full min-w-0 flex-col items-center rounded-[16px] border-0 bg-[#f1f5f8] px-4 pt-[48px] pb-5 text-center shadow-[0_8px_18px_rgba(22,44,64,0.18)]">
      {/* Floating Circular Icon */}
      <div className="absolute -top-[34px] left-1/2 flex size-[68px] -translate-x-1/2 items-center justify-center rounded-full border border-[#a4c4d2] bg-[#f7fafc] shadow-[0_6px_14px_rgba(22,44,64,0.20)]">
        <Icon
          size={36}
          strokeWidth={1.8}
          className="text-primary"
          aria-hidden="true"
        />
      </div>

      {/* Website Type */}
      <h3 className="m-0 text-[19px] leading-[1.5] font-extrabold whitespace-nowrap text-primary">
        {service.title}
      </h3>

      {/* Divider */}
      <div className="mt-3 mb-3 h-px w-[76%] shrink-0 bg-[#8dbdc9]" />

      {/* Description */}
      <p className="m-0 text-center text-[15px] leading-[1.8] font-normal text-[#303942]">
        {service.description.map((line) => (
          <span key={line} className="block whitespace-nowrap">
            {line}
          </span>
        ))}
      </p>
    </div>
  );
}

/* =========================
   WEBSITE SERVICES DIAGRAM
========================= */

function WebsiteServicesDiagram() {
  return (
    <div dir="rtl" className="relative h-full w-full">
      {/* Website Connection Lines */}
      <WebsiteConnections />

      {/* Website Service Cards */}
      <div className="absolute inset-x-0 top-[65px] bottom-[10px] grid grid-cols-3 gap-4">
        {websiteServices.map((service) => (
          <WebsiteServiceCard key={service.title} service={service} />
        ))}
      </div>
    </div>
  );
}

/* =========================
   PAGE TWO - LEFT SIDE
========================= */

export default function PageTwoLeft() {
  return (
    <section
      dir="rtl"
      className="relative h-full w-full overflow-hidden bg-white font-IRANYekanX text-primary"
    >
      {/* Main Background Artwork */}
      <LeftBrandArtwork />

      {/* =========================
          ORGANIZATIONAL IT SERVICES
      ========================= */}

      {/* IT Services Heading */}
      <h2 className="absolute inset-x-[5%] top-[8%] m-0 text-right text-[38px] leading-[1.5] font-black tracking-normal">
        خدمات <bdi dir="ltr">IT</bdi> سازمانی
      </h2>

      {/* IT Services Subtitle */}
      <p className="absolute inset-x-[5%] top-[13.7%] m-0 text-right text-[16px] leading-[1.7] font-medium text-[#404b54]">
        زیرساخت پایدار، امنیت اطلاعات و پشتیبانی یکپارچه برای کسب‌وکارها
      </p>

      {/* IT Services Network Diagram */}
      <div className="absolute inset-x-[3.779%] top-[19.5%] h-[270px]">
        <ITNetworkDiagram />
      </div>

      {/* =========================
          WEBSITE DESIGN SERVICES
      ========================= */}

      {/* Website Services Heading */}
      <h2 className="absolute inset-x-[5%] top-[54.5%] m-0 text-right text-[38px] leading-[1.5] font-black tracking-normal">
        طراحی وب‌سایت
      </h2>

      {/* Website Services Subtitle */}
      <p className="absolute inset-x-[5%] top-[59.9%] m-0 text-right text-[16px] leading-[1.7] font-medium text-[#404b54]">
        طراحی و توسعه راهکارهای تحت وب، متناسب با هویت برند و نیاز کسب‌وکارها
      </p>

      {/* Website Services Diagram */}
      <div className="absolute inset-x-[3.779%] top-[64.7%] h-[280px]">
        <WebsiteServicesDiagram />
      </div>
    </section>
  );
}
