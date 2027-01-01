// Sahne 3 — üç güvenli yöntem ve yeniden dondurma.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// mikrodalga panelindeki sahte yazıların yerleri
const YAZI = [[1634, 569, 56, 22], [1690, 582, 30, 22], [1699, 630, 26, 24], [1628, 681, 30, 24], [1693, 687, 32, 22]];

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tUc = K(0, "three"), tCoz = K(0, "thaw"), tYeniden = K(0, "refreeze");
  const [sc, al] = pop(t, tYeniden, 0.6);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])}>
        {YAZI.map(([x, y, w, h], i) => (
          <div key={i} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: "40%",
            background: "#F6F2E2", boxShadow: "0 0 6px 4px #F6F2E2" }} />
        ))}
        <Etiket t={t} bas={tUc} capa={[540, 420]} konum={[820, 250]} metin="1 · FRIDGE" renk={RENK.yesil} />
        <Etiket t={t} bas={tUc + 0.35} capa={[1210, 770]} konum={[1180, 960 - 60]} metin="2 · COLD WATER" renk={RENK.yesil} />
        <Etiket t={t} bas={tUc + 0.7} capa={[1500, 470]} konum={[1660, 380]} metin="3 · MICROWAVE" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={tCoz - 0.3} metin="3 SAFE WAYS TO THAW" x={1420} y={170} boyut={74} hiza="orta" renk={RENK.koyuYesil} />
      {al > 0 && (
        <div style={{ position: "absolute", left: 1420, top: 225, transform: `translate(-50%,0) scale(${sc})`, opacity: al }}>
          <Hap metin="+ WHAT YOU CAN REFREEZE" renk={RENK.altin} boyut={30} />
        </div>
      )}
    </>
  );
};

export default S03;
