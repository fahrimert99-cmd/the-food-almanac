// Sahne 35 — doz uyarısı: dört kivi, üç gün, finansman.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const not = K(1, "note"), son = K(3, "it hints");
  const hap = (bas: number, metin: string, x: number, top: number, renk: string, bitis = 1e9) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top, opacity: al * sol(t, bitis), transform: `translate(-50%,0) scale(${sc})` }}>
        <Hap metin={metin} renk={renk} boyut={28} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [40, 20, 1840], [110, 60, 1700])}>
        <Etiket t={t} bas={K(2, "four kiwis")} bitis={son - 0.2} capa={[760, 570]} konum={[560, 300]} metin="4 KIWIS" renk={RENK.yesil} />
      </Kamera>
      {hap(K(0, "colon"), "COLON HELD MORE", 260, 260, RENK.altin, not - 0.1)}
      {hap(K(0, "stools"), "LOOSER STOOLS", 260, 370, RENK.yesil, not - 0.1)}
      <BaslikBlok t={t} bas={not} satirlar={["NOTE", "THE DOSE"]} x={250} y={220} hiza="orta" boyut={92} bitis={son - 0.2} />
      <VurguRozet t={t} bas={K(2, "four kiwis")} vurgu="4" not="kiwis a day" x={1650} y={180} genislik={340} bitis={son - 0.2} />
      <VurguRozet t={t} bas={K(2, "three days")} vurgu="3 DAYS" not="that was all" x={1650} y={450} genislik={340} boyut={80} bitis={son - 0.2} />
      {hap(K(2, "zespri"), "ZESPRI PAID", 260, 720, RENK.mercan, son - 0.2)}
      <Panel a={eout(ilerle(t, son - 0.2, 0.6))} genislik={720} />
      <BaslikBlok t={t} bas={K(3, "how kiwi works")} satirlar={["A HINT AT", "HOW IT WORKS"]} x={1590} y={300} hiza="orta" boyut={82} />
      <BaslikBlok t={t} bas={K(3, "not what")} satirlar={["NOT WHAT", "2 A DAY WILL DO"]} x={1590} y={600} hiza="orta" boyut={70} renkler={[RENK.mercan, RENK.mercan]} />
    </>
  );
};

export default S35;
