import { createRoot } from "react-dom/client";
import ElectricLogo from "@/components/ElectricLogo";

declare global {
  interface Window {
    __LOGO__?: string;
  }
}

function LogoHero({ src }: { src: string }) {
  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <img
        src={src}
        alt="Cesar Barber Shop"
        style={{
          position: "absolute",
          inset: 0,
          margin: "auto",
          width: "82%",
          height: "82%",
          objectFit: "contain",
        }}
      />
      <ElectricLogo
        src={src}
        color="#dbe8ff"
        glowColor="#ff2d2d"
        scale={0.82}
        fill={0}
        glow={0.45}
        theme="dark"
        style={{ position: "absolute", inset: 0, mixBlendMode: "screen" }}
      />
    </div>
  );
}

const el = document.getElementById("logo-root");
if (el && window.__LOGO__) createRoot(el).render(<LogoHero src={window.__LOGO__} />);
