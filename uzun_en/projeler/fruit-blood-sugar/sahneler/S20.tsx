// Sahne 20 — 63 yeni tanı almış yetişkin; herkese beslenme danışmanlığı.
import React from "react";
import { Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [20, 10, 1860], [80, 44, 1760])}>
        <Etiket t={t} bas={K(1, "nutrition")} capa={[1200, 355]} konum={[960, 700]} metin="COUNSELING FOR ALL" renk={RENK.yesil} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "63")} vurgu="63" not="adults enrolled" x={720} y={36} genislik={340} boyut={100} />
      <VurguRozet t={t} bas={K(0, "diagnosed")} vurgu="TYPE 2" not="diabetes, just diagnosed" x={1180} y={36} genislik={440} boyut={100}
        renk={RENK.lacivert} />
    </>
  );
};

export default S20;
