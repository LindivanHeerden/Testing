export function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-[390px] h-[844px] rounded-[54px] bg-paper shadow-2xl ring-1 ring-black/5 overflow-hidden">
      <div className="absolute top-2 left-1/2 -translate-x-1/2 h-7 w-32 bg-black rounded-full z-20" />
      <div className="absolute inset-0 overflow-y-auto pt-10">{children}</div>
    </div>
  );
}
