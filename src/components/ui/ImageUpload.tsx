import { useCallback, useEffect, useId, useState } from 'react'
import Icon from './Icon'
import { cx } from '../../lib/cx'

const formatSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

type UploadedFile = {
  id: string
  file: File
  preview: string
}

type ImageUploadProps = {
  label?: string
  hint?: string
  accept?: string
  multiple?: boolean
  maxSizeMb?: number
  maxFiles?: number
  className?: string
  onChange?: (files: File[]) => void
}

export default function ImageUpload({
  label = 'Upload Brand Assets',
  hint = 'PNG, JPG, SVG or WEBP — up to 5 MB each',
  accept = 'image/*',
  multiple = true,
  maxSizeMb = 5,
  maxFiles = 8,
  className = '',
  onChange,
}: ImageUploadProps) {
  const inputId = useId()
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    return () => {
      files.forEach((f) => URL.revokeObjectURL(f.preview))
    }
  }, [files])

  const addFiles = useCallback(
    (incoming: FileList | File[] | null | undefined) => {
      const list = incoming ? Array.from(incoming) : []
      if (!list.length) return

      const accepted: UploadedFile[] = []
      const rejected: string[] = []

      for (const file of list) {
        if (!file.type.startsWith('image/')) {
          rejected.push(`${file.name} (not an image)`)
          continue
        }
        if (file.size > maxSizeMb * 1024 * 1024) {
          rejected.push(`${file.name} (>${maxSizeMb} MB)`)
          continue
        }
        accepted.push({
          id: `${file.name}-${file.size}-${file.lastModified}-${Math.random()
            .toString(36)
            .slice(2, 7)}`,
          file,
          preview: URL.createObjectURL(file),
        })
      }

      setFiles((prev) => {
        const next = multiple ? [...prev, ...accepted] : accepted.slice(0, 1)
        const trimmed = next.slice(0, maxFiles)
        const overflow = next.slice(maxFiles)
        overflow.forEach((f) => URL.revokeObjectURL(f.preview))
        onChange?.(trimmed.map((f) => f.file))
        return trimmed
      })

      setError(rejected.length ? `Skipped: ${rejected.join(', ')}` : '')
    },
    [maxSizeMb, maxFiles, multiple, onChange],
  )

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault()
    setIsDragging(false)
    addFiles(e.dataTransfer.files)
  }

  const handleRemove = (id: string) => {
    setFiles((prev) => {
      const removed = prev.find((f) => f.id === id)
      if (removed) URL.revokeObjectURL(removed.preview)
      const next = prev.filter((f) => f.id !== id)
      onChange?.(next.map((f) => f.file))
      return next
    })
  }

  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-ink-700/70">
        {label}
      </span>

      <label
        htmlFor={inputId}
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragging(true)
        }}
        onDragEnter={(e) => {
          e.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={cx(
          'group relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed bg-white px-4 py-7 text-center transition-colors',
          isDragging
            ? 'border-brand-300 bg-brand-50/60'
            : 'border-brand-100 hover:border-brand-200 hover:bg-brand-50/40',
        )}
      >
        <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-50 text-brand-700">
          <Icon name="upload" className="h-5 w-5" />
        </span>
        <p className="text-sm text-ink-900">
          <span className="font-semibold text-brand-700">Click to upload</span>{' '}
          <span className="text-ink-700/70">or drag and drop</span>
        </p>
        <p className="text-[12px] text-ink-700/55">{hint}</p>

        <input
          id={inputId}
          type="file"
          accept={accept}
          multiple={multiple}
          className="sr-only"
          onChange={(e) => {
            addFiles(e.target.files)
            e.target.value = ''
          }}
        />
      </label>

      {error && (
        <p className="text-[12px] text-red-600/90" role="alert">
          {error}
        </p>
      )}

      {files.length > 0 && (
        <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {files.map((f) => (
            <li
              key={f.id}
              className="group relative overflow-hidden rounded-md border border-brand-100 bg-cream-50"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={f.preview}
                  alt={f.file.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-2 py-1.5">
                <span
                  className="truncate text-[11px] text-ink-700/75"
                  title={f.file.name}
                >
                  {f.file.name}
                </span>
                <span className="shrink-0 text-[10px] text-ink-700/50">
                  {formatSize(f.file.size)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleRemove(f.id)}
                aria-label={`Remove ${f.file.name}`}
                className="absolute top-1.5 right-1.5 grid h-6 w-6 place-items-center rounded-full bg-ink-900/70 text-cream-50 opacity-0 transition-opacity hover:bg-ink-900 focus:opacity-100 group-hover:opacity-100"
              >
                <Icon name="close" className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
