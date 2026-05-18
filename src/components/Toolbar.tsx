import { useRef, useEffect } from 'react';

interface Props {
  total: number;
  selectedCount: number;
  onSelectAll: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
}

export default function Toolbar({ total, selectedCount, onSelectAll, onDuplicate, onDelete }: Props) {
  const checkboxRef = useRef<HTMLInputElement>(null);
  const allSelected = total > 0 && selectedCount === total;
  const someSelected = selectedCount > 0 && !allSelected;

  useEffect(() => {
    if (checkboxRef.current) {
      checkboxRef.current.indeterminate = someSelected;
    }
  }, [someSelected]);

  return (
    <div className="toolbar" role="toolbar" aria-label="Selection actions">
      <label className="toolbar-select-all">
        <input
          ref={checkboxRef}
          type="checkbox"
          checked={allSelected}
          onChange={onSelectAll}
          aria-label="Select all users"
        />
        <span>
          {selectedCount > 0 ? `${selectedCount} selected` : 'Select all'}
        </span>
      </label>

      <div className="toolbar-actions">
        <button
          onClick={onDuplicate}
          disabled={selectedCount === 0}
          className="btn-icon"
          aria-label="Duplicate selected"
          title="Duplicate"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="8" y="8" width="13" height="13" rx="2" />
            <path d="M3 16V5a2 2 0 0 1 2-2h11" />
          </svg>
        </button>
        <button
          onClick={onDelete}
          disabled={selectedCount === 0}
          className="btn-icon btn-icon--delete"
          aria-label="Delete selected"
          title="Delete"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
        </button>
      </div>
    </div>
  );
}
