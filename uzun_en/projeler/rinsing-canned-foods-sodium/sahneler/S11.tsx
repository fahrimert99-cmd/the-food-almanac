// Sahne 11 — düşüşün kaynağı: süzme 182 mg, durulama yaklaşık 26 mg (çubuk boyları orantılı).
import React from "react";
import { BaslikBlok, Etiket, INTER, ANTON, Kamera, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const satirlar = s.meta.baslik?.satirlar ?? [];
  const cubuklar = [
    { ad: "DRAINING", deger: 182, metin: "182 mg", bas: K(1, "Draining"), sayi: K(1, "182"), renk: RENK.koyuYesil, y: 510 },
    { ad: "THE RINSE ADDED", deger: 26, metin: "≈ 26 mg", bas: K(2, "rinse"), sayi: K(2, "26"), renk: RENK.altin, y: 710 },
  ];
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1840])}>
        <Etiket t={t} bas={K(3, "that liquid")} capa={[390, 520]} konum={[250, 170]} metin="POUR IT OFF" renk={RENK.mercan} boyut={30} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.4, 0.6))} genislik={780} opak={0.93} />
      <BaslikBlok t={t} bas={K(3, "just one thing")} satirlar={satirlar} x={1250} y={220} boyut={88} />
      {cubuklar.map((c) => {
        const a = eout(ilerle(t, c.bas, 0.4));
        const p = eout(ilerle(t, c.bas, 0.9));
        const n = eout(ilerle(t, c.sayi, 0.4));
        return (
          <div key={c.ad} style={{ position: "absolute", left: 1250, top: c.y, width: 610, opacity: a }}>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.lacivert }}>{c.ad}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 8 }}>
              <div style={{ width: (c.deger / 182) * 380 * p, height: 72, borderRadius: 10, background: c.renk }} />
              <div style={{ fontFamily: ANTON, fontSize: 56, color: c.renk, opacity: n, whiteSpace: "nowrap" }}>{c.metin}</div>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default S11;
