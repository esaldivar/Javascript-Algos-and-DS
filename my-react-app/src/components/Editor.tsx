import React, { useState, useEffect, useRef } from 'react'
import EditorMonaco, { OnChange, OnMount } from '@monaco-editor/react'

/**
 * Simple code editor component used by the Algorithms page.
 * Props are optional so it can be used as an uncontrolled editor too.
 */
export default function Editor(props: {
  value?: string
  onChange?: (v: string) => void
  title?: string
  height?: number
  onRun?: () => void
  defaultLanguage?: 'javascript' | 'typescript' | 'csharp' | 'python'
  templates?: Partial<Record<'javascript' | 'typescript' | 'csharp' | 'python', string>>
}) {
  const { value, onChange, title = 'Editor', height = 320, onRun, defaultLanguage = 'javascript', templates } = props
  const [internal, setInternal] = useState<string>(value ?? '')
  const monacoRef = useRef<any>(null)
  const [language, setLanguage] = useState<string>(defaultLanguage)

  const defaultTemplates: Record<string, string> = {
    javascript: `function solve(input) {\n  // write your solution here\n  return input\n}\n`,
    typescript: `export function solve(input: any): any {\n  // write your solution here\n  return input\n}\n`,
    csharp: `using System;\npublic static class Solution {\n  public static object Solve(object input) {\n    // write your solution here\n    return input;\n  }\n}\n`,
    python: `def solve(input):\n    # write your solution here\n    return input\n`,
  }

  useEffect(() => {
    if (typeof value === 'string') setInternal(value)
  }, [value])

  // when language changes, clear the editor and insert the language-specific template
  useEffect(() => {
    const langKey = language as 'javascript' | 'typescript' | 'csharp' | 'python'
    const tpl = (templates && templates[langKey]) ?? defaultTemplates[langKey] ?? ''
    setInternal(tpl)
    if (onChange) onChange(tpl)
    // focus the monaco editor if available
    try {
      const editor = monacoRef.current?.editor
      if (editor && typeof editor.focus === 'function') editor.focus()
    } catch {}
  }, [language])

  const handleChange = (v: string) => {
    if (onChange) onChange(v)
    setInternal(v)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(internal)
      // small visual acknowledgment could be added
    } catch {
      // ignore copy errors
    }
  }

  const handleClear = () => {
    handleChange('')
  }

  return (
    <div className="alg-editor" style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0 }}>{title}</h3>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <select value={language} onChange={(e) => setLanguage(e.target.value)} aria-label="Language selector">
            <option value="javascript">JavaScript</option>
            <option value="typescript">TypeScript</option>
            <option value="csharp">C#</option>
            <option value="python">Python</option>
          </select>
          <button onClick={() => onRun && onRun()}>Run</button>
          <button onClick={handleCopy}>Copy</button>
          <button onClick={handleClear}>Clear</button>
        </div>
      </div>

      <div style={{ marginTop: 8 }}>
        <EditorMonaco
          height={height}
          language={language}
          value={internal}
          onChange={(v) => handleChange(v ?? '')}
          theme="vs-dark"
          onMount={(editor, monaco) => {
            monacoRef.current = { editor, monaco }
          }}
          options={{ minimap: { enabled: false }, fontSize: 13, automaticLayout: true }}
        />
      </div>
    </div>
  )
}