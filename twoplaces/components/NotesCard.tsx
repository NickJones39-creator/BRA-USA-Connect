'use client';

import { useState, useEffect } from 'react';

interface NotesCardProps {
  title: string;
  storageKey: string; // unique key for localStorage (e.g., 'notesA' or 'notesB')
}

export default function NotesCard({ title, storageKey }: NotesCardProps) {
  const [notes, setNotes] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // Load notes from localStorage
    const savedNotes = localStorage.getItem(storageKey);
    if (savedNotes) {
      setNotes(savedNotes);
    }
  }, [storageKey]);

  const handleSave = () => {
    setIsSaving(true);
    localStorage.setItem(storageKey, notes);
    
    // Brief feedback
    setTimeout(() => {
      setIsSaving(false);
      setIsEditing(false);
    }, 300);
  };

  const handleCancel = () => {
    // Reload from localStorage
    const savedNotes = localStorage.getItem(storageKey);
    setNotes(savedNotes || '');
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Allow Ctrl/Cmd + Enter to save
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && !isSaving) {
      e.preventDefault();
      handleSave();
    }
  };

  return (
    <div className="backdrop-blur bg-white/10 border border-white/10 rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-3">
        <h3 id={`${storageKey}-title`} className="text-lg font-semibold">
          {title}
        </h3>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="text-sm opacity-80 hover:opacity-100 font-medium"
            aria-label={`Edit notes for ${title}`}
          >
            Edit
          </button>
        )}
      </div>

      {isEditing ? (
        <div className="space-y-3">
          <textarea
            id={`${storageKey}-textarea`}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Add notes about this location..."
            className="w-full px-3 py-2 border border-white/20 rounded-lg focus:ring-2 focus:ring-white/30 focus:border-transparent bg-white/10 backdrop-blur resize-none"
            rows={6}
            autoFocus
            aria-labelledby={`${storageKey}-title`}
            aria-describedby={`${storageKey}-help`}
          />
          <p id={`${storageKey}-help`} className="text-xs opacity-70">
            Press Ctrl+Enter (Cmd+Enter on Mac) to save quickly
          </p>
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex-1 bg-white/20 hover:bg-white/30 disabled:bg-white/10 font-medium py-2 px-4 rounded-lg transition-colors text-sm"
              aria-label={`Save notes for ${title}`}
            >
              {isSaving ? 'Saving...' : 'Save'}
            </button>
            <button
              onClick={handleCancel}
              className="flex-1 bg-white/10 hover:bg-white/20 font-medium py-2 px-4 rounded-lg transition-colors text-sm"
              aria-label={`Cancel editing notes for ${title}`}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="opacity-80 whitespace-pre-wrap text-sm min-h-[6rem]">
          {notes || (
            <span className="italic opacity-60">
              No notes yet. Click Edit to add some.
            </span>
          )}
        </div>
      )}
    </div>
  );
}

