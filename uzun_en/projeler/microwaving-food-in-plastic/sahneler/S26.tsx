// Sahne 26 — İtalya çalışması: 257 hasta, boyun atardamarı ameliyatı.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tIt = K(0, "Italy"), tN = K(1, "257"), tYas = K(1, "early seventies"), tAm = K(1, "narrowed");
  const [sY, aY] = pop(t, tYas, 0.5);
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [110, 58, 1720])}>
        {/* dosya üstündeki sahte yazı kâğıt yamasıyla örtülür */}
        <div style={{ position: "absolute", left: 1172, top: 676, width: 92, height: 48, background: "#EDE3C6", borderRadius: 10,
          transform: "rotate(14deg)", filter: "blur(2px)" }} />
        <Etiket t={t} bas={tAm} capa={[1310, 565]} konum={[1420, 330]} metin="NECK ARTERY SURGERY" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={tIt - 0.1} satirlar={["ITALY", "2024"]} x={200} y={200} boyut={104} />
      <VurguRozet t={t} bas={tN} vurgu="257" not="patients followed" x={420} y={450} genislik={360} />
      <div style={{ position: "absolute", left: 420, top: 720, transform: `translate(-50%, -50%) scale(${sY})`, opacity: aY }}>
        <Hap metin="TYPICALLY EARLY 70s" renk={RENK.koyuYesil} />
      </div>
    </>
  );
};

export default S26;
