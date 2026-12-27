import React from "react";
import { ANTON, BaslikBlok, Kamera, KaynakEtiketi, Not, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu,
  kelimeZamani, pop } from "../kutuphane";

// Sağ kağıt panelde: 9 deneme noktası, 513 rozeti
const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta, b = m.baslik!;
  const tDokuz = K(0, "nine"), tGerileme = K(0, "already had");
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [20, 30, 1780])} />
      <Panel a={eout(ilerle(t, 0.1, 0.6))} taraf="sag" genislik={1040} opak={0.97} />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
      <Not t={t} bas={K(0, "2025")} metin="POOLED ANALYSIS" x={1420} y={140} hiza="orta" boyut={30} agirlik={800} renk={RENK.altin} genislik={700} />
      <BaslikBlok t={t} bas={tDokuz} satirlar={b.satirlar} x={1420} y={260} boyut={130} hiza="orta" />
      {Array.from({ length: 9 }).map((_, i) => {
        const [sc, al] = pop(t, K(0, "randomized") + i * 0.12, 0.4);
        return (
          <div key={i} style={{ position: "absolute", left: 1420 - 9 * 36 + i * 72 + 8, top: 372, width: 56, height: 56,
            borderRadius: "50%", background: RENK.koyuYesil, color: "#fff", fontFamily: ANTON, fontSize: 30, display: "flex",
            alignItems: "center", justifyContent: "center", transform: `scale(${sc})`, opacity: al }}>{i + 1}</div>
        );
      })}
      <VurguRozet t={t} bas={K(0, "513")} vurgu={b.vurgu!} not={b.not} x={1420} y={490} boyut={170} genislik={640} />
      <Not t={t} bas={tGerileme} metin="Already some decline in memory or thinking" x={1420} y={820} hiza="orta" boyut={40}
        agirlik={800} genislik={640} />
    </>
  );
};

export default S25;
