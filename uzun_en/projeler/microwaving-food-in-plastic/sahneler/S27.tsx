// Sahne 27 — plaktaki plastik: 257 hastanın 150'sinde (%58) polietilen.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, random } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYag = K(0, "fatty buildup"), t150 = K(1, "150"), tYuz = K(1, "58"), tPe = K(1, "polyethylene");
  const [sA, aA] = pop(t, t150, 0.5);
  const [sB, aB] = pop(t, K(1, "very common"), 0.5);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1830])}>
        {/* görseldeki dikey kâğıt çizgisi ve sağdaki ton farkı giderilir */}
        <div style={{ position: "absolute", left: 1170, top: 0, width: 750, height: 1080, background: "#FCF8F5", mixBlendMode: "multiply" }} />
        <div style={{ position: "absolute", left: 1152, top: 0, width: 22, height: 1080, background: "#F3EFE5", filter: "blur(2px)" }} />
        {/* polietilen: temsili noktalar */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {Array.from({ length: 16 }, (_, i) => {
            const [sc, al] = pop(t, tPe + i * 0.06, 0.4);
            const x = 370 + random(`pe-x${i}`) * 420, y = 400 + random(`pe-y${i}`) * 250;
            return al <= 0 ? null : <rect key={i} x={x - 9 * sc} y={y - 9 * sc} width={18 * sc} height={18 * sc} rx={3}
              transform={`rotate(${random(`pe-r${i}`) * 90} ${x} ${y})`} fill={RENK.lacivert} stroke="#fff" strokeWidth={3} opacity={al} />;
          })}
        </svg>
        <Etiket t={t} bas={tYag} bitis={tPe - 0.3} capa={[330, 500]} konum={[330, 150]} metin="FATTY BUILDUP" renk={RENK.altin} />
        <Etiket t={t} bas={tPe} capa={[640, 560]} konum={[600, 150]} metin="POLYETHYLENE (ILLUSTRATIVE)" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={tYag + 0.2} satirlar={b.satirlar} x={1530} y={190} boyut={104} hiza="orta" />
      <div style={{ position: "absolute", left: 1530, top: 440, transform: `translate(-50%, -50%) scale(${sA})`, opacity: aA }}>
        <Hap metin="150 PATIENTS" renk={RENK.mercan} boyut={34} />
      </div>
      <VurguRozet t={t} bas={tYuz} vurgu={b.vurgu!} not={b.not} x={1530} y={520} genislik={500} boyut={150} />
      <div style={{ position: "absolute", left: 1530, top: 850, transform: `translate(-50%, -50%) scale(${sB})`, opacity: aB }}>
        <Hap metin="A VERY COMMON PLASTIC" renk={RENK.lacivert} />
      </div>
    </>
  );
};

export default S27;
