// Sahne 17 — süt eklemek pek bir şey değiştirmedi.
import React from "react";
import { AbsoluteFill, ANTON, BaslikBlok, Etiket, Ikon, INTER, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tSor = K(0, "milk softens"), tCalisma = K(1, "In that study"), tSon = K(2, "not be treated");
  const soru = eout(ilerle(t, tSor, 0.5)) * (1 - ilerle(t, tCalisma, 0.4));
  const [sc, al] = pop(t, K(1, "little or nothing"), 0.6);
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1780])}>
        <Etiket t={t} bas={K(1, "milk")} capa={[610, 400]} konum={[960, 260]} renk={RENK.altin} metin="MILK" />
        <Etiket t={t} bas={K(1, "coffee or tea")} capa={[690, 560]} konum={[1010, 620]} renk={RENK.altin} metin="COFFEE OR TEA" />
      </Kamera>
      <BaslikBlok t={t} bas={tSor - 0.1} satirlar={b.satirlar} x={1520} y={230} boyut={112} hiza="orta" />
      <AbsoluteFill style={{ opacity: soru }}>
        <div style={{ position: "absolute", left: 1520, top: 340, transform: "translateX(-50%)", fontFamily: ANTON, fontSize: 210,
          color: RENK.altin }}>?</div>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 1520, top: 350, width: 560, transform: `translateX(-50%) scale(${sc})`, opacity: al,
        background: "#FCF8EC", border: `4px solid ${RENK.mercan}`, borderRadius: 26, padding: "14px 0 22px", textAlign: "center" }}>
        <div style={{ fontFamily: ANTON, fontSize: 96, lineHeight: 1.1, color: RENK.mercan }}>≈ NO CHANGE</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>{b.not}</div>
      </div>
      <Ikon t={t} bas={tSon} ad="carpi" x={1520} y={680} zemin={RENK.mercan} boyut={100} />
      <Not t={t} bas={tSon} metin="CREAMY CUP ≠ IRON-FRIENDLY" x={1520} y={760} hiza="orta" genislik={640} agirlik={800} boyut={34} />
    </>
  );
};

export default S17;
