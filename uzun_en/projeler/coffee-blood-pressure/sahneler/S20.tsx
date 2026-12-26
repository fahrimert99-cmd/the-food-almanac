// Sahne 20 — sonuçlar ikiye ayrıldı: yarısı uyum sağladı, yarısı sağlamadı.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Ortalanmış, yaylanarak gelen hap.
const P: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk?: string; boyut?: number; bitis?: number }> = ({
  t, bas, metin, x, y, renk = RENK.altin, boyut = 30, bitis = 1e9,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  return a <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tSplit = K(0, "split"), tLost = K(1, "lost"), tOther = K(2, "other half"), tNo = K(2, "no sign");
  const t600 = K(2, "600"), tMen = K(3, "Men and women"), tSim = K(3, "similar");
  const b = s.meta.baslik!, X = 1520;
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1780])}>
        <Etiket t={t} bas={tLost} metin="LOST THE RESPONSE" capa={[290, 670]} konum={[250, 870]} renk={RENK.yesil} />
        <Etiket t={t} bas={tNo} metin="NO SIGN OF ADAPTING" capa={[900, 670]} konum={[960, 870]} renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={tSplit} satirlar={["SPLIT IN", "HALF"]} x={X} y={400} boyut={120} hiza="orta" bitis={tOther - 0.2} />
      <BaslikBlok t={t} bas={tOther} satirlar={b.satirlar} x={X} y={220} boyut={104} hiza="orta" />
      <Not t={t} bas={tOther + 0.6} metin={b.not!} x={X} y={400} hiza="orta" genislik={640} boyut={32} />
      <VurguRozet t={t} bas={t600} vurgu="≈600 mg" not="caffeine a day, five days" x={X} y={490} genislik={500} />
      <P t={t} bas={tMen} metin="MEN AND WOMEN" x={X} y={780} renk={RENK.lacivert} boyut={34} />
      <P t={t} bas={tSim} metin="SIMILAR ADAPTATION" x={X} y={870} />
    </>
  );
};

export default S20;
