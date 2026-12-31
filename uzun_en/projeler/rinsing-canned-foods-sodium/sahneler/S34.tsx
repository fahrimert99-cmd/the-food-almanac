// Sahne 34 — evde pişirme ile konserve: ikisi de iyi.
import React from "react";
import { BaslikBlok, GorselKart, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(1, "big batch"), metin: "BIG BATCH", x: 250, y: 500, renk: RENK.yesil },
    { bas: K(1, "freeze"), metin: "FREEZE PORTIONS", x: 250, y: 590, renk: RENK.yesil },
    { bas: K(2, "saves time"), metin: "SAVES TIME", x: 1690, y: 840, renk: RENK.altin },
    { bas: K(3, "Both"), metin: "BOTH ARE GOOD", x: 250, y: 800, renk: RENK.koyuYesil },
  ];
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 24, 1820])} />
      <BaslikBlok t={t} bas={K(0, "only added salt")} satirlar={["ONLY THE", "SALT YOU ADD"]} x={60} y={160} boyut={72} />
      <GorselKart t={t} bas={K(2, "A can")} gorsel="tam/29" kirp={[1166, 505, 1474, 947]} x={1700} y={610} w={230} h={330} aci={3} />
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: h.x, top: h.y, opacity: al, transform: `translate(-50%, 0) scale(${sc})` }}>
            <Hap metin={h.metin} renk={h.renk} />
          </div>
        );
      })}
    </>
  );
};

export default S34;
