// Sahne 15 — koçluk yok: avokado mevcut beslenmenin üstüne eklendi.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, ANTON, INTER, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kutu: React.FC<{ t: number; bas: number; y: number; h: number; renk: string; metin: string; dus?: boolean }> = ({
  t, bas, y, h, renk, metin, dus,
}) => {
  const [sc, a] = pop(t, bas, 0.55);
  return (
    <div style={{ position: "absolute", left: 1200, top: y, width: 600, height: h, opacity: a,
      transform: dus ? `translateY(${(sc - 1) * 120}px)` : `scale(${sc})`, background: renk, borderRadius: 20,
      display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: INTER, fontWeight: 800,
      fontSize: 36, letterSpacing: 2, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>{metin}</div>
  );
};

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [, ap] = pop(t, K(1, "on top"), 0.4);
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 50, 1780])}>
        <Etiket t={t} bas={K(1, "healthy food")} capa={[625, 690]} konum={[900, 870]} metin="ADDED FOOD" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Nobody")} satirlar={s.meta.baslik!.satirlar} x={1200} y={230} boyut={116} />
      <Not t={t} bas={K(1, "real life")} metin="Close to real life:" x={1204} y={440} boyut={36} agirlik={800} renk={RENK.altin} />
      <Kutu t={t} bas={K(1, "add")} y={530} h={120} renk={RENK.yesil} metin="+ AVOCADO" dus />
      <div style={{ position: "absolute", left: 1200, top: 660, width: 600, textAlign: "center", opacity: ap, fontFamily: ANTON,
        fontSize: 40, color: RENK.lacivert }}>ON TOP OF</div>
      <Kutu t={t} bas={K(1, "what they already eat")} y={735} h={180} renk={RENK.lacivert} metin="THE USUAL DIET" />
    </>
  );
};

export default S15;
