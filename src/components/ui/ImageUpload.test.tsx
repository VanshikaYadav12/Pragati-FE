import { describe, it, expect, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ImageUpload from './ImageUpload'

const makeFile = (name: string, sizeKb: number, type = 'image/png') => {
  const blob = new Blob(['x'.repeat(sizeKb * 1024)], { type })
  return new File([blob], name, { type })
}

describe('ImageUpload', () => {
  it('accepts an image file and notifies via onChange', async () => {
    const onChange = vi.fn()
    render(<ImageUpload onChange={onChange} />)
    const input = screen
      .getByText(/click to upload/i)
      .closest('label')!
      .querySelector('input[type="file"]') as HTMLInputElement
    await userEvent.upload(input, makeFile('logo.png', 10))
    expect(onChange).toHaveBeenCalled()
    const lastCall = onChange.mock.calls.at(-1)?.[0] as File[]
    expect(lastCall).toHaveLength(1)
    expect(lastCall[0]!.name).toBe('logo.png')
  })

  it('rejects non-image files and surfaces an error', async () => {
    render(<ImageUpload />)
    const input = screen
      .getByText(/click to upload/i)
      .closest('label')!
      .querySelector('input[type="file"]') as HTMLInputElement
    // userEvent.upload honors the `accept` attribute and would strip
    // text files before they reach our handler. Use fireEvent so we
    // can exercise the validator's own rejection path.
    fireEvent.change(input, {
      target: { files: [makeFile('notes.txt', 1, 'text/plain')] },
    })
    expect(await screen.findByRole('alert')).toHaveTextContent(/not an image/i)
  })

  it('rejects oversized images', async () => {
    render(<ImageUpload maxSizeMb={1} />)
    const input = screen
      .getByText(/click to upload/i)
      .closest('label')!
      .querySelector('input[type="file"]') as HTMLInputElement
    await userEvent.upload(input, makeFile('huge.png', 2000))
    expect(await screen.findByRole('alert')).toHaveTextContent(/1 MB/)
  })

  it('removes a file when its remove button is clicked', async () => {
    const onChange = vi.fn()
    render(<ImageUpload onChange={onChange} />)
    const input = screen
      .getByText(/click to upload/i)
      .closest('label')!
      .querySelector('input[type="file"]') as HTMLInputElement
    await userEvent.upload(input, makeFile('logo.png', 10))

    const remove = await screen.findByRole('button', { name: /remove logo.png/i })
    await userEvent.click(remove)
    const lastCall = onChange.mock.calls.at(-1)?.[0] as File[]
    expect(lastCall).toHaveLength(0)
  })
})
