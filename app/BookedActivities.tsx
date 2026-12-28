import { activityFees, activityEstimatedTotal } from "./activityFees";

const assetPath = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
const tastingSource = "https://disneycruise.disney.go.com/en-sg/onboard-activities/beverage-seminars-tastings/";

const days = [
  {
    date: "2026-12-31", label: "12/31 목", port: "싱가포르 · 승선", note: "PAT 12:30–12:45 · 최종 승선 16:00 · 출항 17:00", fee: activityFees.cognac,
    activity: { time: "22:00–23:00", title: "코냑 테이스팅", subtitle: "Cognac Tasting", guests: "성인 1명 · 18세 이상", description: "설명을 들으며 코냑을 시음하는 세미나. 장소는 승선 후 앱에서 확인합니다.", image: "/images/booked-cognac.jpg", alt: "코냑이 담긴 테이스팅 잔 네 개", source: tastingSource, credit: "Disney · 공식 참고 사진" },
  },
  {
    date: "2027-01-01", label: "1/1 금", port: "해상 · 새해 첫날", note: "테이스팅 장소와 새해 행사·불꽃놀이 시간을 승선 후 앱에서 확인", fee: activityFees.whisky,
    activity: { time: "21:15–22:15", title: "위스키 아틀리에", subtitle: "The Whisky Atelier", guests: "성인 1명 · 18세 이상", description: "전문가의 설명과 함께 싱글 몰트와 숙성 위스키를 시음합니다. 장소는 승선 후 확인합니다.", image: "/images/booked-whisky.jpg", alt: "나무 테이블 위 위스키 잔 두 개", source: tastingSource, credit: "Disney · 공식 참고 사진" },
  },
  {
    date: "2027-01-02", label: "1/2 토", port: "랑카위 · 말레이시아", note: "하선 가능 07:00 · 최종 승선 18:00", fee: activityFees.langkawi,
    activity: { time: "09:00–13:45", title: "랑카위 케이블카", subtitle: "LAN11 · SkyWalk & SkyBridge", guests: "가족 4명", description: "크루즈 터미널에서 버스로 이동 후 SkyCab 익스프레스 레인 이용, Eagle’s Nest SkyWalk와 SkyBridge 관람. SkyGlide 티켓 포함이며, 운행 중단·긴 대기 시 계단을 이용합니다.", image: "/images/booked-langkawi.jpg", alt: "랑카위 열대우림 위 스카이브리지와 케이블카 전망", source: "https://www.expedia.com/Things-To-Do-In-Langkawi.d6126505.Travel-Guide-Activities", credit: "Expedia · 랑카위 SkyBridge" },
  },
  { date: "2027-01-03", label: "1/3 일", port: "해상", note: "My Plans에 추가 예약 없음 · 선내 공연·놀이기구 이용 또는 휴식", activity: null },
  { date: "2027-01-04", label: "1/4 월", port: "싱가포르 · 하선", note: "07:00부터 하선 시작 예정 · 22:30 KE644 출발", activity: null },
];

