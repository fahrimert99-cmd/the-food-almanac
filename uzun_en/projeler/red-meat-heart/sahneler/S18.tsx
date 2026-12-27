// Sahne 18 — açık damar: LDL taşır, duvara yerleşir, plak birikir.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, Panel, Parcaciklar, RENK, SP, eout, ilerle, kagit, kameraYolu,
  kelimeZamani, pop } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tC = K(0, "carry cholesterol"), tP = K(1, "plaque"), tD = K(2, "doctors");
  const [sc, al] = pop(t, K(2, "LDL number"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 0, 1860], [30, 40, 1750])}>
        {/* damarın altındaki imza kırıntısı örtülür */}
        <div style={{ position: "absolute", left: 950, top: 612, width: 100, height: 36,
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${kagit(1)} 0%, ${kagit(1)} 65%, ${kagit(0)} 100%)` }} />
        <Parcaciklar t={t} bas={tC} kaynak={[180, 510]} hedef={[1080, 470]} adet={50} aralik={0.18} omur={2.4} kavis={-10} yayilma={40}
          hedefYayilma={80} boyut={8} renk="#F2C230" />
        <Etiket t={t} bas={K(0, "LDL particles")} bitis={tP - 0.3} metin="LDL PARTICLES" capa={[723, 302]} konum={[520, 190]} renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "artery walls")} metin="ARTERY WALL" capa={[640, 415]} konum={[720, 190]} renk={RENK.mercan} />
        <Etiket t={t} bas={tP} metin="PLAQUE" capa={[470, 530]} konum={[470, 800]} renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.6))} taraf="sag" genislik={800} opak={1} />
      <Baslik t={t} bas={0.05} metin="LDL" x={1350} y={300} boyut={200} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1355, top: 430, opacity: eout(ilerle(t, tC, 0.5)), fontFamily: INTER, fontWeight: 700,
        fontSize: 32, color: RENK.lacivert }}>carries cholesterol</div>
      <div style={{ position: "absolute", left: 1355, top: 500, opacity: eout(ilerle(t, K(1, "Over many years"), 0.5)), fontFamily: INTER,
        fontWeight: 800, fontSize: 30, letterSpacing: 3, color: RENK.altin }}>OVER MANY YEARS</div>
      <div style={{ position: "absolute", left: 1350, top: 640, width: 500, opacity: al, transform: `scale(${sc})`, textAlign: "center",
        background: RENK.kagitAcik, border: `4px solid ${RENK.mercan}`, borderRadius: 24, padding: "20px 0", fontFamily: INTER,
        color: RENK.lacivert }}>
        <div style={{ fontWeight: 800, fontSize: 34 }}>YOUR LDL NUMBER</div>
        <div style={{ fontWeight: 600, fontSize: 26, opacity: eout(ilerle(t, tD, 0.4)) }}>the cholesterol doctors watch</div>
      </div>
    </>
  );
};

export default S18;
