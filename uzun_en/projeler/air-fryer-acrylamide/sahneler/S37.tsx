// Sahne 37 — süz, kurula.
import React from "react";
import { AdimAkisi, Etiket, Ikon, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, kis, pop } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDk = K(2, "takes a minute");
  const [sc, al] = pop(t, tDk, 0.5);
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        {/* kapaktaki sahte harfler için yama */}
        <div style={{ position: "absolute", left: 1236, top: 146, width: 110, height: 32, borderRadius: 12,
          background: "#454545", boxShadow: "0 0 7px 6px rgba(69,69,69,0.9)", transform: "rotate(5deg)" }} />
        <Etiket t={t} bas={K(1, "Wet")} bitis={K(2, "clean") - 0.2} capa={[640, 560]} konum={[420, 330]} metin="WET: CAN SPLATTER" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "dry ones")} bitis={K(2, "clean") - 0.2} capa={[1000, 660]} konum={[840, 310]} metin="DRY: CRISPIER" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "clean")} capa={[420, 720]} konum={[410, 360]} metin="CLEAN KITCHEN TOWEL" renk={RENK.altin} />
      </Kamera>
      <AdimAkisi t={t} x={650} y={180} boyut={40} adimlar={[
        { bas: K(0, "drain"), metin: "DRAIN", renk: RENK.lacivert },
        { bas: K(0, "blot"), metin: "BLOT WELL DRY", renk: RENK.koyuYesil },
      ]} />
      <Ikon t={t} bas={tDk} ad="saat" x={690} y={360} boyut={104} zemin={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 755, top: 330, opacity: kis(al), transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="ONE MINUTE" renk={RENK.altin} boyut={32} />
      </div>
    </>
  );
};

export default S37;
