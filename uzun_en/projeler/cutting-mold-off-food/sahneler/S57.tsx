// Sahne 57 — kapanış hatırlatmaları: üç kısa kural, ardından ekmek karşılaştırması.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = K(1, "A few slices") - 0.1;
  return (
    <>
      <Kamera gorsel="tam/57" pencere={kameraYolu(t, s.sure, [40, 0, 1840], [80, 16, 1760])}>
        <Etiket t={t} bas={K(1, "few slices")} metin="A FEW SLICES" capa={[640, 600]} konum={[560, 390]} renk={RENK.altin} />
      </Kamera>
      {/* listenin arkasındaki zemin: fayans çizgileri yazıyı kesmesin */}
      <div style={{ position: "absolute", left: 470, top: 108, width: 980, height: 326, borderRadius: 30, background: "#FCF8EC",
        boxShadow: "0 10px 26px rgba(48,40,34,0.16)", opacity: eout(ilerle(t, K(0, "Don't sniff") - 0.1, 0.4)) * sol(t, son) }} />
      <Liste t={t} x={520} y={140} aralik={100} boyut={46} genislik={1000} isaret="nokta" ogeler={[
        { bas: K(0, "Don't sniff"), metin: "DON'T SNIFF IT", renk: RENK.mercan, bitis: son },
        { bas: K(0, "don't count"), metin: "DON'T COUNT ON COOKING", renk: RENK.mercan, bitis: son },
        { bas: K(0, "after 65"), metin: "AFTER 65: LET IT GO SOONER", renk: RENK.altin, bitis: son },
      ]} />
      <Baslik t={t} bas={K(1, "cost far less")} metin="COSTS FAR LESS" x={960} y={160} boyut={104} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "bad week")} metin="THAN A BAD WEEK" x={960} y={285} boyut={104} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S57;
