import { motion } from 'framer-motion';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { Container } from './ui';
import { siteConfig } from '../data/siteConfig';

const PageHero = ({ image, icon: Icon, eyebrow, title, description, target, linkLabel, message }) => (
  <section className="relative overflow-hidden bg-gradient-to-b from-[#06140e] via-brand-950 to-[#0b241b] pt-32 pb-20 text-white lg:pt-40 lg:pb-28" aria-labelledby="page-title">
    <div className="absolute inset-0 opacity-45" aria-hidden="true">
      <img src={image} alt="" className="h-full w-full scale-105 object-cover object-center blur-sm" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-950/55 to-brand-950/20" />
    </div>
    <Container className="relative z-10">
      <motion.div className="max-w-3xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-500/20 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-300 sm:text-sm">
          <Icon className="h-4 w-4 text-gold-400" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h1 id="page-title" className="mb-6 font-display text-4xl font-bold tracking-tight text-gold-400 sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mb-8 text-lg leading-relaxed text-slate-200 sm:text-xl">{description}</p>
        <div className="flex flex-wrap items-center gap-4">
          <a href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-emerald-600 sm:text-base">
            <MessageSquare className="h-4 w-4" aria-hidden="true" /> Chat on WhatsApp
          </a>
          <a href={target} className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 sm:text-base">
            {linkLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </Container>
  </section>
);

export default PageHero;
