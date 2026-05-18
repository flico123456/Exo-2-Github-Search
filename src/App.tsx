import { useState, useEffect } from 'react';
import { useDebounce } from './hooks/useDebounce';
import { useGithubSearch } from './hooks/useGithubSearch';
import type { DisplayUser } from './types/github';
import SearchInput from './components/SearchInput';
import Toolbar from './components/Toolbar';
import UserCard from './components/UserCard';
import './App.css';

export default function App() {
  const [query, setQuery] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [items, setItems] = useState<DisplayUser[]>([]);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const debouncedQuery = useDebounce(query, 400);
  const { users, loading, error } = useGithubSearch(debouncedQuery);

  useEffect(() => {
    setItems(users.map(u => ({ ...u, uid: crypto.randomUUID() })));
    setSelected(new Set());
  }, [users]);

  const toggleSelect = (uid: string) => {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(uid) ? next.delete(uid) : next.add(uid);
      return next;
    });
  };

  const toggleSelectAll = () => {
    setSelected(prev =>
      prev.size === items.length ? new Set() : new Set(items.map(i => i.uid)),
    );
  };

  const handleDuplicate = () => {
    const copies = items
      .filter(i => selected.has(i.uid))
      .map(i => ({ ...i, uid: crypto.randomUUID() }));
    setItems(prev => [...prev, ...copies]);
    setSelected(new Set());
  };

  const handleDelete = () => {
    setItems(prev => prev.filter(i => !selected.has(i.uid)));
    setSelected(new Set());
  };

  const isEmpty = !loading && !error && debouncedQuery.trim() && items.length === 0;

  return (
    <>
      <header className="app-header">
        <h1 className="app-title">Github Search</h1>
        <button
          className={`edit-toggle${editMode ? ' edit-toggle--active' : ''}`}
          onClick={() => setEditMode(e => !e)}
          aria-pressed={editMode}
        >
          {editMode ? 'Done' : 'Edit'}
        </button>
      </header>

      <div className="app-body">
        <div className="search-row">
          <SearchInput value={query} onChange={setQuery} />
        </div>

        {editMode && items.length > 0 && (
          <Toolbar
            total={items.length}
            selectedCount={selected.size}
            onSelectAll={toggleSelectAll}
            onDuplicate={handleDuplicate}
            onDelete={handleDelete}
          />
        )}

        <main>
          {loading && <p className="status" role="status">Searching…</p>}
          {error && <p className="status status--error" role="alert">{error}</p>}
          {isEmpty && (
            <p className="status">Aucun utilisateur trouvé pour &ldquo;{debouncedQuery}&rdquo;.</p>
          )}

          <ul className="user-grid" aria-label="Search results">
            {items.map(user => (
              <UserCard
                key={user.uid}
                user={user}
                editMode={editMode}
                selected={selected.has(user.uid)}
                onToggle={() => toggleSelect(user.uid)}
              />
            ))}
          </ul>
        </main>
      </div>
    </>
  );
}
