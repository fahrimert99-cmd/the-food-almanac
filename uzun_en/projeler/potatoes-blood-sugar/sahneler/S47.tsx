// Sahne 47 — patatese eşlikçi: balık, tavuk, yumurta, fasulye + az yağ.
import React from "react";
import { BaslikBlok, Etiket, GorselKart, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 12, 1860])}>
        {/* sol alttaki bozuk (balık başlı) tabak örtülür; fasulye kâsesi açık kalır */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <mask id="kase47"><rect width={1920} height={1080} fill="#fff" /><circle cx={657} cy={773} r={147} fill="#000" /></mask>
          <rect x={70} y={565} width={525} height={420} rx={90} fill="#F4F5ED" mask="url(#kase47)" />
          {/* sağdaki ton farkı (dikiş) kapatılır */}
          <linearGradient id="dikis47"><stop offset="0" stopColor="#F4F5ED" stopOpacity="0" /><stop offset="0.05" stopColor="#F4F5ED" /></linearGradient>
          <rect x={1280} y={0} width={640} height={1080} fill="url(#dikis47)" />
        </svg>
        <Etiket t={t} bas={K(2, "Fish")} capa={[360, 320]} konum={[330, 505]} metin="FISH" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(2, "eggs")} capa={[1130, 320]} konum={[1210, 500]} metin="EGGS" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(2, "beans")} capa={[800, 300]} konum={[720, 505]} metin="BEANS" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(2, "olive")} capa={[1115, 800]} konum={[1180, 915]} metin="OLIVE OR CANOLA" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "instead")} capa={[920, 660]} konum={[745, 920]} metin="NOT ON ITS OWN" renk={RENK.mercan} />
      </Kamera>
      <GorselKart t={t} bas={K(2, "chicken")} gorsel="tam/45" kirp={[450, 445, 920, 875]} x={320} y={745} w={360} h={270} aci={-2} etiket="CHICKEN" />
      <BaslikBlok t={t} bas={K(1, "Give")} satirlar={s.meta.baslik?.satirlar ?? []} x={1850} y={270} boyut={120} hiza="sag" />
      <VurguRozet t={t} bas={K(2, "splash")} vurgu="A SPLASH" not="of olive or canola oil" x={1640} y={620} boyut={70} genislik={420} />
    </>
  );
};

export default S47;
