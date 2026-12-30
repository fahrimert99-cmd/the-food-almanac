// Sahne 25 — PROT-AGE: 65 yaş üstü için günlük protein aralığı.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const aK = eout(ilerle(t, K(0, "PROT-AGE"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        <Etiket t={t} bas={K(0, "protein")} capa={[890, 545]} renk={RENK.yesil} konum={[1010, 860]} metin="PROTEIN FOODS" />
      </Kamera>
      {/* kaynak sağda: sol üstte terazinin tepesi var */}
      <div style={{ position: "absolute", right: 60, top: 120, opacity: aK, display: "flex", alignItems: "center", gap: 14,
        background: RENK.lacivert, borderRadius: 999, padding: "12px 28px 12px 20px", color: "#fff", fontFamily: INTER, fontWeight: 800, fontSize: 24 }}>
        <span style={{ width: 14, height: 14, borderRadius: "50%", background: RENK.altin }} />{s.meta.etiket}
      </div>
      <Not t={t} bas={K(0, "international expert panel")} metin="INTERNATIONAL EXPERT PANEL" x={1500} y={220} boyut={32} hiza="orta" genislik={760} agirlik={800} />
      <Baslik t={t} bas={K(0, "PROT-AGE")} metin="PROT-AGE" x={1500} y={320} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "over 65")} metin={b.satirlar[0]} x={1500} y={450} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "1.0")} vurgu={b.vurgu!} not={b.not} x={1500} y={540} boyut={140} genislik={600} />
      <Not t={t} bas={K(0, "of body weight")} metin="of body weight" x={1500} y={800} boyut={36} hiza="orta" genislik={600} />
    </>
  );
};

export default S25;
