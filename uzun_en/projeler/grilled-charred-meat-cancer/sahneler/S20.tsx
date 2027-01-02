// Sahne 20 — boş takvim yaprağına süre ve vaka sayısı; sağda en çok / en az karşılaştırması.
import React from "react";
import { ANTON, Etiket, Hap, INTER, Kamera, kameraYolu, KaynakEtiketi, kelimeZamani, RENK, SP, eout, ilerle, pop, sayac } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYil = K(0, "14"), tVaka = K(0, "1,200"), tKol = K(0, "colorectal"), tEnCok = K(1, "the most"), tDegil = K(1, "did not"), tEnAz = K(1, "the least");
  const [s1, a1] = pop(t, tYil, 0.5);
  const aV = eout(ilerle(t, tVaka, 0.5));
  const [s2, a2] = pop(t, tEnCok, 0.5);
  const [s3, a3] = pop(t, tEnAz - 0.1, 0.5);
  const [se, ae] = pop(t, tDegil, 0.55);
  const kutu = (renk: string): React.CSSProperties => ({ position: "absolute", width: 300, textAlign: "center", background: "#FCF8EC",
    border: `4px solid ${renk}`, borderRadius: 24, padding: "14px 0", fontFamily: ANTON, fontSize: 58, color: renk });
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1790])}>
        <div style={{ position: "absolute", left: 420, top: 300, width: 490, textAlign: "center", color: RENK.lacivert }}>
          <div style={{ opacity: a1, transform: `scale(${s1})`, fontFamily: ANTON, fontSize: 110, lineHeight: 1.15 }}>14 YEARS</div>
          <div style={{ opacity: aV, fontFamily: ANTON, fontSize: 84, lineHeight: 1.2, color: RENK.mercan }}>≈{Number(sayac(t, tVaka, 1200, 0.9)).toLocaleString("en-US")}</div>
          <div style={{ opacity: eout(ilerle(t, tKol, 0.5)), fontFamily: INTER, fontWeight: 800, fontSize: 28, lineHeight: 1.3 }}>
            colorectal<br />cancer cases
          </div>
        </div>
        <Etiket t={t} bas={K(1, "meat chemicals")} capa={[1300, 780]} konum={[1580, 905]} metin="MEAT CHEMICALS" renk={RENK.altin} boyut={28} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <div style={{ ...kutu(RENK.mercan), left: 1060, top: 220, opacity: a2, transform: `scale(${s2})` }}>MOST</div>
      <div style={{ ...kutu(RENK.yesil), left: 1540, top: 220, opacity: a3, transform: `scale(${s3})` }}>LEAST</div>
      <div style={{ position: "absolute", left: 1450, top: 270, transform: `translate(-50%, -50%) scale(${se})`, opacity: ae,
        fontFamily: ANTON, fontSize: 110, color: RENK.altin }}>≈</div>
      <div style={{ position: "absolute", left: 1450, top: 390, transform: `translateX(-50%) scale(${se})`, opacity: ae }}>
        <Hap metin="NO CLEARLY HIGHER RISK" renk={RENK.altin} boyut={32} />
      </div>
    </>
  );
};

export default S20;
