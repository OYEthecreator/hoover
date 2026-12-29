import { footerAccordions, legalLinks } from "@/data/navigation";
import FooterAccordion from "./FooterAccordion";

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M13.5 21v-7.8h2.6l.4-3h-3V8.3c0-.9.3-1.5 1.5-1.5h1.6V4.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.6v3h2.6V21h3.3z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3zm0 7.7A3 3 0 1 1 12 9a3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM12 4c2.5 0 2.8 0 3.8.1 1 .1 1.6.2 2 .4.5.2.9.4 1.3.8.4.4.6.8.8 1.3.2.4.3 1 .4 2 .1 1 .1 1.3.1 3.8s0 2.8-.1 3.8c-.1 1-.2 1.6-.4 2-.2.5-.4.9-.8 1.3-.4.4-.8.6-1.3.8-.4.2-1 .3-2 .4-1 .1-1.3.1-3.8.1s-2.8 0-3.8-.1c-1-.1-1.6-.2-2-.4-.5-.2-.9-.4-1.3-.8-.4-.4-.6-.8-.8-1.3-.2-.4-.3-1-.4-2C4 14.8 4 14.5 4 12s0-2.8.1-3.8c.1-1 .2-1.6.4-2 .2-.5.4-.9.8-1.3.4-.4.8-.6 1.3-.8.4-.2 1-.3 2-.4C9.2 4 9.5 4 12 4zm0-1.8c-2.6 0-3 0-4 .1-1 0-1.8.2-2.4.5-.7.2-1.2.6-1.8 1.1-.6.6-.9 1.1-1.1 1.8-.3.6-.4 1.3-.5 2.4-.1 1-.1 1.4-.1 4s0 3 .1 4c0 1 .2 1.8.5 2.4.2.7.6 1.2 1.1 1.8.6.6 1.1.9 1.8 1.1.6.3 1.3.4 2.4.5 1 .1 1.4.1 4 .1s3 0 4-.1c1 0 1.8-.2 2.4-.5.7-.2 1.2-.6 1.8-1.1.6-.6.9-1.1 1.1-1.8.3-.6.4-1.3.5-2.4.1-1 .1-1.4.1-4s0-3-.1-4c0-1-.2-1.8-.5-2.4-.2-.7-.6-1.2-1.1-1.8-.6-.6-1.1-.9-1.8-1.1-.6-.3-1.3-.4-2.4-.5-1-.1-1.4-.1-4-.1z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
    </svg>
  );
}

const socialItems = [
  { name: "Facebook", Icon: FacebookIcon },
  { name: "Instagram", Icon: InstagramIcon },
  { name: "YouTube", Icon: YouTubeIcon },
  { name: "TikTok", Icon: TikTokIcon },
];

export default function Footer() {
  return (
    <footer className="w-full bg-white px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-8 sm:pb-10">
      <div className="mx-auto max-w-[1320px]">
        {/* Accordion sections */}
        <div data-aos="fade-up">
          <FooterAccordion groups={footerAccordions} />
        </div>

        {/* Social media links */}
        <div
          data-aos="fade-right"
          data-aos-delay="80"
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 py-8 sm:py-10"
        >
          <div className="flex flex-wrap items-center gap-5">
            <span className="text-[15px] font-bold text-[#080808]">
              Follow us:
            </span>
            <div className="flex items-center gap-5" aria-label="Social media">
              {socialItems.map(({ name, Icon }) => (
                <span
                  key={name}
                  title={name}
                  aria-label={name}
                  role="img"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#080808] hover:bg-[#F3F3F3] transition-colors"
                >
                  <Icon />
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright and Legal Links */}
        <div
          data-aos="fade-up"
          data-aos-delay="120"
          className="border-t border-[#EAEAEA] pt-6 sm:pt-7 flex flex-col gap-4"
        >
          <p className="text-[12px] sm:text-[13px] text-[#555555] leading-relaxed">
            Techtronic Floor Care Technology Limited. &copy; 2026 All Rights
            Reserved.
          </p>

          <ul
            aria-label="Legal links"
            className="flex flex-wrap items-center gap-x-5 gap-y-2.5"
          >
            {legalLinks.map((label) => (
              <li key={label}>
                <span className="text-[12px] sm:text-[13px] text-[#555555] hover:text-[#080808] transition-colors">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
