// Sahne 45
import React from "react";
import { AltSis, Hap, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Senkron hap (ekran koordinatı, x/y = merkez)
const H: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string; renk: string; boyut?: number }> = ({
  t, bas, bitis = 1e9, x, y, metin, renk, boyut = 30,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 30, 1780])} />
      <AltSis yukseklik={330} a={0.9} />
      <H t={t} bas={K(0, "rural China")} x={320} y={170} metin="RURAL CHINA" renk={RENK.mercan} boyut={34} />
      <VurguRozet t={t} bas={K(0, "21,000")} vurgu="≈21,000" not="people in the trial" x={1260} y={150} genislik={440} />
      <H t={t} bas={K(0, "past stroke")} x={1260} y={410} metin="PAST STROKE" renk={RENK.lacivert} />
      <H t={t} bas={K(0, "older")} x={1260} y={495} metin="OR OLDER + HIGH BP" renk={RENK.lacivert} />
      <H t={t} bas={K(0, "regular salt")} x={520} y={885} metin="REGULAR SALT" renk={RENK.gri} boyut={38} />
      <H t={t} bas={K(0, "regular salt") + 0.5} x={820} y={885} metin="VS" renk={RENK.altin} boyut={28} />
      <H t={t} bas={K(0, "substitute")} x={1220} y={860} metin="SUBSTITUTE" renk={RENK.yesil} boyut={38} />
      <H t={t} bas={K(0, "one quarter")} x={1220} y={928} metin="¼ POTASSIUM CHLORIDE" renk={RENK.yesil} boyut={26} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S45;
