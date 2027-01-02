// Sahne 50 — kıyma 160 F, tavuk/hindi 165 F.
import React from "react";
import { Etiket, Kamera, KaynakEtiketi, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 30, 1880], [30, 60, 1760])}>
        <Etiket t={t} bas={K(0, "Ground beef")} capa={[380, 450]} konum={[330, 230]} metin="GROUND MEAT" renk={RENK.mercan} boyut={30} />
        <Etiket t={t} bas={K(1, "poultry")} capa={[860, 440]} konum={[900, 230]} metin="POULTRY" renk={RENK.altin} boyut={30} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} genislik={900} opak={1} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "160")} vurgu="160°F" not="ground beef and other ground red meat" x={1540} y={180} genislik={600} boyut={160} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "165")} vurgu="165°F" not="all poultry, ground included" x={1540} y={530} genislik={600} boyut={160} renk={RENK.koyuYesil} />
    </>
  );
};

export default S50;
