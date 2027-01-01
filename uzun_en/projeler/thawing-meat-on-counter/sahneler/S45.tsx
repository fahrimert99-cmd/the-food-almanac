// Sahne 45
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      {/* üstteki kutu yazısı kadraj dışında */}
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 88, 1760], [20, 110, 1680])}>
        <Etiket t={t} bas={K(1, "refreeze it")} capa={[560, 640]} konum={[1210, 890]} metin="REFREEZE RAW" renk={RENK.yesil} boyut={32} />
        {/* alttaki kavanozun anlamsız yazısı kavanoz rengiyle örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d="M 198 962 L 252 956 L 270 990 L 262 1006 L 212 1008 Z" fill="rgb(189,179,180)" stroke="rgb(189,179,180)" strokeWidth={6} strokeLinejoin="round" />
        </svg>
      </Kamera>
      <Baslik t={t} bas={K(0, "thawed")} metin={b.satirlar[0]} x={1510} y={200} boyut={96} renk={RENK.lacivert} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "yes")} vurgu="YES" not={b.not} x={1480} y={290} boyut={150} genislik={460} renk={RENK.yesil} />
      <Not t={t} bas={K(1, "without cooking")} metin="No need to cook it first" x={1480} y={580} hiza="orta" boyut={40} agirlik={800} genislik={640} />
      <Not t={t} bas={K(1, "may lose")} metin="may lose some quality" x={1480} y={660} hiza="orta" boyut={40} renk={RENK.mercan} genislik={640} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S45;
