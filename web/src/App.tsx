import ElectricLogo from "@/components/ElectricLogo";
import ThreeDMarqueeDemo from "@/components/3d-marquee-demo";

export default function App() {
  return (
    <main className="min-h-screen bg-neutral-950 px-4 py-6 text-neutral-100">
      <section className="mx-auto max-w-5xl">
        <p className="text-center text-xs tracking-[0.3em] text-amber-300/80 uppercase">
          Bozza di proposta · logo di esempio
        </p>
        <div className="relative h-[70vh] min-h-[360px] w-full">
          <img
            src="/cesar-logo.png"
            alt="Cesar Barber Shop"
            className="absolute inset-0 m-auto h-[80%] w-[80%] object-contain"
          />
          <ElectricLogo
            src="/cesar-logo.png"
            color="#dbe8ff"
            glowColor="#ff2d2d"
            scale={0.8}
            fill={0}
            glow={0.45}
            theme="dark"
            className="absolute inset-0 mix-blend-screen"
          />
        </div>
      </section>
      <ThreeDMarqueeDemo />
    </main>
  );
}
