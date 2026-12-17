'use client';

import { useEffect, useState } from 'react';

const storageKey = 'ocasio-event-planning-checklist';
const items = [
  { id: 'basics', label: 'Write down the date, location and guest range' },
  { id: 'budget', label: 'Set a spending limit and choose two priorities' },
  { id: 'venue', label: 'Ask the venue about access and outside suppliers' },
  { id: 'scope', label: 'Confirm each vendor’s scope and terms in writing' },
  { id: 'run-sheet', label: 'Share the event-day run sheet' },
];

export function Checklist() {
  const [checked, setChecked] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
      if (Array.isArray(stored)) {
        setChecked(items.filter(item => stored.includes(item.id)).map(item => item.id));
      }
    } catch {
      // The checklist can still be used when storage is unavailable.
    }
  }, []);

  function update(next: string[]) {
    setChecked(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Keep selections available for the current visit.
    }
  }

  return (
    <fieldset className="planning-checklist">
      <legend>Your planning checklist</legend>
      <p>Tick off your tasks as you go. Checks are saved in this browser when storage is available.</p>
      <ul>
        {items.map(item => (
          <li key={item.id}>
            <label>
              <input
                type="checkbox"
                checked={checked.includes(item.id)}
                onChange={event => update(event.target.checked ? [...checked, item.id] : checked.filter(id => id !== item.id))}
              />
              {item.label}
            </label>
          </li>
        ))}
      </ul>
      <p className="checklist-progress" aria-live="polite">{checked.length} of {items.length} done</p>
    </fieldset>
  );
}
