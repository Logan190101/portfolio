type BrowserFrameProps = {
  url: string;
  bar: string;
  barText: string;
  urlBg: string;
  className?: string;
  children: React.ReactNode;
};

// Khung cửa sổ trình duyệt bao quanh mỗi hình giao diện.
export function BrowserFrame({ url, bar, barText, urlBg, className = "", children }: BrowserFrameProps) {
  return (
    <div
      aria-hidden="true"
      className={`flex aspect-[16/10] flex-col overflow-hidden rounded-[14px] text-[12px] shadow-[0_30px_70px_rgba(59,0,8,0.45)] ${className}`}
    >
      <div className="flex h-[30px] shrink-0 items-center gap-1.5 px-3" style={{ background: bar }}>
        <span className="size-[9px] rounded-full bg-[#FF5F57]" />
        <span className="size-[9px] rounded-full bg-[#FEBC2E]" />
        <span className="size-[9px] rounded-full bg-[#28C840]" />
        <span className="ml-3.5 truncate rounded-md px-3 py-[3px] text-[11px]" style={{ background: urlBg, color: barText }}>
          {url}
        </span>
      </div>
      <div className="flex min-h-0 flex-1">{children}</div>
    </div>
  );
}
