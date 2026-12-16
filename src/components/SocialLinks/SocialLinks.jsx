import { Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL } from '../../data/personal';

export default function SocialLinks({ compact = false }) {
  const links = [
    {
      label: compact ? 'GitHub' : 'View GitHub',
      href: PERSONAL.contact.github,
      icon: Github,
      external: true,
    },
    {
      label: compact ? 'LinkedIn' : 'Connect on LinkedIn',
      href: PERSONAL.contact.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: compact ? 'Email' : 'Email Me',
      href: `mailto:${PERSONAL.contact.email}`,
      icon: Mail,
      external: false,
    },
  ].filter((item) => Boolean(item.href));

  return (
    <div className={compact ? 'footer-socials' : 'contact__socials'}>
      {links.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.label}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            className={compact ? 'footer-socials__link' : 'contact__social-btn'}
            aria-label={item.label}
          >
            <Icon size={compact ? 16 : 15} />
            {!compact && <span>{item.label}</span>}
          </a>
        );
      })}
    </div>
  );
}
