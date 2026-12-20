type TimeRangeProps = {
  open: string
  close: string
}

/** "06:00h–22:00h" com o `h` sempre minúsculo, mesmo dentro de caixa alta. */
export function TimeRange({ open, close }: TimeRangeProps) {
  return (
    <span className="tabular-nums">
      {open}
      <span className="normal-case">h</span>–{close}
      <span className="normal-case">h</span>
    </span>
  )
}
