import { siteConfig } from '../data/siteConfig';

const Facebook = () => (
  <svg className="size-7" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="12" fill="#0866FF" />
    <path fill="white" d="M16.671 15.469 17.203 12h-3.328V9.75c0-.949.465-1.875 1.956-1.875h1.513V4.922s-1.373-.234-2.686-.234c-2.74 0-4.533 1.66-4.533 4.668V12H7.078v3.469h3.047v8.385a12.1 12.1 0 0 0 3.75 0v-8.385z" />
  </svg>
);

const Instagram = () => (
  <svg className="size-7 rounded-[27%] bg-[radial-gradient(circle_at_28%_105%,#ffdc80_5%,#f77737_28%,#e1306c_52%,#833ab4_82%,#405de6)]" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.7" aria-hidden="true">
    <rect x="3.6" y="3.6" width="16.8" height="16.8" rx="5" />
    <circle cx="12" cy="12" r="4.1" />
    <circle cx="17.35" cy="6.65" r="1.05" fill="white" stroke="none" />
  </svg>
);

const Twitter = () => (
  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  </svg>
);

const Youtube = () => (
  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.93 33.58 33.58 0 0 1 17.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.93 33.58 33.58 0 0 1-17.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </svg>
);

const socialLinks = [
  { icon: Facebook, href: siteConfig.social.facebook, label: 'Facebook' },
  { icon: Instagram, href: siteConfig.social.instagram, label: 'Instagram' },
  { icon: Twitter, href: siteConfig.social.twitter, label: 'Twitter' },
  { icon: Youtube, href: siteConfig.social.youtube, label: 'YouTube' },
];

export default function SocialLinks({ centered = false, compact = false }) {
  return (
    <div className={`flex flex-wrap ${compact ? "gap-2" : "mt-2 gap-3"} ${centered ? "justify-center" : ""}`}>
      {socialLinks.filter((social) => social.href).map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex min-h-11 items-center gap-2 border border-white/20 ${compact ? "w-11 justify-center rounded-full bg-brand-950/70" : "rounded-xl bg-white/5 px-3"} text-sm font-semibold text-white transition-colors hover:border-gold-400 hover:text-gold-300 focus-visible:outline-2 focus-visible:outline-gold-400`}
          aria-label={social.label}
          title={social.label}
        >
          <social.icon />
          {!compact && social.label}
        </a>
      ))}
    </div>
  );
}
