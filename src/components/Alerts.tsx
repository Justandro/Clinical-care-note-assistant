import React from 'react';
import { AlertTriangle, Info, BookOpen } from 'lucide-react';

interface AlertProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export const WarningAlert: React.FC<AlertProps> = ({ title, children, className = '' }) => (
  <div
    className={`alert-warning rounded-xl border border-amber-500/35 border-l-4 border-l-amber-400 bg-gradient-to-r from-amber-950/45 via-amber-900/15 to-neutral-900/50 p-4 shadow-sm backdrop-blur-sm mb-4 transition-all ${className}`}
  >
    <div className="flex items-start gap-3">
      <div className="alert-icon p-2 rounded-lg bg-amber-500/20 border border-amber-400/35 text-amber-300 shrink-0 shadow-inner mt-0.5">
        <AlertTriangle className="h-4.5 w-4.5 stroke-[2.2]" />
      </div>
      <div className="w-full">
        {title && (
          <h4 className="alert-title text-sm font-semibold tracking-wide text-amber-300 mb-1.5 flex items-center gap-1.5">
            {title}
          </h4>
        )}
        <div className="alert-content text-xs sm:text-sm text-neutral-200/95 space-y-1.5 leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  </div>
);

export const InfoAlert: React.FC<AlertProps> = ({ title, children, className = '' }) => (
  <div
    className={`alert-info rounded-xl border border-sky-500/35 border-l-4 border-l-sky-400 bg-gradient-to-r from-sky-950/45 via-sky-900/15 to-neutral-900/50 p-4 shadow-sm backdrop-blur-sm mb-4 transition-all ${className}`}
  >
    <div className="flex items-start gap-3">
      <div className="alert-icon p-2 rounded-lg bg-sky-500/20 border border-sky-400/35 text-sky-300 shrink-0 shadow-inner mt-0.5">
        <Info className="h-4.5 w-4.5 stroke-[2.2]" />
      </div>
      <div className="w-full">
        {title && (
          <h4 className="alert-title text-sm font-semibold tracking-wide text-sky-300 mb-1.5 flex items-center gap-1.5">
            {title}
          </h4>
        )}
        <div className="alert-content text-xs sm:text-sm text-neutral-200/95 space-y-1.5 leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  </div>
);

export const InstructionAlert: React.FC<AlertProps> = ({ title, children, className = '' }) => (
  <div
    className={`alert-instruction rounded-xl border border-rose-500/35 border-l-4 border-l-rose-500 bg-gradient-to-r from-rose-950/45 via-rose-900/15 to-neutral-900/50 p-4 shadow-sm backdrop-blur-sm mb-4 transition-all ${className}`}
  >
    <div className="flex items-start gap-3">
      <div className="alert-icon p-2 rounded-lg bg-rose-500/20 border border-rose-400/35 text-rose-300 shrink-0 shadow-inner mt-0.5">
        <BookOpen className="h-4.5 w-4.5 stroke-[2.2]" />
      </div>
      <div className="w-full">
        {title && (
          <h4 className="alert-title text-sm font-semibold tracking-wide text-rose-300 mb-1.5 flex items-center gap-1.5">
            {title}
          </h4>
        )}
        <div className="alert-content text-xs sm:text-sm text-neutral-200/95 space-y-1.5 leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  </div>
);
