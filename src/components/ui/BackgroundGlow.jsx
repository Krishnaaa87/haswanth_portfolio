export default function BackgroundGlow() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_60%,transparent_100%)]" />
      <div className="animate-blob absolute -left-32 top-[-10%] h-[28rem] w-[28rem] rounded-full bg-emerald-600/20 blur-[120px]" />
      <div className="animate-blob absolute right-[-10%] top-[20%] h-[24rem] w-[24rem] rounded-full bg-indigo-600/15 blur-[120px] [animation-delay:4s]" />
      <div className="animate-blob absolute bottom-[-10%] left-[20%] h-[26rem] w-[26rem] rounded-full bg-teal-500/10 blur-[120px] [animation-delay:8s]" />
    </div>
  );
}
