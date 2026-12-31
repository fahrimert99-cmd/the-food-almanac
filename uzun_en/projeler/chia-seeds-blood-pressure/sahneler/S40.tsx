// Sahne 40 — kuru kaşık uyarısı.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gecmis = K(0, "history of swallowing trouble");
  const adim = K(1, "first");
  const asla = K(1, "never");
  const zor = K(2, "swallowing is hard");
  const doktor = K(2, "ask your doctor");
  const g = eout(ilerle(t, gecmis, 0.5)) * sol(t, asla - 0.4);
  const a = eout(ilerle(t, adim, 0.4));
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [70, 40, 1770])}>
        <Etiket t={t} bas={K(1, "dry spoonful")} capa={[700, 590]} konum={[300, 450]} metin="DRY SPOONFUL" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 60, top: 150, opacity: g }}>
        <Hap metin="HISTORY OF SWALLOWING TROUBLE" renk={RENK.mercan} />
      </div>
      <div style={{ position: "absolute", left: 60, top: 48, opacity: a }}>
        <Hap metin="STEP 1" renk={RENK.altin} />
      </div>
      <BaslikBlok t={t} bas={asla} bitis={zor - 0.1} satirlar={["NEVER TAKE", "IT DRY"]} x={60} y={180} boyut={96} />
      <BaslikBlok t={t} bas={doktor} satirlar={["ASK YOUR", "DOCTOR FIRST"]} x={60} y={180} boyut={90} />
      <div style={{ position: "absolute", left: 1150, top: 860, opacity: eout(ilerle(t, zor, 0.5)) }}>
        <Hap metin="HARD TO SWALLOW?" renk={RENK.mercan} boyut={32} />
      </div>
    </>
  );
};

export default S40;
