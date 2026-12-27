// Sahne 2 — "ama": yeni derlemeler taze ette de küçük risk görüyor.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1840])}>
        {/* görseldeki dikey ton farkı yumuşatılır */}
        <div style={{ position: "absolute", left: 1281, top: 0, width: 420, height: 1080,
          background: "linear-gradient(to right, rgba(248,245,233,1), rgba(248,245,233,0))" }} />
        <Etiket t={t} bas={K(0, "there")} capa={[620, 730]} konum={[1080, 900]} metin="FRESH MEAT" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={0.05} satirlar={s.meta.baslik?.satirlar ?? []} x={1450} y={270} boyut={130} hiza="orta" />
      <Not t={t} bas={K(0, "newer reviews")} metin="Newer reviews see" x={1450} y={400} hiza="orta" boyut={42} />
      <VurguRozet t={t} bas={K(0, "small risk")} vurgu="SMALL RISK" not="there too" x={1450} y={490} genislik={560} renk={RENK.mercan} />
    </>
  );
};

export default S02;
