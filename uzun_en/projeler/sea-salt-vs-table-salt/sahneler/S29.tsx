import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t3 = K(2, "So a diet");
  const olcek = (ad: string, y: number, bas: number, oran: number, renk: string, deger: string) => {
    const a = eout(ilerle(t, bas, 0.5));
    return (
      <div style={{ position: "absolute", left: 1150, top: y, width: 660, opacity: a, fontFamily: INTER, fontWeight: 800, color: RENK.lacivert }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 34, marginBottom: 10 }}>
          <span>{ad}</span><span style={{ color: renk }}>{deger}</span>
        </div>
        <div style={{ height: 46, borderRadius: 999, background: "#E7E0D0", overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${oran * eout(ilerle(t, bas, 1.0))}%`, background: renk }} />
        </div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1800])}>
        {/* paketteki anlamsız yazı düz kırmızı etiketle örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="744,350 890,394 862,478 712,426" fill="#C9654C" stroke="#3A2A22" strokeWidth={3} strokeLinejoin="round" />
        </svg>
        <Etiket t={t} bas={K(0, "packaged food")} capa={[480, 230]} konum={[220, 100]} metin="PACKAGED FOOD" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "processed foods")} capa={[420, 730]} konum={[1070, 850]} metin="PROCESSED FOOD" renk={RENK.mercan} bitis={t3 - 0.1} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "Almost all") - 0.2} satirlar={["SALTY BUT", "NO IODINE"]} x={1480} y={230} boyut={104} hiza="orta" />
      {t < t3 + 0.5 && (
        <VurguRozet t={t} bas={K(1, "Almost all")} bitis={t3 - 0.1} vurgu="ALMOST ALL" not="salt in American processed foods is not iodized"
          x={1480} y={450} genislik={620} boyut={96} renk={RENK.mercan} />
      )}
      {olcek("SALT", 500, K(2, "high in salt"), 90, RENK.mercan, "HIGH")}
      {olcek("IODINE FROM IT", 650, K(2, "little iodine"), 12, RENK.altin, "LITTLE")}
      <div style={{ position: "absolute", left: 1480, top: 790, transform: "translateX(-50%)", opacity: eout(ilerle(t, K(2, "high in salt"), 0.5)) * sol(t, 1e9),
        fontFamily: INTER, fontWeight: 800, fontSize: 22, letterSpacing: 2, color: RENK.altin, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "5px 18px" }}>
        ILLUSTRATIVE
      </div>
    </>
  );
};

export default S29;
