import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const adim = [["MONTHS", K(0, "months"), RENK.altin], ["YEARS", K(1, "years"), RENK.koyuYesil]] as const;
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/32", kirp: [740, 440, 1140, 740] },
        { gorsel: "tam/33", kirp: [400, 250, 1360, 970] },
        { gorsel: "tam/35", kirp: [0, 90, 1280, 1050] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", alignItems: "center", gap: 24 }}>
        {adim.map(([m, b, r], i) => {
          const [sc, al] = pop(t, b, 0.5);
          return (
            <React.Fragment key={m}>
              {i > 0 && <span style={{ opacity: al, fontSize: 44, color: RENK.altin, fontWeight: 800 }}>→</span>}
              <div style={{ opacity: al, transform: `scale(${sc})` }}><Hap metin={m} renk={r} boyut={34} /></div>
            </React.Fragment>
          );
        })}
      </div>
    </>
  );
};

export default S31;
