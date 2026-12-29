// Sahne 34 — derleme: yalnızca 7 deneme, 6–12 hafta.
import React from "react";
import { BaslikBlok, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, ANTON, INTER, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const t2 = K(1, "six to twelve weeks");
  const [sc, al] = pop(t, t2, 0.55);
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1810])}>
        {/* kapaktaki karalama izleri */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={137} cy={355} rx={24} ry={16} fill="#F3EEDF" />
          <ellipse cx={503} cy={741} rx={30} ry={17} fill="#F3EEDF" />
        </svg>
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "A 2026 review")} satirlar={b.satirlar} x={1420} y={240} boyut={108} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "only seven")} vurgu={b.vurgu!} not={b.not} x={1420} y={460} genislik={460} boyut={150} />
      <div style={{ position: "absolute", left: 1420, top: 800, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "10px 36px", display: "flex", alignItems: "center", gap: 18 }}>
        <span style={{ fontFamily: ANTON, fontSize: 64, color: "#E8C572" }}>6–12</span>
        <span style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2 }}>WEEKS LONG</span>
      </div>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S34;
