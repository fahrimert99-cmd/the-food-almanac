// Sahne 54 — beşinci madde: başlamadan diz ağrısını 0–10 puanla, not al, her ay bak.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Liste, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOnce = K(1, "Before");
  const tPuan = K(1, "rate");
  const tSifir = K(1, "zero"), tOn = K(1, "ten");
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 24, 1840])}>
        {/* sahte sayfa numaralarını örten yamalar */}
        {[[398, 912], [836, 878]].map(([x, y]) => (
          <div key={x} style={{ position: "absolute", left: x - 30, top: y - 24, width: 60, height: 48,
            background: "radial-gradient(ellipse, #F0ECDF 0%, #F0ECDF 45%, rgba(240,236,223,0) 72%)" }} />
        ))}
        <Etiket t={t} bas={K(1, "note")} capa={[760, 420]} konum={[560, 640]} metin="NOTE IT DOWN" renk={RENK.altin} boyut={32} />
      </Kamera>
      <Panel a={1} genislik={1100} opak={0.98} />
      <VurguRozet t={t} bas={0.05} bitis={tOnce - 0.1} vurgu="5" x={1500} y={330} boyut={180} genislik={260} />
      <BaslikBlok t={t} bas={tOnce} satirlar={s.meta.baslik?.satirlar ?? ["WRITE IT", "DOWN"]} x={1500} y={190} boyut={96} hiza="orta" />
      <div style={{ position: "absolute", left: 1150, top: 400, width: 700, textAlign: "center", fontFamily: INTER, fontWeight: 800,
        fontSize: 32, color: RENK.lacivert, opacity: eout(ilerle(t, tPuan, 0.4)) }}>KNEE PAIN, 0 TO 10</div>
      {Array.from({ length: 11 }, (_, i) => {
        const [sc, al] = pop(t, tSifir + (i / 10) * Math.max(0.3, tOn - tSifir), 0.35);
        return (
          <div key={i} style={{ position: "absolute", left: 1150 + i * 64, top: 462, width: 56, height: 56, borderRadius: "50%",
            opacity: al, transform: `scale(${sc})`, display: "flex", alignItems: "center", justifyContent: "center",
            background: RENK.lacivert, color: "#fff", fontFamily: INTER, fontWeight: 800, fontSize: 26 }}>{i}</div>
        );
      })}
      <Liste t={t} x={1180} y={580} aralik={94} boyut={38} isaret="nokta" genislik={660} ogeler={[
        { bas: K(1, "how far"), metin: "How far you can walk" },
        { bas: K(1, "how stairs"), metin: "How stairs feel" },
        { bas: K(2, "Check"), metin: "Check again each month", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S54;
