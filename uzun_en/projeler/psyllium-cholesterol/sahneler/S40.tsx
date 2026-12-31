// Sahne 40 — besinlerdeki lif: yetişkinler için günde 22–34 g.
import React from "react";
import { BaslikBlok, Etiket, Hap, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// x,y = merkez
const PopHap: React.FC<{ t: number; bas: number; metin: string; renk: string; x: number; y: number; boyut?: number }> = ({
  t, bas, metin, renk, x, y, boyut = 34,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `translate(-50%, -50%) scale(${sc})`, whiteSpace: "nowrap" }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 25, 1840])}>
        <Etiket t={t} bas={K(0, "food")} capa={[420, 240]} konum={[790, 150]} metin="OATS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "fiber")} capa={[280, 510]} konum={[150, 780]} metin="BEANS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "counts")} capa={[760, 790]} konum={[1110, 900]} metin="GREENS" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "Federal")} />}
      <BaslikBlok t={t} bas={0.3} satirlar={b.satirlar} x={1540} y={200} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "22")} vurgu={b.vurgu!} not={b.not} x={1540} y={400} genislik={520} boyut={130} />
      <PopHap t={t} bas={K(1, "depending on")} metin="DEPENDS ON AGE AND SEX" renk={RENK.lacivert} x={1540} y={720} boyut={30} />
      <PopHap t={t} bas={K(1, "some older")} metin="SOME OLDER ADULTS FALL SHORT" renk={RENK.mercan} x={1540} y={820} boyut={30} />
    </>
  );
};

export default S40;
