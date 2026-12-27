// Sahne 23 — araştırma mutfağı: 36 randomize deneme, belirgin fark yok.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, KaynakEtiketi, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sayac } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t36 = K(0, "36"), tP = K(0, "1,800"), tC = K(1, "Compared"), tN = K(1, "no clear");
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 40, 1850], [30, 90, 1740])}>
        <Etiket t={t} bas={K(1, "red meat")} metin="RED MEAT" capa={[420, 750]} konum={[880, 830]} renk={RENK.mercan} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.6))} taraf="sag" genislik={900} opak={1} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Baslik t={t} bas={t36} metin={`${sayac(t, t36, 36, 0.8)} TRIALS`} x={1290} y={220} boyut={130} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1290, top: 310, opacity: eout(ilerle(t, tP, 0.4)), fontFamily: INTER, fontWeight: 800,
        fontSize: 36, color: RENK.lacivert }}>about 1,800 people</div>
      <div style={{ position: "absolute", left: 1290, top: 430, opacity: eout(ilerle(t, tC, 0.5)), fontFamily: INTER, fontWeight: 700,
        fontSize: 30, color: RENK.gri, lineHeight: 1.35 }}>red meat vs. all other diets<br />lumped together</div>
      <VurguRozet t={t} bas={tN} vurgu="NO CLEAR" not="difference" x={1560} y={560} genislik={540} boyut={100} renk={RENK.lacivert} />
      {[["LDL", K(1, "LDL")], ["BLOOD PRESSURE", K(1, "blood pressure")]].map(([m, b], i) => (
        <div key={m as string} style={{ position: "absolute", left: i ? 1500 : 1290, top: 800, opacity: eout(ilerle(t, b as number, 0.4)),
          background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "12px 30px", fontFamily: INTER,
          fontWeight: 800, fontSize: 30, color: RENK.lacivert, whiteSpace: "nowrap" }}>{m}</div>
      ))}
    </>
  );
};

export default S23;
