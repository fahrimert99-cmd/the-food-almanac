// Sahne 6 — karpuz dilimi: L-citrulline hem kırmızı ette hem açık renkli kabukta.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1830])}>
        <Etiket t={t} bas={K(1, "red flesh")} capa={[700, 560]} konum={[1200, 660]} metin="RED FLESH" renk={RENK.mercan} boyut={38} />
        <Etiket t={t} bas={K(1, "pale rind")} capa={[730, 805]} konum={[1210, 830]} metin="PALE RIND" renk={RENK.yesil} boyut={38} />
      </Kamera>
      <Baslik t={t} bas={K(0, "L-citrulline")} metin={m.baslik!.satirlar[0]} x={1390} y={290} boyut={140} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "amino acid")} metin="an amino acid" x={1390} y={390} hiza="orta" boyut={44} />
      <Not t={t} bas={K(1, "best known")} metin="One of the best known food sources" x={1390} y={480} hiza="orta" boyut={32} genislik={700}
        renk={RENK.altin} agirlik={800} />
      {/* kaynak sağ üstte: dilimin ucu sol üstü kaplıyor (filigran bandının altında) */}
      {m.etiket && (
        <div style={{ position: "absolute", left: 960, top: 0, width: 900 }}>
          <KaynakEtiketi t={t} metin={m.etiket} y={120} />
        </div>
      )}
    </>
  );
};

export default S06;
