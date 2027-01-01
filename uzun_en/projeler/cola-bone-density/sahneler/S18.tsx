// Sahne 18 — erkeklerde bağlantı yok.
import React from "react";
import { Etiket, Ikon, Kamera, BaslikBlok, Hap, VurguRozet, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const satirlar = [{ ad: "HIP", bas: K(0, "hip"), y: 700 }, { ad: "SPINE", bas: K(0, "spine"), y: 820 }];
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 30, 1860], [0, 60, 1780])}>
        <Etiket t={t} bas={K(0, "cola")} capa={[465, 300]} konum={[800, 240]} metin="COLA" renk={RENK.altin} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "1,125")} vurgu="1,125" not="men in the study" x={1500} y={130} genislik={420} />
      <BaslikBlok t={t} bas={K(0, "not linked")} satirlar={b.satirlar} x={1500} y={450} boyut={100} hiza="orta" />
      {satirlar.map((r) => {
        const [sc, al] = pop(t, r.bas, 0.5);
        return (
          <React.Fragment key={r.ad}>
            <div style={{ position: "absolute", left: 1470, top: r.y - 32, opacity: al, transform: `scale(${sc})` }}>
              <Hap metin={`${r.ad}: NO LINK`} renk={RENK.mercan} boyut={32} />
            </div>
            <Ikon t={t} bas={r.bas} ad="carpi" x={1405} y={r.y} boyut={76} zemin={RENK.mercan} />
          </React.Fragment>
        );
      })}
    </>
  );
};

export default S18;
