import { pageMetadata } from "@/lib/metadata";
import PageHeader from "@/components/PageHeader";
import ContactForm from "./ContactForm";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Get in touch with Mark Woods.",
  path: "/contact",
});

const socials = [
  { label: "GitHub", href: "https://github.com/markewoods12" },
  { label: "LinkedIn", href: "https://linkedin.com/in/mark-e-woods" },
  { label: "X (Twitter)", href: "https://x.com/markewoods12" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Get in Touch" />

      <div className="wrap grid gap-x-24 gap-y-14 pb-16 md:grid-cols-2 md:pb-28">
        <section>
          <h2 className="title-md mb-8">Send a Message</h2>
          <ContactForm />
        </section>

        <section>
          <h2 className="title-md mb-8">Other Ways to Connect</h2>
          <h3 className="font-semibold">Email</h3>
          <p className="wrap-anywhere">
            <a href="mailto:contact.markewoods@gmail.com" className="link">
              contact.markewoods@gmail.com
            </a>
          </p>
          <h3 className="mt-8 font-semibold">Socials</h3>
          <ul>
            {socials.map((s) => (
              <li key={s.label} className="py-1.5">
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="link">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