export default function BookedActivities() {
  return (
    <section className="section booked-section" id="booked-activities" aria-labelledby="booked-activities-title">
      <div className="section-heading">
        <span className="kicker">MY PLANS · DISNEY ADVENTURE</span>
        <h2 id="booked-activities-title">예약 <em>일정</em></h2>
        <p>예약 액티비티 3개 · 날짜별 시간과 예상 요금</p>
      </div>
      <div className="booked-dining"><strong>12/31–1/3 매일 저녁</strong><span>17:45 메인 다이닝</span><span>20:15 공연</span><small>예약 화면의 배정 시간 · 식사는 약 15분 변동 가능, 공연명·정확한 시간은 승선 후 확인</small></div>
      <div className="booked-days">
        {days.filter((day) => day.activity).map((day) => day.activity && (
          <article className="booked-day" key={day.date}>
            <figure className="booked-photo"><img src={assetPath(day.activity.image)} alt={day.activity.alt} width="640" height="480" loading="lazy" /><figcaption><a href={day.activity.source} target="_blank" rel="noreferrer">{day.activity.credit}</a></figcaption></figure>
            <div className="booked-event">
              <header className="booked-event-top"><div className="booked-date"><time dateTime={day.date}>{day.label}</time><span>{day.port}</span></div><span className="booked-status">예약 완료</span></header>
              <div className="booked-title"><h3>{day.activity.title}</h3><strong>{day.activity.time}</strong></div>
              <p className="booked-subtitle">{day.activity.subtitle} <span>· {day.activity.guests}</span></p>
              <p className="booked-description">{day.activity.description}</p>
              {day.fee && <div className="booked-fee"><div><span>{day.fee.unit}</span><strong>참여 인원 합계 US${day.fee.total}</strong></div><small>{day.fee.calculation}</small><small>{day.fee.basis} · <a href={day.fee.source} target="_blank" rel="noreferrer">{day.fee.sourceLabel} ↗</a></small></div>}
              <p className="booked-day-note">{day.note}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="booked-fee-total"><strong>예약 액티비티 예상 합계 <span>US${activityEstimatedTotal}</span></strong><p>코냑 US${activityFees.cognac.total} + 위스키 US${activityFees.whisky.total} + LAN11 US${activityFees.langkawi.total} · 요금 조사 2026.12.07</p><small>LAN11은 자녀 10세·8세 기준으로 계산했습니다. 10세부터 US$139가 적용됩니다. 테이스팅은 공개된 예약 사례 2곳에서 같은 요금을 확인했으며, 이번 항차의 확정 요금은 My Reservations에서 확인해야 합니다. 추가 세금·수수료가 있으면 최종 금액은 달라질 수 있습니다. <a href="https://www.globetrottingtravelblog.com/misc_blogpost_details/disney_adventure_booking_guide/" target="_blank" rel="noreferrer">테이스팅 요금 참고 자료 ↗</a></small></div>
      <details className="booked-reminders">
        <summary>선택 체험 · 더피와 친구들 조식 (유료 · 예약 여부 미확인)</summary>
        <p>Bon Voyage Breakfast with Duffy’s Friends · Hollywood Spotlight Club에서 캐릭터와 사진을 찍고 기념품을 받는 조식입니다. 등장 캐릭터는 달라질 수 있습니다. 예약과 추가 요금은 Navigator 앱 또는 DECK 6 Guest Services에서 확인하세요. 예상 합계에서 제외했습니다.</p>
      </details>
      <div className="booked-other-days" aria-label="그 밖의 날짜">
        {days.filter((day) => !day.activity).map((day) => (
          <article key={day.date}>
            <time dateTime={day.date}>{day.label}</time>
            <div><h3>{day.port}</h3><p>{day.note}</p></div>
          </article>
        ))}
      </div>
      <details className="booked-reminders"><summary>참여 전 확인할 사항</summary><ul>
        <li>코냑 테이스팅과 위스키 아틀리에는 각각 성인 1명으로 예약했습니다.</li>
        <li>테이스팅 취소는 체험 시작 24시간 전까지입니다. 이후 취소·불참 시 전액 부과됩니다.</li>
        <li>LAN11은 영어로 진행하며 일정 속도로 걷는 구간·경사·계단이 있습니다. 걷기 편한 신발, 모자·선크림을 준비하고 집합 장소·시각은 승선 후 확인하세요.</li>
        <li>LAN11 취소는 별도 조건이 없다면 출항 3일 전까지 가능합니다. 날씨에 따라 코스가 변경될 수 있습니다.</li>
        <li>예약 완료와 결제 완료는 별개입니다. 이번 My Plans 상세에는 금액이 표시되지 않아 결제 합계에는 추가하지 않았습니다.</li>
      </ul></details>
      <p className="booked-source">시간과 운영은 변경될 수 있습니다. <a href="https://disneycruise.disney.go.com/my-disney-cruise/my-reservations/" target="_blank" rel="noreferrer">디즈니 My Reservations</a> 또는 승선 후 Navigator 앱에서 최종 확인하세요.</p>
    </section>
  );
}
