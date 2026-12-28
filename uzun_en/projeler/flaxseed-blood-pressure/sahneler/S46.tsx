// Sahne 46 — yeterince sıvı iç: lif şişer.
import React from "react";
import { Baslik, Etiket, INTER, Ikon, Kamera, KaynakEtiketi, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tSis = K(1, "fiber swells"), tAz = K(2, "Without enough");
  const aS = eout(ilerle(t, tSis - 0.1, 0.4)) * sol(t, c[2].bas - 0.1);
  const buyu = eout(ilerle(t, tSis, 1.2));
  const aU = eout(ilerle(t, tAz, 0.5));
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1820])}>
        <Etiket t={t} bas={K(0, "drink")} capa={[560, 420]} konum={[900, 280]} metin="DRINK" renk="#5B8FA8" />
        <Etiket t={t} bas={K(1, "Flaxseed")} capa={[760, 790]} konum={[1030, 930]} metin="FLAXSEED" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "drink")} metin="DRINK ENOUGH" x={1480} y={220} boyut={110} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(1, "ease")} metin="May ease constipation" x={1480} y={320} boyut={40} hiza="orta" genislik={600} agirlik={800}
        bitis={c[2].bas - 0.1} />
      {/* temsili şişme çizimi: küçük taneler büyür */}
      {aS > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aS }}>
          {[1300, 1420, 1540, 1660].map((x, i) => (
            <g key={x} transform={`translate(${x} ${i % 2 ? 580 : 540})`}>
              <ellipse rx={28 + 34 * buyu} ry={20 + 34 * buyu} fill="#9CC3D5" opacity={0.55 * buyu} />
              <ellipse rx={26 + 8 * buyu} ry={17 + 8 * buyu} fill={RENK.altin} stroke={RENK.murekkep} strokeWidth={3} />
            </g>
          ))}
          <text x={1480} y={470} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 40, fill: RENK.lacivert }}>FIBER SWELLS</text>
          <text x={1480} y={690} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 700, fontSize: 22, letterSpacing: 3, fill: RENK.gri }}>ILLUSTRATIVE</text>
        </svg>
      )}
      <div style={{ position: "absolute", left: 1180, top: 420, width: 600, opacity: aU, transform: `translateY(${(1 - aU) * 14}px)`,
        background: "#FCF8EC", border: `4px solid ${RENK.mercan}`, borderRadius: 26, padding: "70px 30px 30px", textAlign: "center",
        fontFamily: INTER, fontWeight: 800, color: RENK.lacivert }}>
        <div style={{ fontSize: 34 }}>Without enough fluid</div>
        <div style={{ fontSize: 34, color: RENK.mercan, marginTop: 14, opacity: eout(ilerle(t, K(2, "block"), 0.4)) }}>it can block the</div>
        <div style={{ fontSize: 48, color: RENK.mercan, marginTop: 6 }}>
          <span style={{ opacity: eout(ilerle(t, K(2, "throat"), 0.4)) }}>THROAT</span>
          <span style={{ opacity: eout(ilerle(t, K(2, "bowel"), 0.4)) }}> OR BOWEL</span>
        </div>
      </div>
      <Ikon t={t} bas={tAz} ad="uyari" x={1480} y={420} zemin={RENK.mercan} boyut={104} />
    </>
  );
};

export default S46;
