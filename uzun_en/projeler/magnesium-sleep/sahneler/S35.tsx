// Sahne 35 — gece komodini: bazıları biraz daha çabuk uyuyabilir; diyet ipucu kesin bilgi değil.
import React from "react";
import { Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ikinci = s.cumleler[1].bas - 0.15;
  const hap = (bas: number, metin: string, x: number, y: number, renk: string, bitis = ikinci) => {
    const [sc, al] = pop(t, bas, 0.55);
    return (
      <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al * sol(t, bitis) }}>
        <Hap metin={metin} renk={renk} boyut={34} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [130, 80, 1700])} />
      {hap(K(0, "may help"), "MAY HELP SOME PEOPLE", 560, 540, RENK.yesil)}
      {hap(K(0, "fall asleep"), "FALL ASLEEP A BIT SOONER", 560, 640, RENK.yesil)}
      {hap(K(0, "diet is low"), "ESPECIALLY: DIET LOW IN MAGNESIUM", 560, 750, RENK.altin, 1e9)}
      <VurguRozet t={t} bas={K(1, "hint")} vurgu="A HINT" not="not an established fact" x={520} y={420} genislik={440} boyut={112} />
    </>
  );
};

export default S35;
