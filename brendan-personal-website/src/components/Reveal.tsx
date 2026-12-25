import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";

interface Props extends HTMLAttributes<HTMLElement> {
  as?: "div" | "header" | "section" | "li";
  index?: number;
  children?: ReactNode;
}

// Cascade reveal wrapper: fades children up on first viewport entry.
// index staggers siblings by --reveal-stagger (50ms) steps.
export default function Reveal({
  as: Tag = "div",
  index = 0,
  className = "",
  style,
  children,
  ...rest
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  // a callback ref taking HTMLElement fits every tag `as` allows
  const setRef = useCallback((node: HTMLElement | null) => {
    ref.current = node;
  }, []);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown]);

  const classes = `reveal${shown ? " is-in" : ""}${className ? ` ${className}` : ""}`;
  const revealStyle: CSSProperties & { "--reveal-i": number } = {
    "--reveal-i": index,
    ...style,
  };
  return (
    <Tag ref={setRef} className={classes} style={revealStyle} {...rest}>
      {children}
    </Tag>
  );
}
