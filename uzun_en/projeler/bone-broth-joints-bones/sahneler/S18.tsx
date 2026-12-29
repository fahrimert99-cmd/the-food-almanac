// Sahne 18 — ikinci çalışma: 15 genç erkek, yoğun kafe et suyu.
import React from "react";
import { Etiket, KaynakEtiketi, Kamera, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [100, 52, 1720], [170, 80, 1600])}>
        <Etiket t={t} bas={K(0, "very concentrated")} capa={[1150, 700]} konum={[1540, 780]} metin="VERY CONCENTRATED" renk={RENK.mercan} />
      </Kamera>
      <Panel a={eout(ilerle(t, K(0, "second study"), 0.6))} taraf="sol" genislik={640} opak={0.85} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "second study")} />}
      <VurguRozet t={t} bas={K(0, "15")} vurgu="15" not="active young men" x={270} y={190} boyut={150} genislik={380} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "one and")} vurgu="≈ 1¼ CUPS" not="of café broth" x={270} y={500} boyut={76} genislik={400} />
    </>
  );
};

export default S18;
