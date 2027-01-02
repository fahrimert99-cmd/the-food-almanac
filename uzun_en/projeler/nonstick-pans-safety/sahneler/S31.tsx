// Sahne 31 — olursa ne yapılır: ocağı kapat, havalandır, çık; ara.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// zamanlı hap (x,y = merkez)
const ZamanliHap = ({ t, bas, metin, x, y }: { t: number; bas: number; metin: string; x: number; y: number }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `translate(-50%, -50%) scale(${sc})` }}>
      <Hap metin={metin} renk={RENK.altin} />
    </div>
  );
};

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        <Etiket t={t} bas={K(0, "exhaust fan")} capa={[620, 170]} konum={[760, 330]} metin="EXHAUST FAN" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "turn off") - 0.2} satirlar={s.meta.baslik?.satirlar ?? []} x={1140} y={150} boyut={96} />
      <Liste t={t} x={1140} y={360} aralik={82} boyut={38} genislik={720} ogeler={[
        { bas: K(0, "turn off"), metin: "Turn off the heat" },
        { bas: K(0, "open windows"), metin: "Open windows" },
        { bas: K(0, "run the exhaust"), metin: "Run the exhaust fan" },
        { bas: K(0, "leave the area"), metin: "Leave the area" },
      ]} />
      <VurguRozet t={t} bas={K(1, "Poison Help")} vurgu="1-800-222-1222" not="Poison Help" x={1450} y={710} boyut={72} genislik={620} renk={RENK.koyuYesil} />
      <ZamanliHap t={t} bas={K(1, "911")} metin="CALL 911 IF TROUBLE BREATHING" x={1450} y={900} />
    </>
  );
};

export default S31;
