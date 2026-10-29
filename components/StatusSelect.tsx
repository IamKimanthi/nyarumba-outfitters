"use client";

type Props = {
  label: string;
  value: string;
  options: [string, string][];
  onChange: (value: string) => void;
};

export default function StatusSelect({
  label,
  value,
  options,
  onChange,
}: Props) {
  return (
    <label className="block text-xs text-muted">
      {label}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-gold/30 bg-ink px-3 py-2 text-sm text-ivory scheme-dark"
      >
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  );
}
