// Sahne 18 — küçük laboratuvar çalışması: sınırlar listesi sağ üstteki boş kâğıtta.
import React from "react";
import { BaslikBlok, Etiket, Ikon, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBak = K(1, "can't identify");
  const tSinir = K(2, "official safe limit");
  const satirlar = [
    { bas: tBak, ad: "carpi" as const, metin: "CAN'T SEE THE TOXIN", y: 420 },
    { bas: tSinir, ad: "soru" as const, metin: "NO OFFICIAL LIMIT FOR MOST", y: 540 },
  ];
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        <Etiket t={t} bas={K(0, "laboratory study")} capa={[640, 760]} konum={[260, 700]} metin="LAB STUDY" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "handful of molds")} bitis={tBak} capa={[1400, 790]} konum={[1340, 640]} metin="A HANDFUL OF MOLDS" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "small")} satirlar={["SMALL", "STUDY"]} x={1080} y={180} boyut={104} />
      {satirlar.map((o) => {
        const a = eout(ilerle(t, o.bas, 0.5)) * sol(t, 1e9);
        return (
          <React.Fragment key={o.metin}>
            <Ikon t={t} bas={o.bas} ad={o.ad} x={1124} y={o.y} boyut={80} zemin={o.ad === "carpi" ? RENK.mercan : RENK.altin} />
            <div style={{ position: "absolute", left: 1184, top: o.y - 22, opacity: a, transform: `translateX(${(1 - a) * -24}px)`,
              whiteSpace: "nowrap", fontFamily: INTER, fontWeight: 800, fontSize: 36, color: RENK.murekkep }}>{o.metin}</div>
          </React.Fragment>
        );
      })}
    </>
  );
};

export default S18;
