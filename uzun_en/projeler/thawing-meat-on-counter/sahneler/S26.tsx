// Sahne 26 — CDC: 65 yaş ve üstü daha yüksek riskte.
import React from "react";
import { BaslikBlok, INTER, Kamera, eout, ilerle, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 10, 1800])} />
      {/* kaynak hapı sağ altta: sol üstte adamın başını kapatıyordu */}
      <div style={{ position: "absolute", left: 1540, top: 850, transform: "translateX(-50%)", opacity: eout(ilerle(t, K(0, "CDC"), 0.5)),
        display: "flex", alignItems: "center", gap: 14, background: RENK.lacivert, borderRadius: 999, padding: "12px 28px 12px 20px",
        color: "#fff", fontFamily: INTER, fontWeight: 800, fontSize: 26, whiteSpace: "nowrap" }}>
        <span style={{ width: 14, height: 14, borderRadius: "50%", background: RENK.altin }} />{s.meta.etiket}
      </div>
      <VurguRozet t={t} bas={K(0, "65")} vurgu={b.vurgu!} not="adults 65 and older" x={1500} y={150} genislik={440} boyut={130} />
      <BaslikBlok t={t} bas={K(0, "higher risk")} satirlar={b.satirlar} x={1500} y={450} boyut={104} hiza="orta" />
      <Not t={t} bas={K(1, "immune system")} metin="Immune system and organs, with age:" x={1540} y={560} hiza="orta" genislik={700}
        agirlik={800} />
      <Liste t={t} x={1290} y={640} aralik={100} boyut={36} genislik={600} isaret="nokta" ogeler={[
        { bas: K(1, "recognize"), metin: "Recognize germs less well", renk: RENK.mercan },
        { bas: K(1, "clear"), metin: "Clear germs less well", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S26;
