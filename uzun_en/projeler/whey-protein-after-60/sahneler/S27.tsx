// Sahne 27 — yeni güçsüzlük varsa: toz almadan önce doktora.
import React from "react";
import { Baslik, Ikon, INTER, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop,
  Etiket, kagit } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTub = K(0, "don't just");
  const tDr = K(1, "Tell your doctor");
  const [sc, al] = pop(t, tDr, 0.5);
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 30, 1860], [30, 60, 1760])}>
        {/* sol üstteki anlamsız iki küre ve ışık izi kâğıtla örtülür */}
        <div style={{ position: "absolute", left: 130, top: 40, width: 380, height: 180,
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${kagit(1)} 0%, ${kagit(1)} 70%, ${kagit(0)} 100%)` }} />
        <Etiket renk={RENK.koyuYesil} t={t} bas={tTub} metin="NOT JUST A TUB" capa={[950, 470]} konum={[770, 190]} bitis={tDr - 0.2} />
        <Etiket renk={RENK.koyuYesil} t={t} bas={tDr} metin="SEE YOUR DOCTOR" capa={[650, 400]} konum={[300, 300]} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} taraf="sag" genislik={1020} opak={0.98} />
      <Baslik renk={RENK.lacivert} t={t} bas={0.3} metin="NEW WEAKNESS?" x={1470} y={230} boyut={92} hiza="orta" />
      <Liste t={t} x={1160} y={340} aralik={112} boyut={40} isaret="nokta" genislik={700} ogeler={[
        { bas: K(0, "lost weight"), metin: "Weight loss without trying", renk: RENK.altin },
        { bas: K(0, "feel weaker"), metin: "Feeling weaker", renk: RENK.altin },
        { bas: K(0, "trouble getting"), metin: "Trouble getting up", renk: RENK.altin },
      ]} />
      <Baslik t={t} bas={tDr} metin="GET CHECKED" x={1470} y={770} boyut={104} renk={RENK.koyuYesil} hiza="orta" />
      <Ikon t={t} bas={K(1, "proper check")} ad="onay" x={1470} y={895} boyut={96} />
      {al > 0 && (
        <div style={{ position: "absolute", left: 1470, top: 668, transform: `translate(-50%,0) scale(${sc})`, opacity: al,
          whiteSpace: "nowrap", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 4, color: RENK.altin }}>THESE SIGNS</div>
      )}
    </>
  );
};

export default S27;
