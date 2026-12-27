import React from "react";
import { Kamera, KaynakEtiketi, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// Kadran rakamları bozuk: her biri krem lekeyle kapatılır
const RAKAM: [number, number][] = [[473, 487], [547, 407], [655, 403], [717, 427], [782, 467], [825, 577], [760, 675], [697, 698], [617, 695], [525, 648]];

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  const t2 = K(1, "So the");
  const og = [
    { bas: K(0, "Working"), metin: "WORKING MEMORY" },
    { bas: K(0, "recognition"), metin: "RECOGNITION MEMORY" },
    { bas: K(0, "processing speed"), metin: "PROCESSING SPEED" },
    { bas: K(0, "visual"), metin: "VISUAL LEARNING" },
  ].map((o) => ({ ...o, renk: RENK.mercan, bitis: t2 - 0.2 }));
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [20, 14, 1830])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <radialGradient id="kadran28">
              <stop offset="0" stopColor="#cfd1c0" />
              <stop offset="0.7" stopColor="#cfd1c0" />
              <stop offset="1" stopColor="#cfd1c0" stopOpacity="0" />
            </radialGradient>
          </defs>
          {RAKAM.map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={16} ry={16} fill="url(#kadran28)" />)}
        </svg>
      </Kamera>
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
      <Liste t={t} x={1140} y={170} aralik={70} boyut={36} isaret="carpi" genislik={740} ogeler={og} />
      <Not t={t} bas={K(0, "no clear")} metin="No clear improvement" x={1140} y={108} boyut={34} agirlik={800} renk={RENK.mercan} bitis={t2 - 0.2} />
      <VurguRozet t={t} bas={K(1, "faster processing")} vurgu="1 TRIAL" not="saw faster processing" x={1220} y={170} genislik={390}
        renk={RENK.yesil} />
      <VurguRozet t={t} bas={K(1, "pooled")} vurgu="POOLED" not="it did not show up" x={1660} y={170} genislik={390} renk={RENK.mercan}
        boyut={104} />
    </>
  );
};

export default S28;
