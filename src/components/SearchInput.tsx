interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchInput({ value, onChange }: Props) {
  return (
    <div className="search-wrapper">
      <svg className="search-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
      </svg>
      <input
        type="search"
        placeholder="Search GitHub users…"
        value={value}
        onChange={e => onChange(e.target.value)}
        autoFocus
        autoComplete="off"
        aria-label="Search GitHub users"
        className="search-input"
      />
    </div>
  );
}
