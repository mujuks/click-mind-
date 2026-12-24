import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Send, MessageCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { siteConfig, toInternational, waChat } from '../data/siteConfig';
import { SectionHeading } from '../components/SectionHeading';
import { ContactForm } from '../components/ContactForm';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { Reveal } from '../components/Reveal';
import { TikTokIcon } from '../components/TikTokIcon';

type ContactPreset = {
  presetService?: string;
  presetNonce?: number;
};

const hasValue = (value: string) => value.trim().length > 0 && !value.startsWith('[');

export function Contact() {
  const { state } = useLocation();
  const { presetService = '', presetNonce = 0 } = (state ?? {}) as ContactPreset;
  const liveSocials = siteConfig.socials.filter((social) => social.url.length > 0);
  const tikTok = liveSocials.find((social) => social.name === 'TikTok');

  const socialIcons: Record<string, typeof Facebook> = {
    Facebook,
    Instagram,
    X: Send,
    YouTube: Youtube,
  };

  const email = hasValue(siteConfig.email) ? siteConfig.email : '';
  const location = hasValue(siteConfig.location) ? siteConfig.location : '';

  return (
    <section id="contact" className="bg-ice py-20 sm:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Contact us"
          title="Let's build something amazing together"
          highlight="amazing"
          subtitle="Have an idea, a business, or a project in mind? Let's discuss how Click Mind can help bring it to life."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Navy info card */}
          <Reveal className="h-full">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[28px] bg-navy p-7 text-white sm:p-9">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(circle_at_15%_0%,rgb(94_158_214_/_0.35),transparent_50%),radial-gradient(circle_at_90%_100%,rgb(94_158_214_/_0.45),transparent_50%)]"
              />

              <div className="relative flex flex-1 flex-col">
                <p className="eyebrow text-amber">Get in touch</p>
                <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-white">
                  Talk to Click Mind
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ice/70">
                  Call or WhatsApp us — we usually reply quickly during business hours.
                </p>

                <ul className="mt-7 space-y-4">
                  <li>
                    <p className="eyebrow text-electric-soft">Phone / WhatsApp</p>
                    <div className="mt-2 flex flex-wrap gap-3">
                      {siteConfig.phones.map((phone) => (
                        <span
                          key={phone.tel}
                          className="inline-flex items-center overflow-hidden rounded-full border border-white/15 bg-white/5"
                        >
                          <a
                            href={`tel:${phone.tel}`}
                            className="inline-flex min-h-[44px] items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-electric"
                          >
                            <Phone size={15} aria-hidden />
                            {phone.display}
                          </a>
                          <a
                            href={waChat(toInternational(phone.tel))}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`WhatsApp Click Mind on ${phone.display}`}
                            className="inline-flex h-11 w-11 items-center justify-center border-l border-white/15 text-ice/80 transition-colors duration-300 hover:bg-electric hover:text-white"
                          >
                            <MessageCircle size={16} aria-hidden />
                          </a>
                        </span>
                      ))}
                    </div>
                  </li>

                  {email && (
                    <li>
                      <p className="eyebrow text-electric-soft">Email</p>
                      <a
                        href={`mailto:${email}`}
                        className="mt-2 flex min-h-[32px] items-center gap-2.5 text-sm text-ice/70 transition-colors hover:text-electric-soft"
                      >
                        <Mail size={16} className="shrink-0 text-electric" aria-hidden />
                        {email}
                      </a>
                    </li>
                  )}

                  {location && (
                    <li>
                      <p className="eyebrow text-electric-soft">Location</p>
                      <p className="mt-2 flex items-center gap-2.5 text-sm text-ice/70">
                        <MapPin size={16} className="shrink-0 text-electric" aria-hidden />
                        {location}
                      </p>
                    </li>
                  )}
                </ul>

                <div className="mt-7">
                  <p className="eyebrow text-electric-soft">Follow us</p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {liveSocials.map((s) => {
                      const SocialIcon = socialIcons[s.name] ?? Send;
                      return (
                        <a
                          key={s.name}
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={s.name}
                          title={s.name}
                          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/5 text-ice/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-electric/60 hover:bg-electric hover:text-white"
                        >
                          {s.name === 'TikTok' ? <TikTokIcon className="h-[17px] w-[17px]" /> : <SocialIcon size={17} aria-hidden />}
                        </a>
                      );
                    })}
                  </div>
                  {tikTok?.url && (
                    <a
                      href={tikTok.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-electric-soft transition-colors hover:text-electric"
                    >
                      <TikTokIcon className="h-[17px] w-[17px]" />
                      Follow @click_mind on TikTok
                    </a>
                  )}
                </div>

                <div className="mt-auto pt-8">
                  <WhatsAppButton full label="Chat on WhatsApp" />
                </div>
              </div>
            </div>
          </Reveal>

          {/* White form card */}
          <Reveal delay={0.1} className="h-full">
            <div className="h-full rounded-[28px] border border-navy/10 bg-white p-7 shadow-card sm:p-9">
              <h3 className="font-display text-xl font-extrabold tracking-tight text-navy">
                Send us a message
              </h3>
              <p className="mt-1.5 text-sm text-muted">
                Fill in the form and we&apos;ll continue the conversation on WhatsApp.
              </p>
              <div className="mt-6">
                <ContactForm presetService={presetService} presetNonce={presetNonce} />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
