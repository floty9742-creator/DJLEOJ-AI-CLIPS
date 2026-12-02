import ElectricLogo from "@/components/ElectricLogo";
import ThreeDMarqueeDemo from "@/components/3d-marquee-demo";

export default function App() {
  return (
    <main className="min-h-screen bg-neutral-950 px-4 py-6 text-neutral-100">
      <section className="mx-auto max-w-5xl">
        <p className="text-center text-xs tracking-[0.3em] text-amber-300/80 uppercase">
          Bozza di proposta · logo di esempio
        </p>
        <div className="h-[70vh] min-h-[360px] w-full">
          <ElectricLogo
            src="/cesar-logo.jpg"
            color="#ffe6b0"
            glowColor="#ff3b2f"
            scale={0.8}
            fill={0.15}
            theme="dark"
          />
        </div>
      </section>
      <ThreeDMarqueeDemo />
    </main>
  );
}
