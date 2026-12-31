// Sahne 39 — vaka bildirimi: kuru tohum + su, jel yemek borusunu tıkadı.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      {/* kaşık altyazının üstünde kalsın; sapındaki sahte harf gümüş rengi yamayla örtülür */}
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [80, 60, 1760], [140, 80, 1660])}>
        <div style={{ position: "absolute", left: 1218, top: 952, width: 60, height: 42, borderRadius: "50%", transform: "rotate(22deg)",
          background: "radial-gradient(ellipse, #C9C8C2 0%, #C9C8C2 58%, rgba(201,200,194,0) 100%)" }} />
        <Etiket t={t} bas={K(0, "spoonful of dry")} capa={[620, 730]} konum={[520, 580]} renk={RENK.lacivert} metin="DRY SPOONFUL" />
        <Etiket t={t} bas={K(0, "water")} capa={[1420, 450]} konum={[1600, 560]} renk={RENK.lacivert} metin="THEN WATER" />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "Doctors reported")} renk={RENK.lacivert} metin="CASE REPORT" x={60} y={190} boyut={84} />
      <Liste t={t} x={60} y={270} aralik={92} boyut={34} isaret="nokta" genislik={760}
        ogeler={[
          { bas: K(1, "gel"), metin: "A gel blocked his food pipe", renk: RENK.mercan },
          { bas: K(1, "cleared"), metin: "Cleared with a scope", renk: RENK.yesil },
        ]} />
    </>
  );
};

export default S39;
