import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';

export function SearchForm({ className = '' }: { className?: string }) {
  const navigate = useNavigate();
  const [text, setText] = useState('');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (text.trim()) navigate(`/search?text=${encodeURIComponent(text.trim())}`);
  };

  return (
    <form role="search" onSubmit={submit} className={className}>
      <input
        type="search"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Поиск по сайту"
        aria-label="Поиск по сайту"
        className="w-full rounded-md border border-line bg-white px-3 py-1.5 text-[0.8125rem] text-ink focus:outline-none focus:ring-2 focus:ring-accent"
      />
    </form>
  );
}
