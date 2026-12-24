// Sahne 17 — günlük hayatta ayağa kalkma; kazanım mütevazı; daha çok araştırma gerekli.
import React from "react";
import { Etiket, INTER, Kamera, Liste, Panel, RENK, SP, einout, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tStand = K(0, "standing up"), tMod = K(1, "modest"), tTop = K(1, "on top"), tEx = K(1, "exercise");
  const tArs = K(2, "more research"), tAz = K(2, "weren't many");
  const kay = einout(ilerle(t, s.cumleler[1].bas - 0.3, 1.0));
  const z = ilerle(t, 0, s.sure);
  const pPan = eout(ilerle(t, s.cumleler[1].bas - 0.2, 0.7));
  const soluk = 1 - eout(ilerle(t, s.cumleler[2].bas - 0.3, 0.4));
  const ex = eout(ilerle(t, tEx - 0.3, 0.8));
  const [sc, al] = pop(t, tTop, 0.55);
  return (
    <>
      <Kamera gorsel="tam/17" sinirla={false} pencere={[30 + 290 * kay + 20 * z, 20 + 14 * z, 1860 - 60 * z]}>
        <Etiket t={t} bas={tStand} bitis={s.cumleler[1].bas - 0.2} capa={[880, 720]} konum={[1550, 320]} metin="STANDING UP, ALL DAY" renk={RENK.yesil} />
      </Kamera>
      <Panel a={pPan} genislik={820} opak={0.97} />
      {/* şematik: egzersizin kazanımı + üstüne küçük ek */}
      <div style={{ position: "absolute", inset: 0, opacity: soluk }}>
        <div style={{ position: "absolute", left: 1240, width: 580, top: 170, textAlign: "center", opacity: eout(ilerle(t, tMod, 0.5)),
          fontFamily: INTER, fontWeight: 800, fontSize: 36, letterSpacing: 2, color: RENK.lacivert }}>MODEST EXTRA GAINS</div>
        <div style={{ position: "absolute", left: 1400, width: 260, top: 830 - 420 * ex, height: 420 * ex, borderRadius: "14px 14px 0 0",
          background: RENK.koyuYesil, opacity: ex, display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: INTER, fontWeight: 800, fontSize: 32, color: "#fff" }}>EXERCISE</div>
        <div style={{ position: "absolute", left: 1400, width: 260, top: 320, height: 82, borderRadius: 14, background: RENK.altin,
          opacity: al, transform: `scale(${sc})`, display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: INTER, fontWeight: 800, fontSize: 30, color: "#fff" }}>+ CREATINE</div>
        <div style={{ position: "absolute", left: 1360, width: 340, top: 830, height: 4, background: RENK.lacivert, opacity: ex }} />
        <div style={{ position: "absolute", left: 1240, width: 580, top: 860, textAlign: "center", opacity: ex, fontFamily: INTER,
          fontWeight: 700, fontSize: 22, letterSpacing: 4, color: RENK.gri }}>ILLUSTRATIVE</div>
      </div>
      <Liste t={t} x={1260} y={420} boyut={36} aralik={110} genislik={620} isaret="nokta"
        ogeler={[{ bas: tArs, metin: "MORE RESEARCH NEEDED", renk: RENK.altin }, { bas: tAz, metin: "NOT MANY TRIALS TO POOL", renk: RENK.altin }]} />
    </>
  );
};

export default S17;
