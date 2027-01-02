import { AnimatePresence, motion, useReducedMotion, type HTMLMotionProps, type Transition } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export const sendButtonMessages = {
  send: "Send",
  sending: "Sending",
  sent: "Sent",
};

export type SendButtonMessages = typeof sendButtonMessages;

type Phase = "idle" | "sending" | "sent";

export interface SendButtonProps extends Omit<HTMLMotionProps<"button">, "children" | "onChange"> {
  onSend?: () => unknown;
  labels?: Partial<SendButtonMessages>;
}

const SENDING_MS = 1000;
const SENT_MS = 1800;
const EXIT: Transition = { duration: 0.14, ease: "easeOut" };
const FADE: Transition = { duration: 0.16, ease: "easeOut" };
const DRAW: Transition = { duration: 0.28, ease: "easeOut", delay: 0.08 };
const LAUNCH: Transition = {
  duration: 0.55,
  times: [0, 0.22, 1],
  ease: ["easeOut", "easeIn"],
};
const TRAIL: Transition = {
  duration: 0.8,
  times: [0, 0.5, 1],
  ease: ["easeIn", "easeOut"],
  delay: 0.14,
};
const BOUNCE: Transition = {
  duration: 0.6,
  ease: "easeInOut",
  repeat: Number.POSITIVE_INFINITY,
  repeatDelay: 0.1,
};
const DOTS = [0, 1, 2];

export function SendButton({
  onSend,
  labels,
  className,
  onClick,
  disabled,
  ...rest
}: SendButtonProps) {
  const reduceMotion = Boolean(useReducedMotion());
  const [phase, setPhase] = useState<Phase>("idle");
  const [flights, setFlights] = useState(0);
  const text = { ...sendButtonMessages, ...labels };

  useEffect(() => {
    if (phase !== "sent") return;
    const timeout = window.setTimeout(() => setPhase("idle"), SENT_MS);
    return () => window.clearTimeout(timeout);
  }, [phase]);

  const send = async () => {
    setPhase("sending");
    setFlights(count => count + 1);
    const started = Date.now();
    try {
      await onSend?.();
    } catch {
      setPhase("idle");
      return;
    }
    const wait = Math.max(0, SENDING_MS - (Date.now() - started));
    window.setTimeout(() => setPhase("sent"), wait);
  };

  const label = phase === "idle" ? text.send : phase === "sending" ? text.sending : text.sent;

  return (
    <motion.button
      type="button"
      aria-busy={phase === "sending" || undefined}
      disabled={disabled || phase !== "idle"}
      whileTap={reduceMotion || phase !== "idle" ? undefined : { scale: 0.95 }}
      layout
      onClick={event => {
        onClick?.(event);
        if (event.defaultPrevented || disabled || phase !== "idle") return;
        void send();
      }}
      className={cn(
        "relative inline-flex h-9 shrink-0 items-center overflow-hidden rounded-full border pr-2.5 pl-3 text-sm font-medium transition-colors duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
        "disabled:pointer-events-none disabled:opacity-60",
        phase === "sent"
          ? "border-primary/30 bg-primary/10 text-primary"
          : "border-primary bg-primary text-primary-foreground hover:bg-primary/90",
        className,
      )}
      {...rest}
    >
      <span className="relative inline-flex size-4 shrink-0">
        {flights > 0 && !reduceMotion && (
          <svg
            key={flights}
            viewBox="0 0 40 40"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 size-10 -translate-x-1/2 -translate-y-1/2 overflow-visible"
          >
            <motion.path
              d="M14 26 Q 22 22 40 4"
              initial={{ pathLength: 0, pathOffset: 0, opacity: 0.5 }}
              animate={{ pathLength: [0, 1, 1], pathOffset: [0, 0, 1], opacity: [0.5, 0.5, 0] }}
              transition={TRAIL}
            />
          </svg>
        )}
        <AnimatePresence initial={false}>
          {phase === "idle" ? (
            <motion.svg
              key="plane"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="absolute inset-0 size-4"
              initial={reduceMotion ? { opacity: 0 } : { x: -18, y: 18, opacity: 0 }}
              animate={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
              exit={
                reduceMotion
                  ? { opacity: 0, transition: EXIT }
                  : { x: [0, -2, 30], y: [0, 2, -30], rotate: [0, -12, 0], opacity: [1, 1, 0], transition: LAUNCH }
              }
              transition={reduceMotion ? FADE : { type: "spring", stiffness: 420, damping: 30, opacity: FADE }}
            >
              <path d="M21 3L10.5 13.5" />
              <path d="M21 3l-6.5 18-4-7.5L3 9.5 21 3z" />
            </motion.svg>
          ) : phase === "sending" ? (
            <motion.span
              key="dots"
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center gap-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: EXIT }}
              transition={{ ...FADE, delay: reduceMotion ? 0 : 0.32 }}
            >
              {DOTS.map(dot => (
                <motion.span
                  key={dot}
                  className="size-[3px] rounded-full bg-current"
                  animate={reduceMotion ? undefined : { y: [0, -3, 0] }}
                  transition={{ ...BOUNCE, delay: 0.32 + dot * 0.12 }}
                />
              ))}
            </motion.span>
          ) : (
            <motion.svg
              key="check"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="absolute inset-0 size-4"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? { opacity: 0, transition: EXIT } : { opacity: 0, scale: 0.6, transition: EXIT }}
              transition={reduceMotion ? FADE : { type: "spring", stiffness: 420, damping: 24, opacity: FADE }}
            >
              <motion.path
                d="M4.5 12.5l5 5L19.5 7"
                initial={{ pathLength: reduceMotion ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={reduceMotion ? { duration: 0 } : DRAW}
              />
            </motion.svg>
          )}
        </AnimatePresence>
      </span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={label}
          className="px-1.5"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={FADE}
        >
          {label}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
