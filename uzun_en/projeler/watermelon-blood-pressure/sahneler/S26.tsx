// Sahne 26
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, kameraYolu, KaynakEtiketi, RENK, SP, eout, ilerle, kelimeZamani, sol } from "../kutuphane";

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

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 50, 1780])}>
        {/* görselin sağ kenarındaki sert çizgiyi yumuşat */}
        <div style={{ position: "absolute", left: 1015, top: 0, width: 100, height: 1080, background: "linear-gradient(to right, rgba(254,254,250,0), #FEFEFA 85%)" }} />
        <Etiket t={t} bas={K(1, "watermelon juice")} capa={[430, 430]} konum={[720, 200]} metin="WATERMELON JUICE" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "juice") - 0.1} satirlar={s.meta.baslik!.satirlar} x={1540} y={150} boyut={100} hiza="orta" />
      <Kutu t={t} bas={K(1, "21")} x={1200} y={350} w={680} renk={RENK.lacivert} ust="HEALTHY, PAST MENOPAUSE" ana="21 WOMEN" />
      <Kutu t={t} bas={K(1, "two 12-ounce")} x={1200} y={500} w={680} renk={RENK.mercan} ust="WATERMELON JUICE" ana="2 × 12 OZ A DAY" />
      <Kutu t={t} bas={K(1, "four weeks")} x={1200} y={700} w={330} renk={RENK.mercan} ust="JUICE" ana="4 WEEKS" />
      <Kutu t={t} bas={K(1, "placebo")} x={1550} y={700} w={330} renk={RENK.gri} ust="PLACEBO" ana="4 MORE" />
      <KaynakEtiketi t={t} bas={K(1, "2021")} metin={s.meta.etiket!} />
    </>
  );
};
export default S26;
