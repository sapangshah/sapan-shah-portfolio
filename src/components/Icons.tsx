import type { ReactElement, SVGProps } from "react";
import type { Certification, SkillIconName } from "@/types/portfolio";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & { size?: number };

function Stroke({ size = 20, children, ...rest }: IconProps & { children: ReactElement | ReactElement[] }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

function Solid({ size = 20, children, ...rest }: IconProps & { children: ReactElement | ReactElement[] }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

/* ---------- UI icons ---------- */

export const ArrowUpRightIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </Stroke>
);

export const ArrowRightIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </Stroke>
);

export const ArrowUpIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 19V5" />
    <path d="m5 12 7-7 7 7" />
  </Stroke>
);

export const DownloadIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 3v12" />
    <path d="m7 10 5 5 5-5" />
    <path d="M4 20h16" />
  </Stroke>
);

export const MenuIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M4 7h16" />
    <path d="M4 12h16" />
    <path d="M4 17h16" />
  </Stroke>
);

export const CloseIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m6 6 12 12" />
    <path d="M18 6 6 18" />
  </Stroke>
);

export const CheckIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Stroke>
);

export const ChevronDownIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m6 9 6 6 6-6" />
  </Stroke>
);

/* ---------- Contact / social ---------- */

export const MailIcon = (p: IconProps) => (
  <Stroke {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m3.5 7.5 8.5 6 8.5-6" />
  </Stroke>
);

export const PhoneIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </Stroke>
);

export const MapPinIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />
    <circle cx="12" cy="10" r="3" />
  </Stroke>
);

export const LinkedInIcon = (p: IconProps) => (
  <Solid {...p}>
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75ZM9.75 9.75h3.8v1.54h.05c.53-1 1.82-2.05 3.75-2.05 4 0 4.75 2.63 4.75 6.05V21h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75V21h-4V9.75Z" />
  </Solid>
);

export const WhatsAppIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M3.5 20.5 4.9 16A8.5 8.5 0 1 1 8 19.1l-4.5 1.4Z" />
    <path d="M9.3 8.6c-.3.7-.2 1.6.5 2.9 1 1.8 2.3 2.8 3.7 3.3.8.3 1.4 0 1.8-.6l.2-.5-1.6-.9-.6.6c-.9-.4-1.7-1.2-2.1-2l.6-.6-.8-1.6-.5.1c-.3.1-.6.2-.8.4" />
  </Stroke>
);

/* ---------- Section icons ---------- */

export const GraduationIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m22 10-10-5L2 10l10 5 10-5Z" />
    <path d="M6 12v5c2.5 2 9.5 2 12 0v-5" />
    <path d="M22 10v6" />
  </Stroke>
);

export const AwardIcon = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx="12" cy="9" r="6" />
    <path d="m8.5 14.2-1.4 7.3L12 18.8l4.9 2.7-1.4-7.3" />
  </Stroke>
);

export const TerminalIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m4 17 6-6-6-6" />
    <path d="M12 19h8" />
  </Stroke>
);

export const CodeIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m16 18 6-6-6-6" />
    <path d="m8 6-6 6 6 6" />
  </Stroke>
);

export const LayersIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m12 2 10 5-10 5L2 7l10-5Z" />
    <path d="m2 17 10 5 10-5" />
    <path d="m2 12 10 5 10-5" />
  </Stroke>
);

export const PenIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
  </Stroke>
);

export const PaletteIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 22a10 10 0 1 1 10-10c0 3-2 4-4 4h-2a2 2 0 0 0-1.5 3.3A1.5 1.5 0 0 1 12 22Z" />
    <path d="M7.5 11h.01M10 7h.01M15 7h.01M17.5 11h.01" strokeWidth={2.4} />
  </Stroke>
);

export const ChartIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M3 3v18h18" />
    <path d="m7 15 4-4 3 3 5-6" />
  </Stroke>
);

export const BoxIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m21 8-9-5-9 5v8l9 5 9-5V8Z" />
    <path d="m3.3 7.5 8.7 5 8.7-5" />
    <path d="M12 22v-9.5" />
  </Stroke>
);

export const GaugeIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M4 18a9 9 0 1 1 16 0" />
    <path d="m12 14 4-5" />
    <path d="M12 14h.01" strokeWidth={2.4} />
  </Stroke>
);

export const WrenchIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4Z" />
  </Stroke>
);

export const SparklesIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m11 3 1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9L11 3Z" />
    <path d="M19 3v4M17 5h4M19 17v4M17 19h4" />
  </Stroke>
);

const skillIcons: Record<SkillIconName, (p: IconProps) => ReactElement> = {
  code: CodeIcon,
  layers: LayersIcon,
  pen: PenIcon,
  palette: PaletteIcon,
  chart: ChartIcon,
  box: BoxIcon,
  gauge: GaugeIcon,
  wrench: WrenchIcon,
  sparkles: SparklesIcon,
};

export function SkillIcon({ name, ...props }: IconProps & { name: SkillIconName }) {
  const Component = skillIcons[name];
  return <Component {...props} />;
}

/* ---------- Technology marks (simplified, original line art) ---------- */

export const AngularMark = (p: IconProps) => (
  <Solid {...p}>
    <path
      fillRule="evenodd"
      d="M12 2 3 5.2l1.4 11.9L12 22l7.6-4.9L21 5.2 12 2Zm0 5.2-3.4 7.6h1.3l.7-1.7h2.8l.7 1.7h1.3L12 7.2Zm0 2.9.9 2.2h-1.8l.9-2.2Z"
    />
  </Solid>
);

export const ReactMark = (p: IconProps) => (
  <Stroke {...p} strokeWidth={1.3}>
    <ellipse cx="12" cy="12" rx="10" ry="4" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
    <circle cx="12" cy="12" r="1.6" fill="currentColor" />
  </Stroke>
);

export const NextMark = (p: IconProps) => (
  <Stroke {...p} strokeWidth={1.5}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M9 16V8l6.5 8.5V8" />
  </Stroke>
);

export const MarkupMark = (p: IconProps) => (
  <Stroke {...p} strokeWidth={1.8}>
    <path d="m8 8-4 4 4 4" />
    <path d="m16 8 4 4-4 4" />
    <path d="m13.5 6-3 12" />
  </Stroke>
);

export function CertificationIcon({ kind, ...props }: IconProps & { kind: Certification["icon"] }) {
  if (kind === "angular") return <AngularMark {...props} />;
  if (kind === "react") return <ReactMark {...props} />;
  return <TerminalIcon {...props} />;
}
