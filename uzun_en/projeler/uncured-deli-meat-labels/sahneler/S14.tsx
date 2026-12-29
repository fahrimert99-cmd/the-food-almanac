// Sahne 14 — 2019 dilekçesi: zarf ve dosya.
import React from "react";
import { Hap, IkonYol, INTER, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kurum = [
    { metin: "CENTER FOR SCIENCE IN THE PUBLIC INTEREST", bas: K(0, "Center"), y: 670, renk: RENK.yesil },
    { metin: "CONSUMER REPORTS", bas: K(0, "Consumer"), y: 790, renk: RENK.altin },
  ];
  const [sc, al] = pop(t, K(0, "Department"), 0.5);
  const [s2, a2] = pop(t, K(1, "misleads"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1840])} />
      <VurguRozet t={t} bas={K(0, "2019")} vurgu="2019" not="a petition" x={1390} y={150} genislik={330} />
      {kurum.map((k) => {
        const [s1, a1] = pop(t, k.bas, 0.5);
        return (
          <div key={k.metin} style={{ position: "absolute", left: 520, top: k.y, opacity: a1, transform: `translate(-50%, -50%) scale(${s1})` }}>
            <Hap metin={k.metin} renk={k.renk} boyut={25} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 1400, top: 390, opacity: al, transform: `translate(-50%, -50%) scale(${sc})` }}>
        <Hap metin="ASKED USDA FOR A CHANGE" renk={RENK.lacivert} boyut={28} />
      </div>
      {/* savları zeminli kartta: dosyanın kenar çizgileri yazıyı bozmasın */}
      <div style={{ position: "absolute", left: 1400, top: 470, width: 500, padding: "18px 24px 22px", textAlign: "center", opacity: a2,
        transform: `translate(-50%, 0) scale(${s2})`, background: "#FCF8EC", border: `4px solid ${RENK.mercan}`, borderRadius: 26,
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)", fontFamily: INTER, fontWeight: 800, fontSize: 32, lineHeight: 1.35, color: RENK.lacivert }}>
        <IkonYol ad="uyari" boyut={52} renk={RENK.mercan} />
        <div>Their argument: the wording misleads shoppers</div>
      </div>
    </>
  );
};

export default S14;
