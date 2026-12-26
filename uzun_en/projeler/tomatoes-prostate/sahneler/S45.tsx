// Sahne 45 — alışkanlık 4: çiğ domates de olur.
import React from "react";
import { ANTON, Baslik, Ikon, Kamera, Liste, Not, Panel, RENK, SP, einout, eout, ilerle, kelimeZamani, pencereAra, pop } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "Four"), 0.45);
  const z = einout(ilerle(t, 0, s.sure + 0.7));
  const tAdd = K(3, "They add");
  return (
    <>
      {/* pencere sola taşar: tabak sağa kayar, solda yazı alanı açılır */}
      <Kamera gorsel="tam/45" pencere={pencereAra([-320, 0, 1920], [-280, 20, 1860], z)} sinirla={false} />
      <Panel a={1} taraf="sol" genislik={820} opak={1} />
      <div style={{ position: "absolute", left: 80, top: 130, width: 100, height: 100, borderRadius: "50%", background: RENK.altin, color: "#fff",
        display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 56, opacity: al, transform: `scale(${sc})` }}>4</div>
      <Baslik t={t} bas={K(1, "Keep raw")} metin="KEEP RAW" x={76} y={330} boyut={104} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "love them")} metin="IF YOU LOVE THEM" x={80} y={438} boyut={58} renk={RENK.koyuYesil} />
      <div style={{ opacity: eout(ilerle(t, K(2, "weren't"), 0.4)) * (1 - ilerle(t, tAdd - 0.35, 0.3)) }}>
        <Baslik t={t} bas={K(2, "weren't")} metin="NO CLEAR LINK" x={80} y={580} boyut={72} renk={RENK.gri} />
        <Not t={t} bas={K(2, "prostate")} metin="with prostate cancer risk" x={82} y={630} boyut={34} />
        <Not t={t} bas={K(2, "pooled")} metin="in the pooled analysis" x={82} y={678} boyut={30} renk={RENK.gri} />
        <Ikon t={t} bas={K(2, "fine vegetable")} ad="onay" x={122} y={820} boyut={84} />
        <Baslik t={t} bas={K(2, "fine vegetable")} metin="A FINE VEGETABLE" x={186} y={820} boyut={46} renk={RENK.koyuYesil} />
      </div>
      <Liste t={t} x={80} y={580} aralik={96} boyut={44} isaret="onay" ogeler={[
        { bas: K(3, "color"), metin: "COLOR" },
        { bas: K(3, "moisture"), metin: "MOISTURE" },
        { bas: K(3, "flavor"), metin: "FLAVOR" },
      ]} />
      <Not t={t} bas={K(3, "sandwiches")} metin="in sandwiches and salads" x={82} y={880} boyut={34} />
    </>
  );
};

export default S45;
