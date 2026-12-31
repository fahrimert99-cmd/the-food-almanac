import React from "react";
import { Baslik, Etiket, INTER, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Adım numarası hapı
const Adim: React.FC<{ t: number; bas: number; metin: string; x: number; y: number }> = ({ t, bas, metin, x, y }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `scale(${sc})`, transformOrigin: "0% 50%",
      background: RENK.altin, color: "#fff", borderRadius: 999, padding: "8px 24px", fontFamily: INTER, fontWeight: 800,
      fontSize: 28, letterSpacing: 4 }}>{metin}</div>
  );
};

// Sahne 44: suyu dök, taze su ekle, kapakla pişir
const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1780])}>
        <Etiket t={t} bas={K(1, "water")} capa={[920, 765]} konum={[930, 540]} metin="DRAINED WATER" renk={RENK.lacivert} />
      </Kamera>
      <Adim t={t} bas={K(0, "Two")} metin="STEP 2" x={1200} y={130} />
      <Baslik t={t} bas={K(1, "Drain")} metin="DRAIN, THEN" x={1196} y={260} boyut={104} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "cook")} metin="SIMMER" x={1196} y={376} boyut={104} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(2, "two cups")} vurgu="2 CUPS" not="fresh water per cup of rice" x={1430} y={460} genislik={460} />
      <Liste t={t} x={1210} y={680} aralik={84} boyut={36} isaret="onay" genislik={620} ogeler={[
        { bas: K(2, "cover"), metin: "Cover" },
        { bas: K(2, "low to medium"), metin: "Low to medium heat" },
        { bas: K(2, "until"), metin: "Until absorbed" },
      ]} />
    </>
  );
};

export default S44;
