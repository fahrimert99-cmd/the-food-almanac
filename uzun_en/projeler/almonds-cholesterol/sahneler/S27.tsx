// Sahne 27 — derlemedeki miktar aralığı ve 1,5 ons eşiği.
import React from "react";
import { ANTON, Baslik, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gecis = c[1].bas - 0.25;
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [20, 11, 1880], [80, 45, 1760])}>
        <Etiket t={t} bas={K(0, "one ounce")} capa={[380, 650]} konum={[380, 840]} metin="ABOUT 1 OZ" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(0, "nearly six")} capa={[1530, 650]} konum={[1530, 840]} metin="NEARLY 6 OZ" renk={RENK.koyuYesil} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "2025 review")} bitis={gecis} metin="2025 REVIEW" x={960} y={170} boyut={96} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "LDL fell")} metin="SIMILAR LDL DROP" x={960} y={140} boyut={90} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 220, display: "flex", justifyContent: "center", alignItems: "center", gap: 20 }}>
        {[{ bas: K(1, "below"), metin: "BELOW ~1.5 OZ" }, { bas: K(1, "above"), metin: "ABOVE ~1.5 OZ" }].map((o, i) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <React.Fragment key={o.metin}>
              {i > 0 && <span style={{ opacity: al, fontFamily: ANTON, fontSize: 52, color: RENK.altin }}>≈</span>}
              <div style={{ transform: `scale(${sc})`, opacity: al }}><Hap metin={o.metin} renk={RENK.yesil} boyut={32} /></div>
            </React.Fragment>
          );
        })}
      </div>
    </>
  );
};

export default S27;
