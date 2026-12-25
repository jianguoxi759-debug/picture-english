import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Page } from '../components/Page.tsx'
import { TopBar } from '../components/TopBar.tsx'
import { words } from '../data/words.ts'
import { addCustomWords, NO_MEANING, useCustomWords } from '../lib/customWords.ts'
import { normalizeEnglish, parseBulkWords } from '../lib/parseBulkWords.ts'
import { useTitle } from '../lib/useTitle.ts'

type PreviewRow = {
  key: string
  en: string
  zh: string
  exists: boolean
}

export function BulkAddPage() {
  const navigate = useNavigate()
  const customWords = useCustomWords()
  const [text, setText] = useState('')
  const [rows, setRows] = useState<PreviewRow[] | null>(null)
  const previewRef = useRef<HTMLElement>(null)
  useTitle('批量添加单词 · 画面英语')

  useEffect(() => {
    if (rows) previewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [rows])

  const known = useMemo(() => {
    const set = new Set(words.map((word) => normalizeEnglish(word.en)))
    for (const word of customWords) set.add(normalizeEnglish(word.en))
    return set
  }, [customWords])

  const addable = rows?.filter((row) => !row.exists) ?? []

  function preview() {
    const parsed = parseBulkWords(text)
    const seen = new Set<string>()
    const next: PreviewRow[] = parsed.map((entry, index) => {
      const key = normalizeEnglish(entry.en)
      const exists = known.has(key) || seen.has(key)
      seen.add(key)
      return { key: `${key}-${index}`, en: entry.en, zh: entry.zh, exists }
    })
    setRows(next)
  }

  function addWords() {
    if (addable.length === 0) return
    addCustomWords(addable.map((row) => ({ en: row.en, zh: row.zh })))
    window.scrollTo({ top: 0 })
    navigate('/c/wordbook')
  }

  return (
    <Page className="pb-12">
      <TopBar backTo="/c/wordbook" backLabel="我的单词本" title="批量添加单词" />
      <p className="mt-3 text-[18px] leading-8 text-muted">
        一行一个，或用逗号分开。可以只写英语，也可以在后面写中文。
      </p>
      <label className="mt-4 block">
        <span className="sr-only">粘贴单词</span>
        <textarea
          value={text}
          onChange={(event) => {
            setText(event.target.value)
            setRows(null)
          }}
          placeholder={'nervous 紧张的\non behalf of：代表\nglory'}
          className="min-h-52 w-full rounded-2xl bg-card px-4 py-3 text-[18px] leading-8 ring-1 ring-line"
          autoComplete="off"
          spellCheck={false}
        />
      </label>
      <button
        type="button"
        className="tap mt-3 flex h-14 w-full items-center justify-center rounded-2xl bg-clay-deep text-[18px] font-semibold text-white disabled:opacity-50"
        onClick={preview}
        disabled={!text.trim()}
      >
        预览
      </button>

      {rows ? (
        <section ref={previewRef} className="mt-5">
          {rows.length === 0 ? (
            <p className="text-[18px] leading-8">没有认出英语单词。请一行写一个，或用逗号分开。</p>
          ) : (
            <>
              <p className="text-[18px] font-medium text-clay-deep">
                认出 {rows.length} 条 · 可添加 {addable.length} 个
              </p>
              <div className="mt-3 grid gap-3">
                {rows.map((row, index) => (
                  <article key={row.key} className="rounded-[24px] bg-card p-4 ring-1 ring-line">
                    <div className="flex items-start justify-between gap-3">
                      <div className="text-[22px] font-semibold" lang="en">
                        {row.en}
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-[15px] font-medium ${
                          row.exists ? 'bg-gold text-ink' : 'bg-sage-soft text-sage'
                        }`}
                      >
                        {row.exists ? '已存在' : '新词'}
                      </span>
                    </div>
                    {row.exists ? (
                      <p className="mt-2 text-[17px] leading-7 text-muted">已经在单词本里，这次先不加。</p>
                    ) : (
                      <label className="mt-3 block">
                        <span className="text-[16px] text-muted">中文释义</span>
                        <input
                          value={row.zh}
                          onChange={(event) => {
                            const zh = event.target.value
                            setRows((current) =>
                              current ? current.map((item, itemIndex) => (itemIndex === index ? { ...item, zh } : item)) : current,
                            )
                          }}
                          placeholder="可填写中文"
                          className="mt-1 h-12 w-full rounded-2xl bg-paper px-3 text-[18px] ring-1 ring-line"
                          autoComplete="off"
                        />
                        {!row.zh.trim() ? <p className="mt-1 text-[16px] text-muted">{NO_MEANING}</p> : null}
                      </label>
                    )}
                  </article>
                ))}
              </div>
              <button
                type="button"
                className="tap mt-4 flex h-14 w-full items-center justify-center rounded-2xl bg-clay-deep text-[18px] font-semibold text-white disabled:opacity-50"
                onClick={addWords}
                disabled={addable.length === 0}
              >
                添加 {addable.length} 个
              </button>
            </>
          )}
        </section>
      ) : null}

      {customWords.length > 0 ? (
        <Link to="/c/wordbook?group=11" className="mt-4 inline-flex h-12 items-center text-[18px] font-medium text-clay-deep">
          查看我添加的
        </Link>
      ) : null}
    </Page>
  )
}
