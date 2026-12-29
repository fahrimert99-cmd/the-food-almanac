// Sahne 43 — kısa yeme penceresi: saat ve tabaklar solda, metin sağda.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Panel, RENK, SP, eout, ilerle, kameraYolu, kagit, kelimeZamani, pop } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler, b = s.meta.baslik!;
  const cik = c[1].bas - 0.1;
  const [s1, a1] = pop(t, K(0, "harder"), 0.5);
  const [s2, a2] = pop(t, K(0, "fewer chances"), 0.5);
  const hap = (y: number, sc: number, a: number, metin: string, renk: string) => (
    <div style={{ position: "absolute", left: 1480, top: y, transform: `translate(-50%, 0) scale(${sc})`, opacity: a * (1 - ilerle(t, cik, 0.3)), whiteSpace: "nowrap" }}>
      <Hap metin={metin} renk={renk} />
    </div>
  );
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1800])}>
        {/* saat kadranındaki sahte yazı */}
        <div style={{ position: "absolute", left: 478, top: 178, width: 80, height: 30, background: `radial-gradient(ellipse, #FAFAF6 0%, #FAFAF6 60%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={K(0, "short eating window")} capa={[640, 230]} konum={[970, 130]} metin="SHORT EATING WINDOW" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "protein food")} capa={[300, 640]} konum={[280, 920]} metin="FISH + EGG" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "each meal")} capa={[800, 610]} konum={[810, 920]} metin="BEANS + EGG" renk={RENK.yesil} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.3, 0.6))} genislik={760} opak={0.7} />
      {hap(380, s1, a1, "HARDER TO GET ENOUGH", RENK.mercan)}
      {hap(480, s2, a2, "FEWER CHANCES TO EAT", RENK.mercan)}
      <BaslikBlok t={t} bas={K(1, "solid protein")} satirlar={b.satirlar} x={1480} y={400} boyut={110} hiza="orta" />
    </>
  );
};

export default S43;
