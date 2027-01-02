// Sahne 31
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, kameraYolu, RENK, SP, eout, ilerle, kelimeZamani, sol, Not } from "../kutuphane";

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

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const farkli = K(1, "very different");
  const a = eout(ilerle(t, farkli, 0.4));
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 40, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "slice")} capa={[400, 830]} konum={[800, 600]} metin="PICNIC SLICE" renk={RENK.lacivert} />
      </Kamera>
      <Not t={t} bas={K(0, "interesting")} bitis={K(0, "studies")} metin="Interesting results" x={1500} y={190} boyut={44} hiza="orta" genislik={700} />
      <BaslikBlok t={t} bas={K(0, "studies")} satirlar={s.meta.baslik!.satirlar} x={1500} y={170} boyut={120} hiza="orta" />
      <Kutu t={t} bas={K(1, "supplement")} x={1180} y={430} w={660} renk={RENK.mercan} ust="SUPPLEMENT" ana="A SET AMOUNT" boyut={64} />
      <div style={{ position: "absolute", left: 1180, width: 660, top: 575, textAlign: "center", opacity: a, transform: `scale(${0.8 + 0.2 * a})`,
        height: 120 }}>
        <svg width={110} height={120} viewBox="0 0 110 120" stroke={RENK.altin} strokeWidth={14} strokeLinecap="round">
          <line x1={15} y1={45} x2={95} y2={45} /><line x1={15} y1={80} x2={95} y2={80} /><line x1={75} y1={15} x2={35} y2={110} />
        </svg>
      </div>
      <Kutu t={t} bas={K(1, "slice")} x={1180} y={720} w={660} renk={RENK.yesil} ust="WATERMELON" ana="A SLICE AT A PICNIC" boyut={58} />
    </>
  );
};
export default S31;
