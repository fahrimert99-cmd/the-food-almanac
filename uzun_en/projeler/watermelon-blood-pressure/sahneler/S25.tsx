// Sahne 25
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, kameraYolu, RENK, SP, eout, ilerle, kelimeZamani, sol, AdimAkisi, Not } from "../kutuphane";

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

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const takas = K(2, "Swapping");
  const cik = takas - 0.35;
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1780])}>
        <Etiket t={t} bas={K(0, "cookie")} capa={[300, 800]} konum={[190, 560]} metin="COOKIES" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "watermelon")} capa={[760, 640]} konum={[840, 900]} metin="WATERMELON" renk={RENK.lacivert} />
      </Kamera>
      <Kutu t={t} bas={K(0, "went up")} bitis={cik} x={1160} y={270} w={700} renk={RENK.mercan} ust="COOKIE WEEKS" ana="PRESSURE WENT UP ↑" boyut={58} />
      <Kutu t={t} bas={K(1, "With watermelon")} bitis={cik} x={1160} y={500} w={700} renk={RENK.lacivert} ust="WATERMELON WEEKS" ana="NO SIGNIFICANT CHANGE" boyut={54} />
      <Not t={t} bas={K(1, "detailed results")} bitis={cik} metin="in the detailed results" x={1200} y={660} boyut={32} />
      <BaslikBlok t={t} bas={takas} satirlar={s.meta.baslik!.satirlar} x={1500} y={300} boyut={128} hiza="orta" />
      {t >= takas && (
        <AdimAkisi t={t} x={1500} y={600} boyut={30} numarali={false} adimlar={[
          { bas: K(2, "refined snack"), metin: "REFINED SNACK", renk: RENK.mercan },
          { bas: K(2, "fruit"), metin: "FRUIT", renk: RENK.yesil },
        ]} />
      )}
      <Not t={t} bas={K(2, "may still")} metin="may still be a good trade" x={1500} y={690} boyut={36} hiza="orta" genislik={700} />
    </>
  );
};
export default S25;
