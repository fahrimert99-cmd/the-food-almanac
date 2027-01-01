// Sahne 18 — yarım kilo kıyma: yüzeydeki bakteri yaklaşık 1,5–3 kat arttı.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Not, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const m = s.meta;
  const tBaslik = K(1, "one pound");
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1820])}>
        <Etiket t={t} bas={K(0, "smaller packages")} capa={[600, 640]} konum={[620, 905]} metin="SMALLER PACKAGE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "surface")} capa={[400, 300]} konum={[900, 130]} metin="SURFACE BACTERIA" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, c[1].bas - 0.3, 0.6))} taraf="sag" genislik={760} opak={0.9} />
      <BaslikBlok t={t} bas={tBaslik} satirlar={m.baslik?.satirlar ?? []} x={1550} y={270} boyut={108} hiza="orta" />
      <Not t={t} bas={tBaslik + 0.5} metin="ground beef" x={1550} y={470} boyut={36} hiza="orta" genislik={500} agirlik={800} renk={RENK.altin} />
      <VurguRozet t={t} bas={K(1, "one and a half")} vurgu="1.5–3×" not="roughly · bacteria on the surface" x={1550} y={560} genislik={520}
        boyut={150} renk={RENK.mercan} />
      {m.etiket && (
        <div style={{ position: "absolute", left: 1240, top: 820, width: 700 }}>
          <KaynakEtiketi t={t} metin={m.etiket} bas={K(1, "tests found")} y={0} />
        </div>
      )}
    </>
  );
};

export default S18;
