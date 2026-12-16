import { flightPayments, airfareTotal, seatTotal, flightPaidTotal, won } from "./flightPayments";
import { cruisePayments, cruisePaidCents, cruisePaymentStatementUrl, usd } from "./cruisePayments";
import { hotelBooking as hotel } from "./hotelBooking";
import { activityEstimatedTotal } from "./activityFees";
import { airportTransfer } from "./airportTransfer";
import { travelInsurance } from "./travelInsurance";

export default function TravelExpenses() {
  return (
    <section className="section expense-section" id="expenses">
      <div className="section-heading">
        <span className="kicker">TRAVEL EXPENSES</span>
        <h2>여행 경비 <em>결제 현황</em></h2>
        <p>항공 · 크루즈 · 숙박 · 교통 · 보험 및 선택 비용</p>
      </div>
      <div className="expense-summary">
        <article><span>항공 · 4인 왕복 + 귀국 좌석</span><strong>{won(flightPaidTotal)}</strong><small>2026.09.13 결제 완료</small></article>
        <article><span>크루즈 · 4박</span><strong>{usd(cruisePaidCents)}</strong><small>전액 결제 완료 · 잔액 0</small></article>
        <article><span>숙박 · 두짓타니 1박</span><strong>{won(hotel.paid)}</strong><small>2026.09.17 결제 완료 · 세금 포함</small></article>
        <article><span>교통 · 집 ↔ 인천공항 왕복 콜밴</span><strong>{won(airportTransfer.paid)}</strong><small>예약·결제 완료 · 12/30 집 출발 {airportTransfer.departureTime}</small></article>
        <article><span>여행자보험 · 삼성화재 · 가족 4명</span><strong>{won(travelInsurance.paid)}</strong><small>2026.12.16 가입·결제 완료 · 12/30–1/5</small><small>해외 의료비 상해·질병 각 5천만원 · 자기부담금 없음</small><a href={travelInsurance.policyUrl} target="_blank" rel="noreferrer">보험증권 ↗</a></article>
      </div>
      <details className="expense-category">
        <summary>항공 상세 · {won(flightPaidTotal)}</summary>
        <p>항공권 {won(airfareTotal)} + 귀국 좌석 {won(seatTotal)}</p>
        <div className="expense-table-wrap"><table className="expense-table">
          <caption>4인 항공 결제 내역 · KRW</caption>
          <thead><tr><th scope="col">구분</th><th scope="col">항공권</th><th scope="col">좌석</th><th scope="col">합계</th><th scope="col">증빙</th></tr></thead>
          <tbody>{flightPayments.map((item) => <tr key={item.label}><th scope="row">{item.label}</th><td>{won(item.airfare)}</td><td>{won(item.seatFee)}</td><td>{won(item.airfare + item.seatFee)}</td><td><a href={item.receiptUrl} target="_blank" rel="noreferrer">항공권 ↗</a><a href={item.seatReceiptUrl} target="_blank" rel="noreferrer">좌석 ↗</a></td></tr>)}</tbody>
        </table></div>
      </details>
      <details className="expense-category">
        <summary>크루즈 상세 · {usd(cruisePaidCents)}</summary>
        <div className="expense-table-wrap"><table className="expense-table">
          <caption>예약금·잔금 납부 내역 · USD</caption>
          <thead><tr><th scope="col">결제일</th><th scope="col">구분</th><th scope="col">금액</th></tr></thead>
          <tbody>{cruisePayments.map((item) => <tr key={item.label}><th scope="row">{item.date}</th><td>{item.label}</td><td>{usd(item.amountCents)}</td></tr>)}</tbody>
        </table></div>
        <p><a href={cruisePaymentStatementUrl} target="_blank" rel="noreferrer">최종 결제내역서 ↗</a></p>
      </details>
      <details className="expense-category">
        <summary>숙박 상세 · {won(hotel.paid)}</summary>
        <p>두짓타니 라구나 · 12/30–31 · 객실료 {won(hotel.roomCharge)} + 세금 {won(hotel.tax)} · 환불 불가</p>
        <p>12/31 아동 2명 조식 추가 확정 · <strong>S$41.97</strong> (서비스료·세금 포함) · 12/30 체크인 시 결제 예정</p>
        <a href={hotel.confirmationUrl} target="_blank" rel="noreferrer">예약·결제 원문 ↗</a>
      </details>
      <details className="expense-category">
        <summary>공항 콜밴 상세 · {won(airportTransfer.paid)}</summary>
        <p>집 ↔ 인천공항 T2 왕복 · 예약·결제 완료</p>
        <p>출국 {airportTransfer.outboundDate} 집 출발 {airportTransfer.departureTime} · 귀국 {airportTransfer.returnDate} KE644 05:45 도착 후 이용</p>
        <p>왕복 총액입니다. 귀국편 차량 픽업 시각은 별도로 확인하세요.</p>
      </details>
      <div className="expense-pending">
        <h3>예약 액티비티 <small>예상 비용 · 결제 합계 제외</small></h3>
        <p>코냑 테이스팅 2명 US$120 + 위스키 아틀리에 2명 US$200 + LAN11 가족 4명 US$536 = <strong>US${activityEstimatedTotal}</strong></p>
        <p>예약 완료 · 공개 요금으로 계산한 예상액입니다. 실제 청구액과 결제 여부는 미확인입니다. <a href="#booked-activities">날짜별 일정·요금 근거 확인 ↗</a></p>
      </div>
      <div className="expense-pending">
        <h3>아동 조식 <small>추가 확정 · 현장 결제 예정</small></h3>
        <p>두짓타니 · 12/31 아침 · 10세·8세 아동 2명 합계 <strong>S$41.97</strong> (서비스료·세금 포함)</p>
        <p>2026.12.07 호텔 확정 답변 · 12/30 체크인 시 결제합니다. 아직 미결제로 결제 합계에는 포함하지 않았습니다. <a href={hotel.propertyMessageUrl} target="_blank" rel="noreferrer">숙소 메시지 ↗</a></p>
      </div>
      <div className="expense-pending">
        <h3>교통·선택 비용 <small>미예약 · 합계 제외</small></h3>
        <ul><li>12/30 창이 T4 → 두짓타니: Grab 사전예약 예정 · 12/26–27쯤 앱의 예약 가능 기간 재확인 · 현재 미예약·요금 미확정</li><li>호텔 → 크루즈 터미널: Grab 또는 대형 차량 · 확정 PAT 12/31 12:30–12:45 도착 기준으로 견적 확인·예약</li><li>추가 침대: 현재 예약에 추가되지 않음 · 필요할 때만 요금과 가능 여부 문의</li></ul>
        <p>위 항목은 결제 합계에 포함하지 않았습니다.</p>
      </div>
      <p className="expense-footnote">결제 합계: {won(flightPaidTotal + hotel.paid + airportTransfer.paid + travelInsurance.paid)} + {usd(cruisePaidCents)}. 크루즈는 완납했으며, 영수증 통화인 USD로 표시했습니다. 실제 카드 원화 청구액을 확인하기 전에는 임의 환산해 합산하지 않습니다.</p>
    </section>
  );
}
