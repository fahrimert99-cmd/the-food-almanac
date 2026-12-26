// Sahne 17 — düzenli içenler ve ara sıra içenler; damardan kafeinde benzer tepki.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Ortalanmış, yaylanarak gelen hap.
const P: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk?: string; boyut?: number; bitis?: number }> = ({
  t, bas, metin, x, y, renk = RENK.altin, boyut = 30, bitis = 1e9,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  return a <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tDaily = K(0, "every day"), tNo = K(0, "no rise"), tOcc = K(0, "occasional drinkers"), tDid = K(0, "did");
  const tVein = K(1, "straight into a vein"), tBoth = K(1, "both groups");
  const tSus = K(2, "suspected"), tOther = K(2, "other ingredients");
  const b1 = c[1].bas - 0.2, b2 = c[2].bas - 0.2, X = 1575;
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1780])}>
        <Etiket t={t} bas={tDaily} metin="EVERY DAY" capa={[470, 640]} konum={[320, 290]} renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={tOcc} metin="OCCASIONAL" capa={[810, 600]} konum={[900, 290]} renk={RENK.mercan} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={0.4} satirlar={s.meta.baslik!.satirlar} x={X} y={220} boyut={104} hiza="orta" bitis={b1} />
      <P t={t} bas={tNo} metin="DAILY: NO RISE" x={X} y={540} renk={RENK.yesil} boyut={36} bitis={b1} />
      <P t={t} bas={tDid} metin="OCCASIONAL: ROSE" x={X} y={650} renk={RENK.mercan} boyut={36} bitis={b1} />
      <BaslikBlok t={t} bas={tVein} satirlar={["CAFFEINE", "BY VEIN"]} x={X} y={300} boyut={104} hiza="orta" bitis={b2} />
      <P t={t} bas={tBoth} metin="BOTH GROUPS REACTED" x={X} y={600} boyut={34} bitis={b2} />
      <Not t={t} bas={tSus} metin="The researchers suspected" x={X} y={240} hiza="orta" genislik={600} boyut={36} />
      <BaslikBlok t={t} bas={tOther} satirlar={["OTHER", "INGREDIENTS"]} x={X} y={390} boyut={104} hiza="orta" />
    </>
  );
};

export default S17;
