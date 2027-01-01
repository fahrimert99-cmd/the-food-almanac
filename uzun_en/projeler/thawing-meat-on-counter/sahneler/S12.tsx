// Sahne 12 — aynı uyarı diğer yerler için de geçerli: altı maddelik liste.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const yerler: [string, string][] = [
    ["garage", "GARAGE"], ["basement", "BASEMENT"], ["porch", "PORCH"],
    ["car", "CAR"], ["dishwasher", "DISHWASHER"], ["plastic garbage bag", "GARBAGE BAG"],
  ];
  const [sc, al] = pop(t, K(1, "safe temperature") - 0.2, 0.5);
  return (
    <>
      <Kamera gorsel="tam/12" sinirla={false} pencere={kameraYolu(t, s.sure, [330, 20, 1880], [370, 60, 1780])}>
        <Etiket t={t} bas={K(1, "your food")} capa={[880, 620]} konum={[640, 880]} metin="YOUR FOOD" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.15, 0.6))} taraf="sag" genislik={900} />
      <Baslik t={t} bas={K(0, "same warning")} metin="SAME WARNING" x={1250} y={170} boyut={88} renk={RENK.koyuYesil} />
      <Liste t={t} x={1260} y={260} aralik={84} boyut={40} genislik={600} isaret="carpi"
        ogeler={yerler.map(([ifade, metin]) => ({ bas: K(0, ifade), metin, renk: RENK.mercan }))} />
      {al > 0 && (
        <div style={{ position: "absolute", left: 1250, top: 805, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
          <Hap metin="NO STEADY, SAFE TEMPERATURE" renk={RENK.mercan} boyut={25} />
        </div>
      )}
    </>
  );
};

export default S12;
