// Sahne 17 — 2025 analizi (kalp riski): kavanoz solda, sayılar sağda.
import React from "react";
import { Baslik, Etiket, kagit, Kamera, kameraYolu, KaynakEtiketi, kelimeZamani, RENK, SP, VurguRozet, Not } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [20, 20, 1860], [70, 45, 1770])}>
        {/* mezuradaki uydurma rakamlar kâğıtla örtülür */}
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, background: kagit(1),
          clipPath: "polygon(1041px 560px, 1620px 560px, 1620px 1080px, 1080px 1080px, 1080px 865px, 1050px 850px, 975px 838px, 993px 820px, 1017px 790px, 1030px 757px, 1038px 725px, 1041px 690px)" }} />
        <Etiket t={t} bas={K(0, "heart")} capa={[815, 535]} konum={[330, 420]} metin="HEART RISK FACTORS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "results")} capa={[620, 760]} konum={[270, 800]} metin="FLAXSEED" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "2025")} metin="2025 ANALYSIS" x={1450} y={230} boyut={92} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "nearly 5")} vurgu="≈ –5" not="nearly 5 points, top number" x={1450} y={320} genislik={480} />
      <VurguRozet t={t} bas={K(0, "about 3")} vurgu="≈ –3" not="about 3 points, bottom number" x={1450} y={540} genislik={480} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "varied")} metin="VARIED WIDELY" x={1450} y={830} boyut={84} hiza="orta" renk={RENK.mercan} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S17;
