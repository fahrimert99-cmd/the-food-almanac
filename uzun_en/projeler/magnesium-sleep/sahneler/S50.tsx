// Sahne 50 — idrar söktürücüler ve mide asidi ilaçları magnezyumu etkileyebilir.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t2 = K(1, "long-term");
  const ok = (bas: number, x: number, yazi: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: 140, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al * sol(t, t2),
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, padding: "4px 36px 10px", whiteSpace: "nowrap",
        fontFamily: ANTON, fontSize: 72, color: renk }}>{yazi}</div>
    );
  };
  const [sd, ad] = pop(t, K(0, "depending"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [40, 30, 1840], [90, 50, 1740])}>
        <Etiket t={t} bas={K(0, "Water pills")} bitis={t2} capa={[660, 560]} konum={[330, 400]} metin="WATER PILLS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "acid reducers")} capa={[820, 480]} konum={[420, 290]} metin="ACID REDUCERS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "proton")} capa={[660, 600]} konum={[380, 850]} metin="PROTON PUMP INHIBITORS" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} bas={t2} metin={s.meta.etiket!} />
      {ok(K(0, "raise"), 800, "↑ RAISE", RENK.koyuYesil)}
      {ok(K(0, "lower"), 1180, "↓ LOWER", RENK.mercan)}
      <div style={{ position: "absolute", left: 990, top: 232, transform: `translate(-50%, -50%) scale(${sd})`, opacity: ad * sol(t, t2),
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: RENK.lacivert, whiteSpace: "nowrap" }}>DEPENDS ON THE TYPE</div>
      <VurguRozet t={t} bas={K(1, "lower it")} vurgu="↓ MAGNESIUM" x={1480} y={130} genislik={540} boyut={72} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "more than a year")} vurgu="1+ YEAR" not="usually after more than a year" x={1480} y={290} genislik={420} boyut={84} />
    </>
  );
};

export default S50;
