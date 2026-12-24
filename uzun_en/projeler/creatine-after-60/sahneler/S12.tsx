// Sahne 12 — herkes antrenman yaptı; kreatin ve plasebo; antrenman etkisi tozun etkisinden ayrılır.
import React from "react";
import { ANTON, Etiket, Hap, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const [sc, al] = pop(t, K(0, "trained"), 0.5);
  const a = al * sol(t, c[2].bas - 0.2);
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [30, 20, 1860], [110, 60, 1720])}>
        <Etiket t={t} bas={K(1, "creatine")} capa={[650, 440]} konum={[300, 320]} metin="CREATINE" renk={RENK.yesil} boyut={38} />
        <Etiket t={t} bas={K(1, "placebo")} capa={[1230, 440]} konum={[1640, 320]} metin="PLACEBO" renk={RENK.gri} boyut={38} />
      </Kamera>
      {a > 0 && (
        <div style={{ position: "absolute", left: 960, top: 100, transform: `translate(-50%, 0) scale(${sc})`, opacity: a,
          background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "4px 44px 10px", fontFamily: ANTON, fontSize: 64,
          whiteSpace: "nowrap" }}>EVERYONE TRAINED</div>
      )}
      <Not t={t} bas={K(1, "nothing active")} metin="Looks alike, nothing active" x={1670} y={600} hiza="orta" genislik={270} boyut={32} agirlik={800} />
      {[{ bas: K(2, "training"), metin: "TRAINING EFFECT", renk: RENK.lacivert, x: 560 },
        { bas: K(2, "from the effect"), metin: "POWDER EFFECT", renk: RENK.altin, x: 1360 }].map((o) => {
        const [sh, ah] = pop(t, o.bas, 0.5);
        return (
          <div key={o.metin} style={{ position: "absolute", left: o.x, top: 110, transform: `translate(-50%, 0) scale(${sh})`, opacity: ah }}>
            <Hap metin={o.metin} renk={o.renk} boyut={36} />
          </div>
        );
      })}
      {(() => {
        const [sv, av] = pop(t, K(2, "separated"), 0.5);
        return <div style={{ position: "absolute", left: 960, top: 108, transform: `translate(-50%, 0) scale(${sv})`, opacity: av,
          fontFamily: ANTON, fontSize: 54, color: RENK.altin }}>VS</div>;
      })()}
    </>
  );
};

export default S12;
