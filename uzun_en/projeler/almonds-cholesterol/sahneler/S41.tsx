// Sahne 41 — yapı: sağlam hücreler yağı içeride tutar.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const cik = K(2, "One chewing study") - 0.2;
  const tYag = K(1, "fat locked inside");
  const p = eout(ilerle(t, tYag, 0.9));
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [55, 30, 1810])}>
        {/* yağ damlalarının çevresinde halka */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: sol(t, cik) }}>
          {[[1251, 306], [1196, 598], [1272, 440], [1502, 389]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={34} fill="none" stroke={RENK.mercan} strokeWidth={5} strokeDasharray="10 8"
              opacity={eout(ilerle(t, tYag + i * 0.15, 0.4))} />
          ))}
        </svg>
        <Etiket t={t} bas={K(1, "cells")} bitis={cik} capa={[1155, 520]} konum={[830, 880]} metin="INTACT CELLS" renk={RENK.yesil} />
        <Etiket t={t} bas={tYag} bitis={cik} capa={[1251, 306]} konum={[890, 110]} metin="FAT INSIDE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "structure")} metin="STRUCTURE" x={500} y={210} boyut={110} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "passes through")} bitis={cik} metin="some fat passes through unabsorbed" x={500} y={300} boyut={32} hiza="orta" agirlik={800} />
      {p > 0 && (
        <VurguRozet t={t} bas={K(2, "around a tenth")} vurgu="≈ 1/10" not="of the fat released right away (one chewing study)" x={500} y={310}
          genislik={520} boyut={110} />
      )}
    </>
  );
};

export default S41;
