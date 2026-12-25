'use client';

import { useEffect, useRef, useState } from 'react';

export default function HtmlEditor({ value = '', onChange, placeholder = 'Write content...' }) {
  const editorRef = useRef(null);
  const [sourceMode, setSourceMode] = useState(false);

  useEffect(() => {
    if (!sourceMode && editorRef.current && editorRef.current.innerHTML !== (value || '')) {
      editorRef.current.innerHTML = value || '';
    }
  }, [value, sourceMode]);

  const exec = (cmd, arg = null) => {
    if (sourceMode) return;
    editorRef.current?.focus();
    document.execCommand(cmd, false, arg);
    if (onChange && editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const btnStyle = {
    padding: '4px 9px',
    fontSize: '12px',
    fontWeight: 600,
    border: '1px solid #d1d5db',
    borderRadius: '5px',
    background: '#fff',
    color: '#111827',
    cursor: 'pointer',
  };

  return (
    <div style={{ border: '1px solid #d1d5db', borderRadius: '8px', overflow: 'hidden', background: '#fff' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '6px',
          padding: '8px',
          background: '#f3f4f6',
          borderBottom: '1px solid #e5e7eb',
          alignItems: 'center',
        }}
      >
        {!sourceMode && (
          <>
            <button type="button" style={btnStyle} onClick={() => exec('bold')} title="Bold">B</button>
            <button type="button" style={{ ...btnStyle, fontStyle: 'italic' }} onClick={() => exec('italic')} title="Italic">I</button>
            <button type="button" style={{ ...btnStyle, textDecoration: 'underline' }} onClick={() => exec('underline')} title="Underline">U</button>
            <button type="button" style={btnStyle} onClick={() => exec('formatBlock', '<h2>')} title="Heading 2">H2</button>
            <button type="button" style={btnStyle} onClick={() => exec('formatBlock', '<h3>')} title="Heading 3">H3</button>
            <button type="button" style={btnStyle} onClick={() => exec('formatBlock', '<p>')} title="Paragraph">P</button>
            <button type="button" style={btnStyle} onClick={() => exec('insertUnorderedList')} title="Bullet List">• List</button>
            <button type="button" style={btnStyle} onClick={() => exec('insertOrderedList')} title="Numbered List">1. List</button>
            <button
              type="button"
              style={btnStyle}
              onClick={() => {
                const url = window.prompt('Enter link URL:');
                if (url) exec('createLink', url);
              }}
              title="Insert Link"
            >
              Link
            </button>
          </>
        )}
        <button
          type="button"
          style={{
            ...btnStyle,
            marginLeft: 'auto',
            background: sourceMode ? '#e31e24' : '#111827',
            color: '#fff',
            borderColor: 'transparent',
          }}
          onClick={() => setSourceMode((prev) => !prev)}
        >
          {sourceMode ? 'Visual Editor' : 'HTML Source'}
        </button>
      </div>

      {sourceMode ? (
        <textarea
          rows={6}
          value={value || ''}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          style={{
            width: '100%',
            border: 'none',
            padding: '12px',
            fontFamily: 'monospace',
            fontSize: '13px',
            outline: 'none',
            resize: 'vertical',
            boxSizing: 'border-box',
          }}
        />
      ) : (
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={(e) => onChange?.(e.currentTarget.innerHTML)}
          style={{
            minHeight: '130px',
            maxHeight: '320px',
            overflowY: 'auto',
            padding: '12px',
            fontSize: '14px',
            lineHeight: 1.6,
            outline: 'none',
          }}
        />
      )}
    </div>
  );
}
