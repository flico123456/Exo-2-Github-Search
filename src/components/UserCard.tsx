import type { DisplayUser } from '../types/github';

interface Props {
  user: DisplayUser;
  editMode: boolean;
  selected: boolean;
  onToggle: () => void;
}

export default function UserCard({ user, editMode, selected, onToggle }: Props) {
  return (
    <li className={`user-card${selected ? ' user-card--selected' : ''}`}>
      {editMode && (
        <input
          type="checkbox"
          checked={selected}
          onChange={onToggle}
          aria-label={`Select ${user.login}`}
          className="card-checkbox"
        />
      )}
      <div
        className="card-body"
        onClick={editMode ? onToggle : undefined}
        style={editMode ? { cursor: 'pointer' } : undefined}
      >
        <img
          src={user.avatar_url}
          alt=""
          className="card-avatar"
          loading="lazy"
          width={72}
          height={72}
        />
        <span className="card-id">#{user.id}</span>
        <span className="card-login">{user.login}</span>
      </div>
      <a
        href={user.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="card-view-profile"
        onClick={e => editMode && e.preventDefault()}
      >
        View profile
      </a>
    </li>
  );
}
