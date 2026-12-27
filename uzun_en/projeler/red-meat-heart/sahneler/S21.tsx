// Sahne 21 — et, balon joje ve bağırsak: demir ve TMAO hâlâ araştırılıyor.
import React from "react";
import { BaslikBlok, Etiket, Ikon, INTER, Kamera, Panel, Parcaciklar, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tT = K(0, "TMAO"), tG = K(0, "gut bacteria"), tI = K(1, "These ideas");
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 30, 1860], [40, 80, 1750])}>
        <Etiket t={t} bas={K(0, "iron")} metin="IRON" capa={[300, 730]} konum={[170, 470]} renk={RENK.mercan} />
        <Etiket t={t} bas={tT} metin="TMAO" capa={[540, 400]} konum={[800, 250]} renk={RENK.altin} />
        <Etiket t={t} bas={tG} metin="GUT BACTERIA" capa={[1095, 575]} konum={[975, 390]} renk={RENK.yesil} />
        <Parcaciklar t={t} bas={tG + 0.3} kaynak={[930, 660]} hedef={[560, 520]} adet={20} aralik={0.14} kavis={-160} yayilma={80} hedefYayilma={60} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.6))} taraf="sag" genislik={770} opak={1} />
      <div style={{ position: "absolute", left: 1300, top: 240, opacity: eout(ilerle(t, K(0, "other suspects"), 0.5)), fontFamily: INTER,
        fontWeight: 800, fontSize: 34, letterSpacing: 6, color: RENK.altin }}>OTHER SUSPECTS</div>
      {[["IRON IN RED MEAT", K(0, "iron"), RENK.mercan], ["TMAO · GUT BACTERIA", tT, RENK.altin]].map(([m, b, r], i) => (
        <div key={m as string} style={{ position: "absolute", left: 1300, top: 330 + i * 100, opacity: eout(ilerle(t, b as number, 0.5)),
          background: RENK.kagitAcik, border: `3px solid ${r as string}`, borderRadius: 999, padding: "14px 30px", fontFamily: INTER,
          fontWeight: 800, fontSize: 32, color: RENK.lacivert, whiteSpace: "nowrap" }}>{m}</div>
      ))}
      <BaslikBlok t={t} bas={tI} satirlar={["STILL BEING", "TESTED"]} x={1300} y={600} boyut={108} />
      <Ikon t={t} bas={K(1, "being tested")} ad="soru" x={1360} y={850} boyut={110} zemin={RENK.altin} />
    </>
  );
};

export default S21;
