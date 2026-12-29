// Sahne 49: önce sor. Masa solda, sağdaki boş kâğıtta risk durumları ve gerekçe. Manşondaki küçük işaret yamayla örtülü.
import React from "react";
import { AbsoluteFill, Baslik, Etiket, Hap, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSor = K(0, "ask your doctor"), tNa = K(0, "sodium"), tPr = K(0, "protein");
  const [sc, al] = pop(t, tNa, 0.5), [sc2, al2] = pop(t, tPr, 0.5);
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.kagit }}>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <div style={{ position: "absolute", left: 256, top: 438, width: 66, height: 24, borderRadius: 12, transform: "rotate(26deg)", background: "linear-gradient(to right, #beb692, #a09f81)", boxShadow: "0 0 5px 3px #beb692" }} />
        <Etiket t={t} bas={K(0, "blood pressure")} capa={[320, 450]} konum={[320, 230]} metin="BLOOD PRESSURE" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={0.15} metin={(s.meta.baslik?.satirlar[0] ?? "ASK FIRST")} x={1370} y={190} boyut={130} renk={RENK.koyuYesil} />
      <Liste t={t} x={1370} y={320} aralik={96} boyut={40} isaret="nokta" genislik={580}
        ogeler={[
          { bas: K(0, "kidney disease"), metin: "Kidney disease", renk: RENK.mercan },
          { bas: K(0, "high blood"), metin: "High blood pressure", renk: RENK.mercan },
          { bas: K(0, "heart failure"), metin: "Heart failure", renk: RENK.mercan },
        ]} />
      <div style={{ position: "absolute", left: 1370, top: 640, opacity: sol(t, 1e9) }}>
        {t >= tSor && <Hap metin="DOCTOR OR PHARMACIST" renk={RENK.koyuYesil} boyut={30} />}
      </div>
      <div style={{ position: "absolute", left: 1370, top: 760, display: "flex", gap: 22 }}>
        <div style={{ opacity: al, transform: `scale(${sc})` }}><Hap metin="SODIUM" renk={RENK.altin} boyut={34} /></div>
        <div style={{ opacity: al2, transform: `scale(${sc2})` }}><Hap metin="PROTEIN" renk={RENK.altin} boyut={34} /></div>
      </div>
    </AbsoluteFill>
  );
};

export default S49;
