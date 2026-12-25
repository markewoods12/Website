import Link from "next/link";
import SiteDisclaimer from "./SiteDisclaimer";

const EMAIL = "contact.markewoods@gmail.com";
const linkStyle = "py-2.5 underline underline-offset-[0.2em] hover:decoration-2";

export default function Footer() {
  return (
    <footer className="on-dark wrap bg-foreground py-12 text-white md:py-20">
      <h2 className="title-md">Get in Touch</h2>
      <p className="mt-4 text-[clamp(18px,2vw,26px)] wrap-anywhere">
        <a href={`mailto:${EMAIL}`} className="underline underline-offset-[0.2em] hover:decoration-2">
          {EMAIL}
        </a>
      </p>
      <div className="mt-3 flex flex-wrap gap-x-7">
        <a href="https://linkedin.com/in/mark-e-woods" target="_blank" rel="noopener noreferrer" className={linkStyle}>
          LinkedIn
        </a>
        <a href="https://x.com/markewoods12" target="_blank" rel="noopener noreferrer" className={linkStyle}>
          X
        </a>
        <a href="https://github.com/markewoods12" target="_blank" rel="noopener noreferrer" className={linkStyle}>
          GitHub
        </a>
        <Link href="/disclaimer" className={linkStyle}>
          Disclaimer
        </Link>
      </div>
      <div className="mt-10 max-w-[52em] space-y-3 text-[15px] text-[#c9d0e4]">
        <SiteDisclaimer />
        <p>
          Mark Woods, Chief Product Officer @ Bullish. &copy; {new Date().getFullYear()}. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
