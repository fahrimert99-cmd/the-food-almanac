// Sahne 9 — süzme ve durulama süreleri. Pencere alt sağdaki imzayı (y ≥ 975) dışarıda tutar.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const satir = s.meta.baslik?.satirlar ?? ["DRAIN 2 MIN", "RINSE 10 SEC"];
  const [sc, al] = pop(t, K(1, "two more minutes"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1724], [12, 0, 1670])}>
        <Etiket t={t} bas={K(0, "colander")} capa={[330, 410]} konum={[230, 100]} metin="COLANDER" renk={RENK.lacivert} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.5))} genislik={620} opak={0.9} />
      <Baslik t={t} bas={K(0, "two minutes")} metin={satir[0]} x={1860} y={300} boyut={100} renk={RENK.lacivert} hiza="sag" />
      <Baslik t={t} bas={K(1, "ten seconds")} metin={satir[1]} x={1860} y={430} boyut={100} renk={RENK.koyuYesil} hiza="sag" />
      <div style={{ position: "absolute", right: 60, top: 540, transform: `scale(${sc})`, transformOrigin: "100% 50%", opacity: al }}>
        <Hap metin="+ 2 MIN DRAINING" renk={RENK.altin} boyut={32} />
      </div>
      <Not t={t} bas={K(2, "anyone")} metin="simple steps to copy at home" x={1860} y={660} hiza="sag" genislik={520} />
    </>
  );
};

export default S09;
