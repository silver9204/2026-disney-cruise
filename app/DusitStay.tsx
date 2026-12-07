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
      <article className="swissotel-stay" aria-labelledby="changi-transfer-title">
        <span className="kicker">12/30 · CHANGI T4 → HOTEL</span>
        <h3 id="changi-transfer-title">도착일 Grab 사전예약 예정</h3>
        <p><strong>창이공항 T4 → 두짓타니 라구나 싱가포르</strong> · KE643 20:25 도착</p>
        <p>Grab에서 T4 출발지 선택 가능을 확인했습니다. 현재 앱에서는 아직 예약 가능한 기간이 아니므로, 12/26–27쯤 예약 가능 여부를 다시 확인하고 사전예약합니다.</p>
        <p>현재 미예약 · 픽업 시각·요금 미확정 · 입국·수하물 수령 시간을 잡고, 가족 4명과 캐리어가 실리는 차량을 선택합니다.</p>
      </article>
      <article className="swissotel-stay" id="dusit-transport" aria-labelledby="port-transfer-title">
        <span className="kicker">12/31 · HOTEL → CRUISE</span>
        <h3 id="port-transfer-title">체크아웃 후 크루즈 터미널로</h3>
        <p><strong>두짓타니 로비 → Marina Bay Cruise Centre Singapore</strong><br />61 Marina Coastal Drive · Marina Bay Sands와 다른 장소</p>
        <div className="swissotel-transfer-grid">
          <article><h4>Grab · 앱에서 호출</h4><p>성인 2명 + 아동 2명과 캐리어가 실리는 차량 선택. 짐이 많으면 앱의 대형 차량 옵션을 비교하고 기사에게 적재 가능 여부를 확인합니다.</p><p>요금은 예약 화면 기준 · 통행료·할증 별도 여부 확인</p></article>
          <article><h4>대형 차량 · 사전 예약</h4><p>짐이 많거나 출발 시간을 정해두려면 CDG Zig의 6/7-Seater Limo 또는 호텔 컨시어지를 통해 견적을 확인합니다.</p><p>인원·캐리어 크기와 개수를 전달하고 차량 크기·총액·취소 조건 확인</p></article>
        </div>
        <p className="swissotel-note">항구 도착 시간은 12/31 12:30–12:45(싱가포르 현지)입니다. 예상 이동시간은 약 25–35분입니다. 11:30경부터 체크아웃·배차·짐 싣기를 준비하고, 당일 교통에 맞춰 픽업 시각을 정하세요. 차량은 아직 예약하지 않았습니다.</p>
        <details className="hotel-research-archive"><summary>차량 선택 시 확인할 사항</summary><ul><li>6인승이라도 캐리어 적재량은 차종과 접는 좌석 수에 따라 달라집니다.</li><li>아이 키가 135cm 미만이면 일반 Grab 차량 대신 적합한 부스터·안전장치가 있는 옵션을 확인하세요.</li><li>PAT가 체크아웃보다 늦다면 짐 보관 가능 여부를 프런트에 문의하세요.</li></ul></details>
        <div className="swissotel-links"><a href={directions(hotelDestination, "Marina Bay Cruise Centre Singapore, 61 Marina Coastal Drive")} target="_blank" rel="noreferrer">호텔 → 터미널 지도 ↗</a><a href="https://transport.grab.com/sg/" target="_blank" rel="noreferrer">Grab 안내 ↗</a><a href="https://www.cdgtaxi.com.sg/6-seater/" target="_blank" rel="noreferrer">CDG 대형 차량 안내 ↗</a></div>
      </article>
    </div>
  );
}
