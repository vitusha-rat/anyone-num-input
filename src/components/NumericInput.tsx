import { useRef, useEffect } from "react";
import { NumericFormat, type NumberFormatValues } from "react-number-format";

interface NumericInputProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  onFocusChange?: (focused: boolean) => void;
  placeholder?: string;
}

export function NumericInput({
  id,
  value,
  onChange,
  onFocusChange,
  placeholder,
}: NumericInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);

  const formattedValue = value
    ? new Intl.NumberFormat("ru-RU").format(parseInt(value, 10))
    : "";

  useEffect(() => {
    if (!inputRef.current || !measureRef.current) return;

    const textWidth = measureRef.current.offsetWidth;
    const minWidth = 72;

    inputRef.current.style.width = `${Math.max(minWidth, textWidth)}px`;
  }, [formattedValue, placeholder]);

  const handleValueChange = (values: NumberFormatValues) => {
    onChange(values.value);
  };

  return (
    <div className="relative inline-block max-w-full">
      <NumericFormat
        getInputRef={inputRef}
        id={id}
        value={value}
        onValueChange={handleValueChange}
        thousandSeparator=" "
        allowNegative={false}
        allowLeadingZeros={false}
        placeholder={placeholder}
        className="hover:border-brand/50 focus:border-brand h-8 min-w-[72px] rounded border border-gray-300 px-2 text-base transition-colors outline-none"
        onFocus={() => onFocusChange?.(true)}
        onBlur={() => onFocusChange?.(false)}
      />
      <span
        ref={measureRef}
        className="invisible absolute px-2 text-base whitespace-pre"
      >
        {formattedValue || placeholder}
      </span>
    </div>
  );
}
