// Sahne 28
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, kameraYolu, RENK, SP, eout, ilerle, kelimeZamani, sol, Baslik } from "../kutuphane";

// sağ sütun bilgi kartı
const Kutu: React.FC<{ t: number; bas: number; x: number; y: number; w: number; renk: string; ust: string; ana: string; bitis?: number; boyut?: number }> = ({
  t, bas, x, y, w, renk, ust, ana, bitis = 1e9, boyut = 54,
}) => {
  const p = eout(ilerle(t, bas, 0.5));
  const a = p * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, boxSizing: "border-box", opacity: a, transform: `translateX(${(1 - p) * 30}px)`,
      background: "#FCF8EC", borderLeft: `12px solid ${renk}`, borderRadius: 18, padding: "16px 26px", boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 25, letterSpacing: 2, color: RENK.lacivert }}>{ust}</div>
      <div style={{ fontFamily: ANTON, fontSize: boyut, lineHeight: 1.15, color: renk }}>{ana}</div>
    </div>
  );
};

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const pratik = K(2, "In the practical");
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1830])}>
        <Etiket t={t} bas={K(1, "concentrated")} capa={[1200, 780]} konum={[1640, 600]} metin="CONCENTRATE" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(2, "difference")} capa={[500, 400]} konum={[240, 190]} metin="WHOLE FRUIT" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "why")} bitis={pratik - 0.3} satirlar={["WHY DO SOME", "LOOK BETTER?"]} x={1660} y={170} boyut={76} hiza="orta" />
      <Kutu t={t} bas={K(1, "already high")} x={1450} y={720} w={420} renk={RENK.mercan} ust="PRESSURE" ana="ALREADY HIGH" boyut={56} />
      <Baslik t={t} bas={pratik} metin="COMING UP" x={1660} y={160} boyut={62} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "dose")} metin="THE DOSE" x={1660} y={260} boyut={108} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};
export default S28;
