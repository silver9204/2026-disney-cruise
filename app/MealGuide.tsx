import { useState } from "react";

const morning = [
  [
    "Enchanted Summer",
    "6 · MID",
    "뷔페",
    "실내에서 여유 있게 · 겨울왕국과 라푼젤 테마. 키즈클럽이나 극장에 가기 좋은 선택.",
  ],
  [
    "Pixar Market",
    "17 · AFT",
    "뷔페",
    "수영장이나 마블 랜딩에 갈 날 추천. 가족이 각자 메뉴를 고르기 편해요.",
  ],
  [
    "Room Service",
    "객실",
    "일부 유료",
    "객실에서 간단한 아침. 전날 주문 방법과 배달 가능 시간을 확인하세요.",
  ],
  [
    "Hollywood Spotlight Club",
    "8 · AFT",
    "유료 예약",
    "더피와 친구들 조식 · 운영일과 빈자리는 앱 또는 DECK 6 Guest Services에 문의하세요. 가족 예약은 미확인입니다.",
  ],
  [
    "당일 지정 식당",
    "앱 확인",
    "테이블 서비스",
    "앉아서 주문하려면 Navigator에서 Breakfast로 표시된 레스토랑을 확인하세요. 하선일은 전날 서버 안내가 우선입니다.",
  ],
];
const lunch = [
  [
    "Navigator’s Club",
    "6 · AFT",
    "첫날 추천",
    "승선 직후 앉아서 주문하고 싶을 때. 첫날 공식 점심 후보입니다. 다른 날은 당일 운영 확인.",
  ],
  [
    "Enchanted Summer",
    "6 · MID",
    "첫날 추천",
    "실내 뷔페 · 키즈클럽을 먼저 둘러볼 가족에게 추천. 식사 후 DECK 8로 이동하세요.",
  ],
  [
    "Pixar Market",
    "17 · AFT",
    "첫날 추천",
    "뷔페 · 수영복을 챙겼다면 식사 후 같은 층 토이 스토리 플레이스로 이동하세요.",
  ],
  [
    "Stitch’s Ohana Grill",
    "10 · AFT",
    "간편식",
    "햄버거와 샌드위치 · 아이들이 익숙한 메뉴를 원할 때.",
  ],
  [
    "Gramma Tala’s Kitchen",
    "10 · MID",
    "간편식",
    "모아나 테마 · 가든 스테이지 공연을 보기 전 들르기 좋은 곳.",
  ],
  [
    "Mowgli’s Eatery",
    "10 · MID",
    "간편식",
    "인도식 요리 · 가족끼리 메뉴를 나눠 먹고 싶을 때.",
  ],
  [
    "Cosmic Kebabs",
    "10 · AFT",
    "간편식",
    "케밥 · 디스커버리 리프 산책 중 가볍게.",
  ],
  [
    "Pizza Planet",
    "17 · MID",
    "간편식",
    "물놀이 후 피자 · 승선일에는 영업 여부를 먼저 확인하세요.",
  ],
  [
    "Room Service",
    "객실",
    "일부 유료",
    "투어 후나 아이들이 피곤할 때 객실에서 식사. 주문 전 요금을 확인하세요.",
  ],
];
export function MealGuide() {
  const [breakfast, setBreakfast] = useState(false);
  return (
    <section className="trip-panel">
      <small>DINING · DISNEY ADVENTURE</small>
      <h1>조식과 중식</h1>
      <div className="guide-filters">
        <button aria-pressed={breakfast} onClick={() => setBreakfast(true)}>
          조식
        </button>
        <button aria-pressed={!breakfast} onClick={() => setBreakfast(false)}>
          중식
        </button>
        <a href="#/plan">선내 일정 →</a>
      </div>
      <aside className="meal-note">
        {breakfast
          ? "1/1과 1/3은 뷔페, 1/2은 투어 집합에 맞춰 일찍 식사하세요. 1/4은 지정 식당을 확인하세요."
          : "12/31 첫 점심은 아래 세 곳 중 선택하세요. 뷔페가 붐비거나 마감이 가까우면 DECK 10 간편식 운영부터 확인하세요."}
      </aside>
      {(breakfast ? morning : lunch).map(([place, deck, kind, note]) => (
        <article className="meal-place" key={place}>
          <small>
            {/^\d/.test(deck) ? "DECK " : ""}
            {deck} · {kind}
          </small>
          <h3>{place}</h3>
          <p>{note}</p>
        </article>
      ))}
      <p>
        메뉴와 운영 시간은 Navigator에서 확인하세요. 아래 사진은 저녁 식당과
        유료 다이닝도 포함합니다.
      </p>
      <div className="trip-actions">
        <a
          href="https://disneycruise.disney.go.com/en-sg/ships/adventure/dining/"
          target="_blank"
          rel="noreferrer"
        >
          공식 다이닝 안내 ↗
        </a>
        <a href="#/ship">전체 시설 검색 →</a>
      </div>
    </section>
  );
}
