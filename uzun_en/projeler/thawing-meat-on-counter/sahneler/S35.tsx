// Sahne 35 — Çözüldükten sonra bekleme süresi: 1–2 gün / 3–5 gün.
import React from "react";
import { Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(2, "breathing room"), 0.6);
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 14, 1850])}>
        <Etiket t={t} bas={K(0, "ground meat")} capa={[600, 690]} konum={[250, 880]} metin="GROUND MEAT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "poultry")} capa={[560, 340]} konum={[590, 150]} metin="POULTRY" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "roasts")} capa={[1390, 380]} konum={[1700, 420]} metin="ROASTS" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "chops")} capa={[1040, 230]} konum={[1000, 90]} metin="CHOPS & STEAKS" renk={RENK.koyuYesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "another day")} vurgu="1–2 DAYS" not="ground meat, poultry, seafood" x={215} y={150} genislik={340} boyut={80} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "three to five")} vurgu="3–5 DAYS" not="roasts, chops, steaks" x={1660} y={700} genislik={390} boyut={88} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1000, top: 910, opacity: al, transform: `translate(-50%, -50%) scale(${sc})` }}>
        <Hap metin="ROOM IF DINNER PLANS CHANGE" renk={RENK.altin} boyut={32} />
      </div>
    </>
  );
};

export default S35;
