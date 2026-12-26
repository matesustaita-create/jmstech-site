import { useEffect, useRef } from 'react';
import { CalendarDays, Mail, MessageCircle, X } from 'lucide-react';
import { whatsapp } from '../holiday';

export default function HolidayNotice() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !dialog.showModal) return;
    const previous = document.documentElement.style.overflow;
    const restore = () => { document.documentElement.style.overflow = previous; };
    dialog.showModal();
    document.documentElement.style.overflow = 'hidden';
    dialog.addEventListener('close', restore);
    return () => {
      dialog.removeEventListener('close', restore);
      dialog.close();
      restore();
    };
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog ref={ref} aria-labelledby="leave-title" aria-describedby="leave-details"
      className="m-auto w-[92%] max-w-lg max-h-[90dvh] overflow-y-auto rounded-2xl bg-white p-0 text-slate-800 shadow-2xl backdrop:bg-slate-950/75 backdrop:backdrop-blur-sm">
      <div className="relative bg-[#104A5B] p-5 sm:p-7">
        <button type="button" onClick={close} aria-label="Close holiday notice"
          className="absolute top-3 right-3 grid h-11 w-11 place-items-center rounded-full text-white hover:bg-white/10 focus-visible:outline-cyan-300">
          <X aria-hidden="true" />
        </button>
        <p className="flex items-center gap-2 text-sm font-semibold text-cyan-200">
          <CalendarDays size={18} aria-hidden="true" /> 29 Dec 2026 – 10 Feb 2027
        </p>
        <h2 id="leave-title" className="mt-3 text-2xl font-bold text-white sm:text-3xl">I’m overseas on annual leave</h2>
      </div>
      <div className="p-5 sm:p-7">
        <div id="leave-details" className="space-y-3 leading-relaxed">
          <p>I can’t take calls, accept drop-offs or visit you while I’m away. Workshop and on-site services resume <strong>Thursday 11 February 2027</strong>.</p>
          <p>You can still request a quote or a February booking. I may also be able to help remotely. I’ll check messages periodically, so replies may take longer than usual.</p>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={whatsapp} className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#104A5B] px-3 py-3 font-semibold text-white hover:bg-[#0a2d38] hover:text-white">
            <MessageCircle size={18} aria-hidden="true" /> WhatsApp
          </a>
          <a href="mailto:mateo@jmstech.com.au" className="flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#104A5B] px-3 py-3 font-semibold text-[#104A5B] hover:bg-cyan-50 hover:text-[#104A5B]">
            <Mail size={18} aria-hidden="true" /> Email me
          </a>
        </div>
        <button type="button" onClick={close} className="mt-3 w-full py-3 font-semibold text-[#104A5B] underline underline-offset-4">
          Continue to website
        </button>
      </div>
    </dialog>
  );
}
