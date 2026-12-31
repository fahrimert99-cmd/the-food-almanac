// Sahne 44: düşük potasyum + digoksin; steroidler
import React from "react";
import { BaslikBlok, Etiket, Hap, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const EKG = "M 560 190 h 110 l 20 -18 l 20 18 h 40 l 16 22 l 24 -110 l 24 130 l 18 -42 h 60 l 26 -26 l 26 26 h 70 l 16 22 l 24 -90 l 22 104 l 18 -36 h 34 l 16 22 l 22 -70 l 20 80 l 18 -32 h 90";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tK = K(0, "low potassium"), tR = K(0, "heart rhythm"), tD = K(0, "digoxin");
  const tS = K(1, "steroid medicines"), tP = K(1, "prednisone"), tE = K(1, "stronger side effects"), tL = K(1, "licorice");
  const bit = tS - 0.25;
  const p = ilerle(t, tR, 1.8);
  const [sc, al] = pop(t, tD, 0.5);
  const [sc2, al2] = pop(t, tP, 0.5);
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={tL} capa={[1340, 790]} konum={[1620, 560]} metin="LICORICE" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={tK} bitis={bit} satirlar={["LOW", "POTASSIUM"]} x={80} y={150} boyut={84} />
      {p > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: sol(t, bit) }}>
          <path d={EKG} fill="none" stroke={RENK.mercan} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
        </svg>
      )}
      <div style={{ position: "absolute", left: 890, top: 252, transform: "translateX(-50%)", whiteSpace: "nowrap",
        opacity: eout(ilerle(t, tR + 0.3, 0.5)) * sol(t, bit), fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: RENK.lacivert }}>
        HEART RHYTHM RISK
      </div>
      <div style={{ position: "absolute", left: 1660, top: 190, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al * sol(t, bit) }}>
        <Hap metin="DIGOXIN" renk={RENK.lacivert} boyut={38} />
      </div>
      <BaslikBlok t={t} bas={tS} satirlar={["STEROID", "MEDICINES"]} x={80} y={150} boyut={84} />
      <div style={{ position: "absolute", left: 82, top: 310, transform: `scale(${sc2})`, transformOrigin: "0 50%", opacity: al2 }}>
        <Hap metin="PREDNISONE" renk={RENK.lacivert} boyut={34} />
      </div>
      <BaslikBlok t={t} bas={tE} satirlar={["STRONGER", "SIDE EFFECTS"]} x={1860} y={150} boyut={72} hiza="sag"
        renkler={[RENK.mercan, RENK.mercan]} />
    </>
  );
};

export default S44;
