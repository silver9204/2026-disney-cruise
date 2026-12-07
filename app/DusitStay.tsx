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
          <strong>호텔 답변 · 아동 나이와 조식 요금</strong>
          <ul><li>호텔 시스템에 체크인 기준 아동 나이 10세·8세를 반영했습니다.</li><li>12세 미만 아동 조식은 1인 S$17.50++/일입니다. 서비스료와 세금은 별도입니다.</li><li>현재 예약에는 조식·추가 침대·기타 유료 서비스가 추가되지 않았습니다.</li></ul>
          <p><strong>다음 결정:</strong> 아동 조식을 이용할 경우 체크인 전에 2명분 추가 여부를 선택하고, 추가 침대는 필요할 때만 별도 문의합니다.</p>
        </div>
        <div className="swissotel-links"><a href={hotel.confirmationUrl} target="_blank" rel="noreferrer">예약 원문 ↗</a><a href={hotel.propertyMessageUrl} target="_blank" rel="noreferrer">숙소 메시지 ↗</a><a href="https://www.dusit.com/dusitthani-laguna-singapore/" target="_blank" rel="noreferrer">호텔 공식 안내 ↗</a></div>
        <p className="swissotel-note">체크아웃: 숙소 메시지 12:00 / 예약 화면 11:00로 안내가 다름 · ++는 세금·수수료 별도</p>
      </article>
      <article className="swissotel-stay" id="dusit-transport" aria-labelledby="grab-transfer-title">
        <div className="swissotel-stay-heading">
          <div><span className="kicker">12/30–31 · 싱가포르 이동</span><h3 id="grab-transfer-title">Grab 사전예약 · 공항 → 호텔 → 크루즈</h3></div>
          <span className="swissotel-budget">2구간 예약 예정</span>
        </div>
        <div className="grab-transfer-list">
          <section aria-labelledby="changi-transfer-title">
            <h4 id="changi-transfer-title">12/30 저녁 · 창이공항 T4 → 두짓타니</h4>
            <p className="grab-transfer-estimate"><strong>약 6–9km · 10–15분</strong><span>차량 1대 예산 S$30–50</span></p>
            <p><strong>출발지:</strong> Changi Airport Terminal 4 · Arrival / Ride-Hailing Pick-up<br /><strong>1층(Level 1), Door 4–8</strong> 중 Grab 앱에서 지정한 문</p>
            <p><strong>도착지:</strong> {hotel.name}<br />{hotel.address}</p>
            <p className="swissotel-note">KE643 20:25 도착 · 입국·수하물 수령 후 탑승할 수 있도록 픽업 시각 설정</p>
          </section>
          <section aria-labelledby="port-transfer-title">
            <h4 id="port-transfer-title">12/31 낮 · 두짓타니 → 크루즈 터미널</h4>
            <p className="grab-transfer-estimate"><strong>약 17–20km · 25–35분</strong><span>차량 1대 예산 S$40–65</span></p>
            <p><strong>출발지:</strong> 두짓타니 라구나 호텔 로비</p>
            <p><strong>도착지:</strong> Marina Bay Cruise Centre Singapore (MBCCS)<br /><strong>61 Marina Coastal Drive, Singapore 018947</strong><br />크루즈 출발 승객 하차장 · Marina Bay Sands / Marina South Pier와 구분</p>
            <p className="swissotel-note">항구 도착 예약(PAT) 12:30–12:45 · 11:30부터 체크아웃·짐 싣기 준비, 픽업은 11:50–12:00경 검토</p>
          </section>
        </div>
        <p className="swissotel-note">성인 2명 + 아동 2명 + 캐리어 기준으로 6인승 등 대형 차량을 선택하고 적재 공간을 확인합니다. 거리·시간은 경로와 교통에 따른 대략값, 요금은 대형 차량·사전예약 비용을 고려해 잡은 예산 추정입니다. 실제 Grab 견적은 미확인으로, 수요·연말 할증·통행료 등에 따라 범위를 넘을 수 있습니다.</p>
        <p className="swissotel-note">12/26–27 예약 가능 여부 재확인 · 예약 시 앱의 지정 승차 지점·최종 총액 확인 · 시각은 싱가포르 현지 기준</p>
        <div className="swissotel-links">
          <a href={directions("Changi Airport Terminal 4 Arrival Pick-up", hotelDestination)} target="_blank" rel="noreferrer">공항 → 호텔 지도 ↗</a>
          <a href={directions(hotelDestination, "Marina Bay Cruise Centre Singapore, 61 Marina Coastal Drive, Singapore 018947")} target="_blank" rel="noreferrer">호텔 → 터미널 지도 ↗</a>
          <a href="https://www.changiairport.com/en/at-changi/facilities-and-services-directory/designated-pick-up-points.html" target="_blank" rel="noreferrer">T4 승차 위치 ↗</a>
          <a href="https://cdn1.parksmedia.wdprapps.disney.com/vision-dam/digital/parks-platform/parks-standard-assets/disney-cruise-line/maps/marina-bay-cruise-center-singapore/DCL-MBCC-Map-V7.pdf" target="_blank" rel="noreferrer">디즈니 터미널 안내도 ↗</a>
          <a href="https://www.grab.com/sg/transport/advance-booking/" target="_blank" rel="noreferrer">Grab 사전예약 안내 ↗</a>
        </div>
      </article>
    </div>
  );
}
