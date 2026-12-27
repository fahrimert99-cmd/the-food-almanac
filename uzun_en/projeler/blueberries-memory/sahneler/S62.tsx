// Sahne 62 — gözlemsel çalışma: bağlantı neden kanıtı değildir.
import React from "react";
import { AdimAkisi, Etiket, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S62: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ama = K(0, "but a link") - 0.2;
  const [sc, al] = pop(t, K(0, "large study"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/62" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "berries")} capa={[500, 520]} konum={[560, 865]} metin="BLUEBERRIES" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(0, "berries") + 0.2} capa={[1330, 520]} konum={[1340, 865]} metin="STRAWBERRIES" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <div style={{ position: "absolute", left: 960, top: 140, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin="LARGE STUDY · OLDER WOMEN" renk={RENK.lacivert} boyut={36} />
      </div>
      {t < ama && (
        <AdimAkisi t={t} x={960} y={260} boyut={34} numarali={false} adimlar={[
          { bas: K(0, "regular"), metin: "REGULAR BERRIES", renk: RENK.altin },
          { bas: K(0, "slower decline"), metin: "SLOWER DECLINE", renk: RENK.yesil },
        ]} />
      )}
      <VurguRozet t={t} bas={K(0, "does not prove")} vurgu="NOT PROOF" not="a link like that does not prove cause" x={960} y={210} genislik={620} boyut={84} renk={RENK.mercan} />
    </>
  );
};

export default S62;
