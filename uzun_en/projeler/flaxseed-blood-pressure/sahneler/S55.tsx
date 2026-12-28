// Sahne 55 — özet: havuzlanmış denemeler birkaç puan, tek deneme çok daha fazla.
import React from "react";
import { AbsoluteFill, Etiket, Kamera, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.kagit }}>
      {/* görsel biraz aşağı alınır, üstte rozetler */}
      <Kamera gorsel="tam/55" sinirla={false} pencere={kameraYolu(t, s.sure, [0, -110, 1920], [30, -90, 1860])}>
        <Etiket t={t} bas={K(0, "ground flaxseed")} capa={[760, 700]} konum={[240, 800]} metin="GROUND FLAXSEED" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "blood pressure")} capa={[1420, 560]} konum={[1520, 800]} metin="BLOOD PRESSURE" renk={RENK.lacivert} />
      </Kamera>
      {/* kaydırılan görselin üst kenar dikişini yumuşat */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 220,
        background: `linear-gradient(to bottom, ${kagit(1)} 0%, ${kagit(1)} 50%, ${kagit(0)} 100%)` }} />
      <VurguRozet t={t} bas={K(0, "a few points")} vurgu="A FEW POINTS" not="pooled trials: may lower it a little" x={520} y={60}
        genislik={620} boyut={90} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "much more")} vurgu="MUCH MORE" not="one six-month trial, more if starting high" x={1210} y={60}
        genislik={620} boyut={90} />
    </AbsoluteFill>
  );
};

export default S55;
