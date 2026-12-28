// Sahne 48 — sepeti doldurma; artanlar 165; çiğ doldurulmuş pane göğüs havada kızartılmaz.
import React from "react";
import { Baslik, Etiket, Ikon, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

// kadrandaki sahte rakamlar (görsel koordinatı): x, y, yarıçap
const RAKAM: [number, number, number][] = [
  [1212, 768, 10], [1183, 779, 12], [1164, 803, 12], [1171, 825, 12], [1192, 838, 11], [1222, 851, 17],
  [1251, 846, 16], [1273, 833, 13], [1278, 811, 12], [1266, 788, 12],
];

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tFill = K(0, "overfill"), tUn = K(0, "unevenly"), tLeft = K(1, "leftovers"), t165 = K(1, "165");
  const tUsda = K(2, "usda"), tNot = K(2, "not to air fry"), tRaw = K(2, "raw stuffed");
  const bit = s.cumleler[1].bas - 0.1, bit2 = s.cumleler[2].bas - 0.1;
  const p = eout(ilerle(t, tNot, 0.5));
  return (
    <>
      <Kamera gorsel={s.meta.gorsel!} pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1840])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {RAKAM.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#f4f1e8" />)}
        </svg>
        <Etiket t={t} bas={tUn} bitis={bit} capa={[700, 560]} konum={[210, 800]} metin="COOKS UNEVENLY" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={tUsda} />}
      <Baslik t={t} bas={tFill} bitis={bit} metin="DON'T OVERFILL" x={960} y={112} boyut={92} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tLeft} bitis={bit2} metin="LEFTOVERS" x={1680} y={220} boyut={80} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={t165} bitis={bit2} vurgu="165°F" not="reheat target" x={1680} y={300} renk={RENK.koyuYesil} genislik={360} />
      {p > 0 && (
        <div style={{ position: "absolute", left: 1160, top: 40, transform: `translate(-50%, ${(1 - p) * -14}px)`, opacity: p * sol(t, 1e9),
          background: "#FCF8EC", border: `4px solid ${RENK.mercan}`, borderRadius: 26, padding: "14px 40px 16px 130px", whiteSpace: "nowrap",
          textAlign: "center", boxShadow: "0 10px 26px rgba(48,40,34,0.18)", fontFamily: INTER, fontWeight: 800 }}>
          <div style={{ fontSize: 46, color: RENK.mercan }}>DON'T AIR FRY</div>
          <div style={{ fontSize: 30, color: RENK.lacivert, opacity: eout(ilerle(t, tRaw, 0.4)) }}>raw stuffed, breaded chicken breasts</div>
        </div>
      )}
      <Ikon t={t} bas={tNot} ad="carpi" x={860} y={108} boyut={80} zemin={RENK.mercan} />
    </>
  );
};

export default S48;
