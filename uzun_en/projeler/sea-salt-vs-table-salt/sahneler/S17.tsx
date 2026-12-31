// Sahne 17 — potasyum ve demir de az; koyu renk yine yetmiyor.
import React from "react";
import { Etiket, INTER, Kamera, Liste, Baslik, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tRenk = K(2, "A darker");
  const a = eout(ilerle(t, tRenk, 0.5));
  const aOk = eout(ilerle(t, K(2, "more minerals"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [120, 40, 1800], [120, 80, 1720])}>
        <Etiket t={t} bas={c[0].bas + 0.3} capa={[560, 850]} konum={[300, 970 - 80]} metin="PINK SALT" renk={RENK.mercan} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} genislik={880} />
      <Liste t={t} x={1180} y={250} aralik={110} boyut={42} isaret="nokta" genislik={700} ogeler={[
        { bas: K(0, "Potassium"), metin: "POTASSIUM  ≈ 12 mg", renk: RENK.altin },
        { bas: K(0, "iron"), metin: "IRON  < 0.5 mg", renk: RENK.altin },
      ]} />
      <Baslik t={t} bas={K(1, "very small")} bitis={tRenk - 0.2} metin="VERY SMALL" x={1500} y={570} boyut={104} hiza="orta" renk={RENK.mercan} />
      <Baslik t={t} bas={K(1, "what an adult")} bitis={tRenk - 0.2} metin="next to daily needs" x={1500} y={670} boyut={36} hiza="orta" font="inter" renk={RENK.lacivert} agirlik={700} />
      {/* renk şeridi: açıktan koyuya */}
      <div style={{ position: "absolute", left: 1180, top: 520, width: 660, opacity: a, fontFamily: INTER, fontWeight: 800, color: RENK.lacivert }}>
        <div style={{ height: 56, borderRadius: 28, border: `3px solid ${RENK.lacivert}`, background: "linear-gradient(to right, #F6D9DA, #C4606C)" }} />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, marginTop: 14 }}>
          <span>LIGHTER</span><span>DARKER</span>
        </div>
        <div style={{ opacity: aOk, textAlign: "center", fontSize: 34, marginTop: 26, color: RENK.koyuYesil }}>MORE MINERALS →</div>
      </div>
      <Baslik t={t} bas={K(2, "not enough")} metin="STILL NOT ENOUGH" x={1510} y={800} boyut={74} hiza="orta" renk={RENK.mercan} />
    </>
  );
};

export default S17;
