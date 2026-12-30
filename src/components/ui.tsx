import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Bookmark, X } from 'lucide-react';
import { clubs } from '../data/mockData';
import type { Club, TransferStatus } from '../types';
import { cn } from '../utils/cn';

export function BrandMark({ className = '', compact = false }: { className?: string; compact?: boolean }) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-[13px] bg-[#d9ff43] text-[#10231a] shadow-[0_8px_30px_rgba(217,255,67,.12)]">
        <svg viewBox="0 0 40 40" className="absolute inset-0 h-full w-full opacity-[0.13]" aria-hidden="true">
          <path d="M-4 31L32-5M6 44L44 6" stroke="currentColor" strokeWidth="7" />
        </svg>
        <span className="relative font-display text-[21px] font-extrabold tracking-[-0.06em]">AZ</span>
      </div>
      {!compact && (
        <div className="leading-none">
          <div className="font-display text-[19px] font-bold uppercase tracking-[0.01em]">Addis Zena <span className="text-[#d9ff43]">Sport</span></div>
          <div className="mt-1.5 font-ethiopic text-[9px] tracking-[0.16em] text-white/50">አዲስ ዜና ስፖርት</div>
        </div>
      )}
    </div>
  );
}

export function ClubCrest({ clubOrId, size = 'md', className }: { clubOrId: Club | string; size?: 'sm' | 'md' | 'lg' | 'xl'; className?: string }) {
  const club = typeof clubOrId === 'string' ? clubs.find((item) => item.id === clubOrId) : clubOrId;
  if (!club) return null;
  const sizes = { sm: 'h-8 w-8 rounded-[10px] text-[10px]', md: 'h-11 w-11 rounded-[14px] text-xs', lg: 'h-14 w-14 rounded-[18px] text-sm', xl: 'h-20 w-20 rounded-[24px] text-lg' };
  return (
    <div
      className={cn('relative grid shrink-0 place-items-center overflow-hidden border border-black/10 font-display font-extrabold tracking-[-0.04em] shadow-sm', sizes[size], className)}
      style={{ backgroundColor: club.color, color: club.accent }}
      aria-label={club.name}
      title={club.name}
    >
      <span className="absolute -right-2 -top-3 h-8 w-8 rotate-45 border-[6px] border-current opacity-10" />
      <span className="relative">{club.short}</span>
    </div>
  );
}

export function SectionTitle({ eyebrow, title, action, dark = false }: { eyebrow?: string; title: string; action?: ReactNode; dark?: boolean }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        {eyebrow && <div className={cn('mb-2 text-[10px] font-extrabold uppercase tracking-[0.2em]', dark ? 'text-[#d9ff43]' : 'text-[#5a6a5e]')}>{eyebrow}</div>}
        <h2 className={cn('font-display text-[30px] font-bold uppercase leading-[0.98] tracking-[-0.025em] sm:text-[38px]', dark ? 'text-white' : 'text-[#142019]')}>{title}</h2>
      </div>
      {action}
    </div>
  );
}

export function TextButton({ children, onClick, dark = false, className = '' }: { children: ReactNode; onClick?: () => void; dark?: boolean; className?: string }) {
  return (
    <button onClick={onClick} className={cn('group inline-flex shrink-0 items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors', dark ? 'text-white/70 hover:text-[#d9ff43]' : 'text-[#405247] hover:text-[#142019]', className)}>
      {children}<ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </button>
  );
}

export function SaveIcon({ saved }: { saved: boolean }) {
  return <Bookmark size={17} fill={saved ? 'currentColor' : 'none'} />;
}

export const transferStatusLabel: Record<TransferStatus, string> = {
  confirmed: 'Confirmed',
  talks: 'In talks',
  rumour: 'Rumour',
  contract: 'Renewal',
};

export function TransferBadge({ status, subtle = false }: { status: TransferStatus; subtle?: boolean }) {
  const styles = {
    confirmed: 'bg-[#164d36] text-white border-[#164d36]',
    talks: 'bg-[#fff0ba] text-[#5f4a00] border-[#ead78e]',
    rumour: 'bg-[#f1eee6] text-[#605f58] border-[#dfdcd3]',
    contract: 'bg-[#e6e4fa] text-[#49416e] border-[#d7d3f0]',
  };
  return <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.1em]', styles[status], subtle && 'bg-transparent')}>{status === 'confirmed' && <span className="h-1.5 w-1.5 rounded-full bg-[#d9ff43]" />}{transferStatusLabel[status]}</span>;
}

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 44, scale: 0.985 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Sheet({ open, onClose, children, label, className = '' }: { open: boolean; onClose: () => void; children: ReactNode; label: string; className?: string }) {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={label}>
          <motion.button aria-label="Close dialog" className="absolute inset-0 cursor-default bg-[#07110c]/70 backdrop-blur-md" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 70, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 50, scale: 0.985 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className={cn('relative flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-[28px] bg-[#f7f7f2] shadow-2xl sm:max-w-2xl sm:rounded-[28px]', className)}
          >
            <div className="absolute right-4 top-4 z-20">
              <button onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full border border-black/10 bg-white/90 text-[#142019] shadow-sm backdrop-blur transition hover:rotate-90 hover:bg-white" aria-label="Close"><X size={18} /></button>
            </div>
            <div className="overflow-y-auto overscroll-contain">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export function MockBadge({ dark = false }: { dark?: boolean }) {
  return <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em]', dark ? 'border-white/15 bg-white/5 text-white/60' : 'border-black/10 bg-black/[0.03] text-[#59665c]')}><span className="h-1.5 w-1.5 rounded-full bg-[#e6b832]" />Demo data</span>;
}
