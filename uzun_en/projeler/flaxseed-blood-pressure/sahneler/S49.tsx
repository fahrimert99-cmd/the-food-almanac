// Sahne 49 — zamanlama kuralı: ilaçlardan ayrı al.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [24, 24, 1830])}>
        <Etiket t={t} bas={K(1, "gel")} capa={[850, 735]} konum={[1100, 870]} metin="FLAXSEED GEL" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "medicines")} capa={[890, 500]} konum={[1090, 660]} metin="MEDICINES" renk={RENK.mercan} />
      </Kamera>
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
      <BaslikBlok t={t} bas={K(0, "timing")} satirlar={m.baslik!.satirlar} x={1100} y={220} boyut={104} />
      <VurguRozet t={t} bas={K(1, "half")} vurgu="30–60 MIN" not="or more apart" x={1500} y={430} genislik={500} boyut={110} />
      {[["BEFORE", "before", 1440], ["OR AFTER", "after", 1740]].map(([metin, ifade, x]) => {
        const a = eout(ilerle(t, K(1, ifade as string), 0.4));
        return (
          <div key={metin} style={{ position: "absolute", left: (x as number) - 130, top: 680, width: 260, textAlign: "center", opacity: a,
            transform: `translateY(${(1 - a) * 12}px)`, background: RENK.lacivert, color: "#fff", borderRadius: 999,
            padding: "14px 0", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2 }}>{metin}</div>
        );
      })}
    </>
  );
};

export default S49;
