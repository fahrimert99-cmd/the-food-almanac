// Sahne 45: ilaçlar daha az etkili olabilir; eczacıya sor
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Liste, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tL = K(0, "licorice"), tB = K(0, "blood pressure medicines"), tW = K(0, "warfarin"), tLess = K(0, "work less well");
  const tA = K(1, "ask your pharmacist"), tList = K(1, "your own list"), tV = K(1, "vitamins"), tH = K(1, "herbs");
  const bit = tA - 0.25;
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        <Etiket t={t} bas={tL} capa={[780, 750]} konum={[1070, 880]} metin="LICORICE" renk={RENK.mercan} />
      </Kamera>
      <Liste t={t} x={1210} y={260} aralik={130} boyut={36} isaret="nokta" genislik={660} ogeler={[
        { bas: tB, metin: "BLOOD PRESSURE MEDICINES", renk: RENK.lacivert, bitis: bit },
        { bas: tW, metin: "WARFARIN (BLOOD THINNER)", renk: RENK.lacivert, bitis: bit },
      ]} />
      <div style={{ position: "absolute", left: 1540, top: 560, transform: "translateX(-50%)", whiteSpace: "nowrap",
        opacity: eout(ilerle(t, tLess, 0.4)) * sol(t, bit), fontFamily: INTER, fontWeight: 800, fontSize: 40, color: "#fff",
        background: RENK.mercan, borderRadius: 999, padding: "14px 34px" }}>MAY WORK LESS WELL ↓</div>
      <BaslikBlok t={t} bas={tA} satirlar={["ASK YOUR", "PHARMACIST"]} x={1540} y={220} boyut={104} hiza="orta" />
      <Liste t={t} x={1310} y={470} aralik={110} boyut={40} isaret="onay" genislik={560} ogeler={[
        { bas: tList, metin: "YOUR OWN LIST" },
        { bas: tV, metin: "VITAMINS" },
        { bas: tH, metin: "HERBS" },
      ]} />
    </>
  );
};

export default S45;
