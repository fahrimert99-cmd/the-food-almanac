// Sahne 22 — antrenmanla kreatin / tek başına kreatin; küçük gruplar uyarısı.
import React from "react";
import { Etiket, INTER, Kamera, Liste, Panel, RENK, SP, VurguRozet, eout, ilerle, kelimeZamani, sol } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tUp = K(0, "upper body"), tLean = K(0, "lean mass");
  const tAlone = K(1, "Creatine alone"), tSlight = K(1, "lean mass"), tBarely = K(1, "barely");
  const tSmall = K(2, "each group"), t15 = K(2, "15 people"), tBig = K(2, "larger study");
  const z = ilerle(t, 0, s.sure);
  const bas1 = c[1].bas - 0.3, bas2 = c[2].bas - 0.3;
  const baslik = (bas: number, bitis: number, metin: string) => (
    <div style={{ position: "absolute", left: 1330, top: 300, opacity: eout(ilerle(t, bas, 0.4)) * sol(t, bitis), fontFamily: INTER,
      fontWeight: 800, fontSize: 30, letterSpacing: 3, color: RENK.altin, whiteSpace: "nowrap" }}>{metin}</div>
  );
  return (
    <>
      {/* görsel sola kaydırılır: sağda liste için yer açılır */}
      <Kamera gorsel="tam/22" sinirla={false} pencere={[400 + 20 * z, 30 + 14 * z, 1900 - 70 * z]}>
        <Etiket t={t} bas={K(0, "Creatine")} bitis={bas1} capa={[1420, 750]} konum={[1380, 970 - 60]} metin="CREATINE" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.7))} genislik={750} opak={0.97} />
      {baslik(K(0, "with training"), bas1, "WITH TRAINING")}
      <Liste t={t} x={1330} y={380} boyut={34} aralik={130} genislik={540} isaret="onay"
        ogeler={[{ bas: tUp, metin: "Upper-body strength", bitis: bas1 }, { bas: tLean, metin: "Lean mass, arms + legs", bitis: bas1 }]} />
      {baslik(tAlone, bas2, "CREATINE ALONE")}
      <Liste t={t} x={1330} y={380} boyut={34} aralik={130} genislik={540} isaret="nokta"
        ogeler={[{ bas: tSlight, metin: "Lean mass: slight help", renk: RENK.altin, bitis: bas2 },
          { bas: tBarely, metin: "Strength: barely moved", renk: RENK.gri, bitis: bas2 }]} />
      {baslik(tSmall, 1e9, "SMALL GROUPS")}
      <VurguRozet t={t} bas={t15} vurgu="≈ 15" not="people in each group" x={1590} y={380} genislik={460} boyut={140} />
      <Liste t={t} x={1330} y={680} boyut={32} genislik={560} isaret="nokta"
        ogeler={[{ bas: tBig, metin: "Details could shift", renk: RENK.altin }]} />
    </>
  );
};

export default S22;
