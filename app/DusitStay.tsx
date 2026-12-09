import { hotelBooking as hotel } from "./hotelBooking";
import { won } from "./flightPayments";

const directions = (origin: string, destination: string) =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&travelmode=driving`;
const hotelDestination = `${hotel.name}, ${hotel.address}`;

export default function DusitStay() {
  return (
    <div className="swissotel-plan" id="booked-hotel">
      <article className="swissotel-stay" aria-labelledby="dusit-title">
        <div className="swissotel-stay-heading">
          <div><span className="kicker">CONFIRMED · CHANGI / LAGUNA</span><h3 id="dusit-title">{hotel.name}</h3><p>{hotel.koreanName}</p></div>
          <span className="swissotel-budget">결제 완료 · 환불 불가</span>
        </div>
        <p><strong>2026.12.30 → 12.31 · 1박 · 성인 2명 + 아동 2명</strong></p>
        <div className="swissotel-rate-grid">
          <div className="recommended"><small>세금 포함 결제액</small><strong>{won(hotel.paid)}</strong><span>{hotel.paidDate} · Hotels.com</span></div>
          <div><small>객실 1개 · 금연</small><strong>Deluxe Laguna Twin</strong><span>싱글침대 2개 · 체크인 기준 아동 10세·8세</span></div>
        </div>
        <ul className="swissotel-room-facts">
          <li><strong>체크인 15:00부터</strong> · 21:30–22:00 도착 예정으로 숙소에 전달</li>
          <li><strong>공항 인근 · 차량 이동 필요</strong> · {hotel.address}</li>
        </ul>
        <div className="swissotel-callout" role="note">
          <strong>아동 2명 조식 추가 확정 · 2026.12.07 호텔 답변</strong>
          <ul><li>12/31 아침 · 체크인 기준 10세·8세 아동 2명 조식이 예약에 추가됐습니다.</li><li>1인 S$17.50++ · 두 아이 합계 <strong>S$41.97</strong>로 서비스료·세금이 모두 포함된 확정 금액입니다.</li><li>성인 2명 조식은 기존 예약에 포함되어 있습니다. 추가 침대는 신청하지 않았습니다.</li></ul>
          <p><strong>체크인 때 할 일:</strong> 12/30 호텔 체크인 시 아동 조식 추가 요금 S$41.97을 결제합니다. 조식 이용일은 12/31입니다.</p>
        </div>
        <div className="swissotel-links"><a href={hotel.confirmationUrl} target="_blank" rel="noreferrer">예약 원문 ↗</a><a href={hotel.propertyMessageUrl} target="_blank" rel="noreferrer">숙소 메시지 ↗</a><a href="https://www.dusit.com/dusitthani-laguna-singapore/" target="_blank" rel="noreferrer">호텔 공식 안내 ↗</a></div>
        <p className="swissotel-note">체크아웃: 숙소 메시지 12:00 / 예약 화면 11:00로 안내가 다름 · ++는 세금·수수료 별도</p>
      </article>
      <article className="swissotel-stay grab-transfers" id="dusit-transport" aria-labelledby="grab-transfer-title">
        <div className="swissotel-stay-heading">
          <div><span className="kicker">12/30–31 · 싱가포르</span><h3 id="grab-transfer-title">Grab 이동 예약</h3></div>
          <span className="swissotel-budget">2구간 예약 예정</span>
        </div>
        <div className="grab-transfer-list">
          <section className="grab-route" aria-labelledby="changi-transfer-title">
            <div className="grab-route-date">12.30 <span>수 · 저녁</span></div>
            <h4 id="changi-transfer-title">창이공항 T4 <span>→</span> 두짓타니</h4>
            <dl className="grab-metrics">
              <div><dt>거리</dt><dd>6–9<small>km</small></dd></div>
              <div><dt>이동</dt><dd>10–15<small>분</small></dd></div>
              <div><dt>예상 요금</dt><dd><small>S$</small>30–50</dd></div>
            </dl>
            <dl className="grab-locations">
              <div><dt>승차</dt><dd><strong>T4 1층 · Door 4–8</strong><span>Arrival / Ride-Hailing Pick-up<br />Grab 앱에서 지정한 문</span></dd></div>
              <div><dt>도착</dt><dd><strong>Dusit Thani Laguna Singapore</strong><span>{hotel.address}</span></dd></div>
            </dl>
            <div className="grab-route-time">KE643 <strong>20:25 도착</strong> · 입국·짐 수령 후 픽업</div>
            <div className="swissotel-links">
              <a href={directions("Changi Airport Terminal 4 Arrival Pick-up", hotelDestination)} target="_blank" rel="noreferrer">이동 경로 ↗</a>
              <a href="https://www.changiairport.com/en/at-changi/facilities-and-services-directory/designated-pick-up-points.html" target="_blank" rel="noreferrer">공항 승차 위치 ↗</a>
            </div>
          </section>
          <section className="grab-route" aria-labelledby="port-transfer-title">
            <div className="grab-route-date">12.31 <span>목 · 낮</span></div>
            <h4 id="port-transfer-title">두짓타니 <span>→</span> 크루즈 터미널</h4>
            <dl className="grab-metrics">
              <div><dt>거리</dt><dd>17–20<small>km</small></dd></div>
              <div><dt>이동</dt><dd>25–35<small>분</small></dd></div>
              <div><dt>예상 요금</dt><dd><small>S$</small>40–65</dd></div>
            </dl>
            <dl className="grab-locations">
              <div><dt>승차</dt><dd><strong>두짓타니 라구나 · 호텔 로비</strong></dd></div>
              <div><dt>도착</dt><dd><strong>Marina Bay Cruise Centre Singapore</strong><span>61 Marina Coastal Drive, Singapore 018947<br />크루즈 출발 승객 하차장</span></dd></div>
            </dl>
            <div className="grab-route-time">픽업안 <strong>11:50–12:00</strong> · PAT <strong>12:30–12:45</strong></div>
            <div className="swissotel-links">
              <a href={directions(hotelDestination, "Marina Bay Cruise Centre Singapore, 61 Marina Coastal Drive, Singapore 018947")} target="_blank" rel="noreferrer">이동 경로 ↗</a>
              <a href="https://cdn1.parksmedia.wdprapps.disney.com/vision-dam/digital/parks-platform/parks-standard-assets/disney-cruise-line/maps/marina-bay-cruise-center-singapore/DCL-MBCC-Map-V7.pdf" target="_blank" rel="noreferrer">터미널 안내도 ↗</a>
            </div>
          </section>
        </div>
        <div className="grab-transfer-footer"><strong>12/26–27 예약 재확인</strong><span>4명 + 캐리어 · 대형 차량 검토 · 현지 시각</span></div>
        <p className="swissotel-note grab-fare-note">거리·시간은 대략값. 요금은 대형 차량·사전예약 예산 추정으로, 실제 Grab 견적·할증·통행료에 따라 달라집니다.</p>
      </article>
    </div>
  );
}
