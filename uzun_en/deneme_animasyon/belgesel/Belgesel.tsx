// Yatay belgesel: durağan görsel (yavaş kamera hareketi) + canlı klip + bölüm yazısı. Çalışma kopyasında remotion/src altına konur; giriş: indexBelgesel.tsx
import React from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { INTER } from "./fontlar";
export type Cekim = { no: string; tur: "K" | "G"; k0: number; k1: number; hareket: string; bas?: number; hiz?: number; odak?: [number, number]; sol?: number; sag?: number };
export type BelgeselVeri = { fps: number; kare: number; cekimler: Cekim[]; yazilar: { k0: number; k1: number; ust?: string; ana: string }[]; bitis: number };
const Durgun: React.FC<{ c: Cekim }> = ({ c }) => {
  const f = useCurrentFrame(), n = Math.max(1, c.k1 - c.k0), q = interpolate(f, [0, n], [0, 1], { easing: Easing.inOut(Easing.sin), extrapolateRight: "clamp" });
  const git = 1.035 + 0.011 * (n / 24);   // hız çekim boyundan bağımsız kalsın
  const z = c.hareket === "içeri" ? 1.02 + (git - 1.02) * q : c.hareket === "dışarı" ? git - (git - 1.02) * q : 1.09;
  const yol = 0.06 * Math.min(1, n / 170) * (q - 0.5), x = c.hareket === "sağa" ? -yol : c.hareket === "sola" ? yol : 0, y = c.hareket === "yukarı" ? yol : 0;
  const [ox, oy] = c.odak ?? [50, 50];
  return <Img src={staticFile(`sahne/c${c.no}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", transformOrigin: `${ox}% ${oy}%`, transform: `translate(${x * 100}%, ${y * 100}%) scale(${z})` }} />;
};
const Yazi: React.FC<{ n: number; ust?: string; ana: string }> = ({ n, ust, ana }) => {
  const f = useCurrentFrame(), o = interpolate(f, [0, 14, n - 16, n], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ opacity: o, justifyContent: "flex-end", background: "linear-gradient(to top, rgba(10,7,4,.72) 0%, rgba(10,7,4,0) 42%)" }}>
      <div style={{ padding: "0 0 92px 110px", fontFamily: INTER, color: "#efe6da", transform: `translateX(${(1 - Math.min(1, f / 20)) * -14}px)` }}>
        {ust ? <div style={{ fontSize: 30, fontWeight: 500, color: "#e0a868", marginBottom: 10 }}>{ust}</div> : null}
        <div style={{ fontSize: ust ? 68 : 84, fontWeight: 700, lineHeight: 1.1 }}>{ana}</div>
      </div>
    </AbsoluteFill>
  );
};
export const Belgesel: React.FC<BelgeselVeri> = ({ cekimler, yazilar, bitis }) => {
  const f = useCurrentFrame();
  const kar = interpolate(f, [0, 18, bitis - 22, bitis], [1, 0, 0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {cekimler.map((c) => (
        <Sequence key={c.no} from={c.k0} durationInFrames={c.k1 - c.k0}>
          {c.tur === "K" ? <OffthreadVideo muted src={staticFile(`klip/c${c.no}.mp4`)} startFrom={c.bas ?? 3} playbackRate={c.hiz ?? 1} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <Durgun c={c} />}
        </Sequence>
      ))}
      {yazilar.map((y) => <Sequence key={y.k0} from={y.k0} durationInFrames={y.k1 - y.k0}><Yazi n={y.k1 - y.k0} ust={y.ust} ana={y.ana} /></Sequence>)}
      <AbsoluteFill style={{ backgroundColor: "#000", opacity: kar }} />
    </AbsoluteFill>
  );
};
