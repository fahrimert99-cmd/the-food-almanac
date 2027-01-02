// Sahne 12 — eski tava / yeni tava.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tUs = K(0, "United States"), tYok = K(0, "should not"), tEski = K(1, "Older pans"), tDis = K(2, "other countries"), tIthal = K(2, "imported");
  const [sc, al] = pop(t, tDis, 0.55);
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1840])}>
        <Etiket t={t} bas={tUs} capa={[1285, 420]} konum={[1300, 90]} metin="RECENT, US-MADE" renk={RENK.yesil} />
        <Etiket t={t} bas={tYok} capa={[1420, 560]} konum={[1640, 830]} metin="SHOULD NOT HAVE PFOA" renk={RENK.yesil} boyut={26} />
        <Etiket t={t} bas={tEski} capa={[580, 400]} konum={[580, 90]} metin="OLDER: MAY HAVE" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={0.2} metin="HOW OLD IS" x={1730} y={230} boyut={74} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={0.38} metin="YOUR PAN?" x={1730} y={325} boyut={82} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 1720, top: 560, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al }}>
        <Hap metin="SOME IMPORTS" renk={RENK.mercan} boyut={30} />
      </div>
      <Not t={t} bas={tIthal} metin="may contain PFOA" x={1720} y={610} boyut={32} hiza="orta" genislik={360} agirlik={800} />
    </>
  );
};

export default S12;
