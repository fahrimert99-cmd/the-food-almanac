// Sahne 52 — durulama az işe yarar; bol su + süzme ya da ön haşlama: yaklaşık yarısı.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSu = K(1, "Plenty of water");
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(1, "drain")} capa={[730, 680]} konum={[260, 610]} metin="DRAIN IT" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "parboiling")} capa={[1320, 790]} konum={[1330, 420]} metin="OR PARBOIL FIRST" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Rinsing")} bitis={tSu - 0.4} satirlar={["RINSING", "DOES LITTLE"]} x={70} y={230} boyut={84}
        adim={K(0, "little") - K(0, "Rinsing")} renkler={[RENK.lacivert, RENK.mercan]} />
      <Ikon t={t} bas={K(0, "little")} bitis={tSu - 0.4} ad="carpi" x={130} y={440} zemin={RENK.mercan} />
      <BaslikBlok t={t} bas={tSu} satirlar={["PLENTY OF", "WATER"]} x={70} y={230} boyut={84} />
      <VurguRozet t={t} bas={K(1, "about half")} vurgu="≈ HALF" not={t < K(1, "sometimes more") ? "can be removed" : "sometimes more"} x={1640} y={120} genislik={400} boyut={96} />
    </>
  );
};

export default S52;
