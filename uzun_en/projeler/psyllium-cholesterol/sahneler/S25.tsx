import React from "react";
import { ANTON, Baslik, Etiket, INTER, Ikon, KaynakEtiketi, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Sağdaki boş kâğıt: küçük çalışmanın özeti ve sonuç
const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tMen = K(0, "7 men"), tLdl = K(0, "LDL fall"), tYok = K(0, "without finding");
  const kutu = (bas: number, y: number, renk: string, ust: string, alt: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: 1360, top: y, width: 500, boxSizing: "border-box", padding: "18px 24px 18px 112px",
        background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 24, opacity: al, transform: `scale(${sc})`,
        fontFamily: INTER, fontWeight: 800, color: RENK.lacivert, boxShadow: "0 10px 24px rgba(48,40,34,0.16)" }}>
        <div style={{ fontFamily: ANTON, fontWeight: 400, fontSize: 54, lineHeight: 1.15, color: renk }}>{ust}</div>
        <div style={{ fontSize: 26, lineHeight: 1.3 }}>{alt}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])}>
        <Etiket t={t} bas={0.9} capa={[1100, 340]} konum={[860, 140]} metin="PSYLLIUM" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={tMen} metin="7 MEN" x={1610} y={220} boyut={120} renk={RENK.lacivert} hiza="orta" />
      <div style={{ position: "absolute", left: 1360, width: 500, top: 298, textAlign: "center", opacity: eout(ilerle(t, tMen, 0.5)),
        fontFamily: INTER, fontWeight: 800, fontSize: 26, letterSpacing: 3, color: RENK.altin }}>AN EVEN SMALLER STUDY</div>
      {kutu(tLdl, 350, RENK.yesil, "LDL FELL", "cholesterol went down")}
      <Ikon t={t} bas={tLdl + 0.2} ad="onay" x={1420} y={413} boyut={72} />
      {kutu(tYok, 505, RENK.mercan, "NOT FOUND", "more bile acids leaving the body")}
      <Ikon t={t} bas={tYok + 0.2} ad="carpi" x={1420} y={572} boyut={72} zemin={RENK.mercan} />
      <Baslik t={t} bas={K(1, "exact mechanism")} metin="THE MECHANISM" x={1610} y={735} boyut={30} renk={RENK.altin} hiza="orta" font="inter" aralik={5} />
      <Baslik t={t} bas={K(1, "fully")} metin="NOT FULLY" x={1610} y={812} boyut={90} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "settled")} metin="SETTLED" x={1610} y={905} boyut={90} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S25;
