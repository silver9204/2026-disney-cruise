import { airfareTotal, seatTotal, flightPaidTotal, won } from "./flightPayments";
import { cruisePayments, cruisePaidCents, cruisePaymentStatementUrl, usd } from "./cruisePayments";
import { hotelBooking as hotel } from "./hotelBooking";
import { activityEstimatedTotal, activityFees } from "./activityFees";
import { airportTransfer } from "./airportTransfer";
import { travelInsurance } from "./travelInsurance";

export default function TravelExpenses() {
  const esimPaid = 6159 + 2481;
  const paidWon = flightPaidTotal + hotel.paid + airportTransfer.paid + travelInsurance.paid + esimPaid;

  return (
    <section className="section expense-section" id="expenses">
      <div className="section-heading">
        <span className="kicker">TRAVEL EXPENSES</span>
        <h2>여행 <em>경비</em></h2>
      </div>

      <div className="expense-paid-total">
        <span>결제 완료 합계</span>
        <p><strong>{won(paidWon)}</strong><span>+</span><strong>{usd(cruisePaidCents)}</strong></p>
        <small>통화별 합계 · 네이버페이 포인트 2,481원 포함 · 미결제·예상 비용 제외</small>
      </div>

      <div className="expense-group">
        <h3>결제 완료 <span>5개 항목</span></h3>
        <dl className="expense-ledger">
          <div className="expense-row">
            <dt><strong>항공</strong><p>대한항공 4인 왕복 · 귀국 유료좌석 포함</p><small>9/13 결제 · 항공권 {won(airfareTotal)} + 좌석 {won(seatTotal)}</small><a href="#flight-documents">항공권·좌석 영수증 ↗</a></dt>
            <dd>{won(flightPaidTotal)}</dd>
          </div>
          <div className="expense-row">
            <dt><strong>크루즈</strong><p>디즈니 어드벤처 · 4박 · 완납</p><small>{cruisePayments.map((item) => `${item.date} ${item.label} ${usd(item.amountCents)}`).join(" · ")}</small><a href={cruisePaymentStatementUrl} target="_blank" rel="noreferrer">결제내역서 ↗</a></dt>
            <dd>{usd(cruisePaidCents)}</dd>
          </div>
          <div className="expense-row">
            <dt><strong>숙박</strong><p>두짓타니 라구나 · 12/30–31 · 1박</p><small>9/17 결제 · 객실료 {won(hotel.roomCharge)} + 세금 {won(hotel.tax)} · 환불 불가</small><a href={hotel.confirmationUrl} target="_blank" rel="noreferrer">예약·결제 내역 ↗</a></dt>
            <dd>{won(hotel.paid)}</dd>
          </div>
          <div className="expense-row">
            <dt><strong>공항 콜밴</strong><p>집 ↔ 인천공항 T2 · 왕복</p><small>12/30 집 출발 {airportTransfer.departureTime} · 1/5 KE644 05:45 도착 후 이용 · 귀국 픽업 시각 확인 필요</small></dt>
            <dd>{won(airportTransfer.paid)}</dd>
          </div>
          <div className="expense-row">
            <dt><strong>해외 eSIM</strong><p>유심사 · 싱텔 완전 무제한 1일권 3개</p><small>12/28 발송 완료 · 쿠폰 할인 후 카드 6,159원 + 네이버페이 포인트 2,481원</small></dt>
            <dd>{won(esimPaid)}</dd>
          </div>
          <div className="expense-row">
            <dt><strong>여행자보험</strong><p>삼성화재 · 가족 4명 · 12/30–1/5</p><small>12/16 가입·결제 · 해외 의료비 상해·질병 각 5천만원 · 자기부담금 없음</small><a href={travelInsurance.policyUrl} target="_blank" rel="noreferrer">보험증권 ↗</a></dt>
            <dd>{won(travelInsurance.paid)}</dd>
          </div>
        </dl>
      </div>

      <div className="expense-group">
        <h3>결제 예정·예상 비용</h3>
        <dl className="expense-ledger">
          <div className="expense-row">
            <dt><strong>아동 조식 <span className="expense-status">결제 예정</span></strong><p>두짓타니 · 12/31 아침 · 아동 2명</p><small>예약 확정 · 세금·서비스료 포함 · 12/30 체크인 시 결제</small><a href={hotel.propertyMessageUrl} target="_blank" rel="noreferrer">호텔 확인 답변 ↗</a></dt>
            <dd>S$41.97</dd>
          </div>
          <div className="expense-row">
            <dt><strong>예약 액티비티 <span className="expense-status estimate">예상</span></strong><p>코냑 1명 US${activityFees.cognac.total} · 위스키 1명 US${activityFees.whisky.total} · LAN11 4명 US${activityFees.langkawi.total}</p><small>공개 요금 기준 · 실제 청구액·결제 여부 미확인</small><a href="#booked-activities">예약 일정·요금 근거 ↗</a></dt>
            <dd>US${activityEstimatedTotal}</dd>
          </div>
        </dl>
      </div>

      <div className="expense-undecided">
        <h3>금액 미정</h3>
        <ul>
          <li><strong>창이 T4 → 두짓타니</strong><span>12/26–27 Grab 사전예약 확인 · 미예약</span></li>
          <li><strong>호텔 → 크루즈 터미널</strong><span>12/31 PAT 12:30–12:45에 맞춰 차량 예약</span></li>
          <li><strong>추가 침대</strong><span>미신청 · 필요 시 요금·가능 여부 문의</span></li>
        </ul>
      </div>
      <p className="expense-footnote">크루즈 비용은 USD 결제내역 기준입니다. 카드 원화 청구액은 아직 반영하지 않았습니다.</p>
    </section>
  );
}
