import React from "react";
import { Baslik, Ikon, INTER, Kamera, Liste, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Adım numarası hapı
const Adim: React.FC<{ t: number; bas: number; metin: string; x: number; y: number }> = ({ t, bas, metin, x, y }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `scale(${sc})`, transformOrigin: "0% 50%",
      background: RENK.altin, color: "#fff", borderRadius: 999, padding: "8px 24px", fontFamily: INTER, fontWeight: 800,
      fontSize: 28, letterSpacing: 4 }}>{metin}</div>
  );
};

// Sahne 45: makarna gibi bol suda haşla
const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tU = K(2, "drains away");
  const aU = eout(ilerle(t, tU - 0.1, 0.4));
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [40, 24, 1820], [0, 0, 1920])} />
      <Adim t={t} bas={K(0, "Three")} metin="STEP 3" x={1220} y={130} />
      <Baslik t={t} bas={K(1, "simply")} metin="OR COOK LIKE" x={1216} y={250} boyut={92} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "like pasta")} metin="PASTA" x={1216} y={360} boyut={116} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "six")} vurgu="6–10" not="cups water per cup of rice" x={1470} y={445} genislik={500} />
      <Liste t={t} x={1230} y={668} boyut={36} isaret="onay" genislik={620}
        ogeler={[{ bas: K(1, "drain"), metin: "Drain when tender" }]} />
      {/* uyarı: zenginleştirilmiş pirinçte eklenenler de gider */}
      <div style={{ position: "absolute", left: 1190, top: 762, width: 660, height: 170, opacity: aU, borderRadius: 24,
        background: "#FCF8EC", border: `4px solid ${RENK.mercan}`, boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }} />
      <Ikon t={t} bas={tU} ad="uyari" x={1270} y={847} boyut={92} zemin={RENK.mercan} />
      <div style={{ position: "absolute", left: 1340, top: 790, width: 490, fontFamily: INTER, color: RENK.lacivert }}>
        <div style={{ opacity: eout(ilerle(t, K(2, "enriched"), 0.4)), fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.mercan }}>ENRICHED RICE</div>
        <div style={{ opacity: eout(ilerle(t, tU, 0.4)), fontWeight: 800, fontSize: 34, lineHeight: 1.25, marginTop: 6 }}>Much of what was added drains away too</div>
      </div>
    </>
  );
};

export default S45;
