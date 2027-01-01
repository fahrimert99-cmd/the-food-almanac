// Sahne 34 — ilaç kabuğun altına geçti: oranlar ve temsili derinlik.
import React from "react";
import { AbsoluteFill, ANTON, Baslik, Etiket, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDerin = K(2, "The fungicide");
  const a = eout(ilerle(t, tDerin, 0.5));
  const pF = eout(ilerle(t, K(2, "four times"), 1.1));
  const pI = eout(ilerle(t, K(2, "four times"), 0.6));
  const aY = eout(ilerle(t, K(2, "washing struggles"), 0.5));
  const yazi = { fontFamily: INTER, fontWeight: 800 } as const;
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.kagit }}>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1760])}>
        <Etiket t={t} bas={K(0, "under the skin")} metin="UNDER THE SKIN" capa={[405, 440]} konum={[300, 160]} renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(1, "About 20")} bitis={tDerin - 0.25} metin="SOAKED IN" x={1420} y={210} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "20 percent")} bitis={tDerin - 0.25} vurgu="20%" not="of the applied fungicide" x={1220} y={300} genislik={350} boyut={130} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "4 percent")} bitis={tDerin - 0.25} vurgu="4%" not="of the insecticide" x={1620} y={300} genislik={350} boyut={130} />
      <Baslik t={t} bas={K(2, "four times")} metin="ABOUT 4× DEEPER" x={1490} y={180} boyut={84} hiza="orta" renk={RENK.koyuYesil} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 60, top: 0, overflow: "visible" }} opacity={a}>
        <rect x={1060} y={250} width={750} height={640} rx={28} fill="#FCF8EC" stroke={RENK.lacivert} strokeWidth={3} />
        {/* kabuk ve et katmanları (temsili) */}
        <rect x={1100} y={390} width={670} height={330} fill="#E9B9AC" />
        <rect x={1100} y={720} width={670} height={80} fill="#F7EFD2" />
        <line x1={1100} y1={390} x2={1770} y2={390} stroke="#8E2F2A" strokeWidth={12} />
        <text x={1750} y={692} textAnchor="end" style={{ ...yazi, fontSize: 28, fill: "#7A3129" }}>PEEL</text>
        <text x={1750} y={772} textAnchor="end" style={{ ...yazi, fontSize: 28, fill: RENK.lacivert }}>FLESH</text>
        <rect x={1200} y={396} width={70} height={280 * pF} rx={14} fill={RENK.mercan} />
        <rect x={1500} y={396} width={70} height={70 * pI} rx={14} fill={RENK.altin} />
        <text x={1235} y={360} textAnchor="middle" style={{ ...yazi, fontSize: 30, fill: RENK.mercan }}>FUNGICIDE</text>
        <text x={1535} y={360} textAnchor="middle" style={{ ...yazi, fontSize: 30, fill: "#8A6420" }}>INSECTICIDE</text>
        <g opacity={aY}>
          <text x={1435} y={858} textAnchor="middle" style={{ fontFamily: ANTON, fontSize: 42, fill: RENK.lacivert }}>HARD FOR WASHING TO REACH</text>
        </g>
        <text x={1435} y={296} textAnchor="middle" style={{ ...yazi, fontSize: 22, letterSpacing: 3, fill: "#8A6420" }}>ILLUSTRATIVE</text>
      </svg>
    </AbsoluteFill>
  );
};

export default S34;
