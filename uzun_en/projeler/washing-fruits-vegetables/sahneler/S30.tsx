// Sahne 30 — deney kurulumu: organik Gala elmalarına iki pestisit, bir gün bekleme.
import React from "react";
import { Etiket, INTER, Kamera, KaynakEtiketi, Parcaciklar, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Ilac: React.FC<{ t: number; bas: number; tur: string; ad: string; turBas: number; x: number; renk: string }> = ({ t, bas, tur, ad, turBas, x, renk }) => {
  const [sc, al] = pop(t, turBas, 0.5);
  const [sa, aa] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: 150, width: 540, transform: `translateX(-50%) scale(${sc})`, opacity: al,
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 24, padding: "14px 10px 18px", textAlign: "center", fontFamily: INTER,
      boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
      <div style={{ fontWeight: 800, fontSize: 26, letterSpacing: 4, color: renk }}>{tur}</div>
      <div style={{ fontWeight: 800, fontSize: 44, color: RENK.lacivert, opacity: aa, transform: `scale(${sa})` }}>{ad}</div>
    </div>
  );
};

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tElma = K(0, "organic Gala apples"), tUygula = K(0, "applied");
  const tGun = K(1, "full day");
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [30, 20, 1860], [90, 50, 1760])}>
        <Etiket t={t} bas={tElma} capa={[520, 700]} konum={[430, 900]} metin="ORGANIC GALA APPLES" renk={RENK.mercan} />
        <Parcaciklar t={t} bas={tUygula} kaynak={[1420, 360]} hedef={[880, 530]} adet={28} yayilma={20} hedefYayilma={260} kavis={-130} tohum="s30" />
      </Kamera>
      <Ilac t={t} turBas={K(0, "a fungicide")} bas={K(0, "thiabendazole")} tur="FUNGICIDE" ad="thiabendazole" x={640} renk={RENK.koyuYesil} />
      <Ilac t={t} turBas={K(0, "an insecticide")} bas={K(0, "phosmet")} tur="INSECTICIDE" ad="phosmet" x={1220} renk={RENK.mercan} />
      <VurguRozet t={t} bas={tGun} vurgu="1 FULL DAY" not="left to sit" x={1745} y={500} genislik={290} boyut={52} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} y={40} />}
    </>
  );
};

export default S30;
