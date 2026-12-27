// Sahne 37: böbrek hastalığı; tuz ikamesi uyarısı.
import React from "react";
import { BaslikBlok, Etiket, INTER, KaynakEtiketi, Kamera, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const Kutu: React.FC<{ t: number; bas: number; bitis?: number; y: number; renk: string; metin: string }> = ({ t, bas, bitis = 1e9, y, renk, metin }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: 1530, top: y, transform: `translate(-50%,0) scale(${sc})`, opacity: al * sol(t, bitis),
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 22, padding: "18px 34px", fontFamily: INTER, fontWeight: 800,
      fontSize: 34, letterSpacing: 1, color: RENK.murekkep, whiteSpace: "nowrap", boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b1 = c[1].bas - 0.2, b2 = c[2].bas - 0.2;
  const aA = eout(ilerle(t, K(1, "made with"), 0.5)) * sol(t, b2);
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        {/* görseldeki sağ taraf ton farkı kâğıtla örtülür */}
        <div style={{ position: "absolute", left: 1170, top: 0, width: 750, height: 1080, background: `linear-gradient(to right, ${kagit(0)}, ${kagit(1)} 14%)` }} />
        <Etiket t={t} bas={K(2, "little or no")} capa={[1045, 760]} konum={[1520, 650]} metin="LITTLE OR NO SODIUM" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "lot of potassium")} capa={[1045, 850]} konum={[1520, 780]} metin="LOTS OF POTASSIUM" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={0.3} satirlar={s.meta.baslik!.satirlar} x={1530} y={220} boyut={112} hiza="orta" />
      <Kutu t={t} bas={K(0, "no rise")} bitis={b1} y={460} renk={RENK.yesil} metin="NO RISE SEEN IN TRIAL" />
      <Kutu t={t} bas={K(0, "does not cover")} bitis={b1} y={600} renk={RENK.mercan} metin="BUT NOT IN THIS GROUP" />
      <KaynakEtiketi t={t} bas={K(1, "National")} metin="National Kidney Foundation" />
      <Kutu t={t} bas={K(1, "avoid")} bitis={b2} y={480} renk={RENK.mercan} metin="AVOID SUBSTITUTES" />
      <div style={{ position: "absolute", left: 1530, top: 596, transform: "translateX(-50%)", opacity: aA, fontFamily: INTER, fontWeight: 700,
        fontSize: 32, color: RENK.lacivert, textAlign: "center", lineHeight: 1.4, whiteSpace: "nowrap" }}>with potassium chloride<br />in chronic kidney disease</div>
      <Kutu t={t} bas={K(2, "more harm")} y={445} renk={RENK.mercan} metin="CAN HARM MORE THAN SALT" />
    </>
  );
};

export default S;
