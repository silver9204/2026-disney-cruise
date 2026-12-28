const guide =
  "https://cdn1.parksmedia.wdprapps.disney.com/vision-dam/digital/parks-platform/parks-global-assets/disney-cruise-line/guest-services/navigator-app/DCL_Day-1-Navigator_28-JUL.pdf?CMP=DCL_FAQ_Adventure_Guide_English";
export const officialActivities =
  "https://disneycruise.disney.go.com/en-sg/onboard-activities/list/adventure-ship/";
const chapters = [
  [
    "앱·Wi-Fi",
    "비행기 모드를 켠 뒤 Wi-Fi를 다시 켜고 DCL-GUEST에 연결하세요. Navigator에 예약 영문명·생년월일·객실 15150을 입력하세요. 앱 이용은 무료이며 일반 인터넷은 별도입니다.",
  ],
  [
    "승선일·점심",
    "13:30까지 객실 문 옆 카드함에서 키카드 확인. 짐은 통상 18시까지 배달됩니다. 점심은 DECK 6의 Enchanted Summer 또는 DECK 17 AFT의 Pixar Market 뷔페를 확인하세요. 전원 안전훈련 참석 · A1과 시각은 앱과 키카드에서 재확인하세요.",
  ],
  [
    "공연·캐릭터",
    "Navigator에서 우리 가족의 공연 배정 시간 확인. 캐릭터 예약은 Onboard Fun → Characters에서 참여자 전원과 시간을 선택하세요.",
  ],
  [
    "키즈클럽",
    "8세와 10세 모두 Oceaneer Club 이용 연령입니다. 승선일 터미널에서 14시까지 또는 선내 DECK 8 MID에서 등록하세요. 밴드 보증금은 개당 US$25, 반납 시 환불됩니다.",
  ],
  [
    "저녁 식사",
    "17:45 배정 기준 17:40 도착 권장. 매일 Navigator에서 식당과 메뉴를 확인하세요. 팔로 트라토리아는 10세 이상 유료 예약제입니다.",
  ],
  [
    "음료·라운지",
    "오늘의 음료와 패키지는 서버에게 가격을 먼저 확인하세요. 해적 테마는 Buccaneer Bar, 무알코올 음료는 Tiana’s Bayou Lounge에서 찾아보세요.",
  ],
  [
    "사진·스파·특별식",
    "사진 패키지, 스파 이용권과 특별 식당은 별도 요금과 예약 조건을 확인하세요. Mike & Sulley’s는 아시아 요리, Palo는 이탈리아 요리입니다.",
  ],
  [
    "하선 준비",
    "1/3 밤 22시까지 위탁할 짐에 태그를 붙여 객실 밖에 두세요. 여권·갈아입을 옷·필수품은 따로 챙기세요. 아침 식당은 전날 서버에게 확인하고, 하선 전 My Charges를 저장하세요.",
  ],
];
export function ShipDocuments({ compact = false }: { compact?: boolean }) {
  return (
    <details className="ship-docs" open={!compact}>
      <summary>선내 이용 안내 · 공식 문서</summary>
      <div className="trip-actions">
        <a href={guide} target="_blank" rel="noreferrer">
          공식 가이드 10쪽 ↗
        </a>
        <a
          href="https://disneycruise.disney.go.com/en-sg/ships/deck-plans/adventure/"
          target="_blank"
          rel="noreferrer"
        >
          공식 데크 지도 ↗
        </a>
        <a href={officialActivities} target="_blank" rel="noreferrer">
          공식 시설·체험 목록 ↗
        </a>
        <a
          href="https://disneycruise.disney.go.com/en-sg/ships/adventure/disney-adventure-pre-arrival/"
          target="_blank"
          rel="noreferrer"
        >
          승선 준비 안내 ↗
        </a>
      </div>
      <p>
        항목을 눌러 한국어 요약을 확인하세요. 운영 시간과 장소는 승선 후
        Navigator 공지가 우선입니다.
      </p>
      <div className="chapter-list">
        {chapters.map(([title, body], i) => (
          <details key={title}>
            <summary>{title}</summary>
            <p>{body}</p>
            <a
              href={guide + "#page=" + (i + 2)}
              target="_blank"
              rel="noreferrer"
            >
              원문 {i + 2}쪽 ↗
            </a>
          </details>
        ))}
      </div>
    </details>
  );
}

// Supplement the photo galleries with individual venues. Empty locations use Navigator.
const entries = [
  [
    "3 Wishes",
    "17",
    "FWD",
    "쇼핑",
    "컨시어지 구역 · 주얼리 매장, 출입 조건 확인",
  ],
  [
    "Alley Cat Café",
    "7",
    "AFT",
    "카페",
    "앨리 캣 카페 · 산프란소쿄 거리에서 커피와 간식",
  ],
  [
    "Animator’s Table",
    "9",
    "AFT",
    "식당",
    "애니메이터스 테이블 · 회전식 저녁 식사, 배정 확인",
  ],
  [
    "Avengers Assemble!",
    "10",
    "MID",
    "공연",
    "어벤져스 어셈블 · 가든 스테이지의 마블 액션 공연",
  ],
  ["Bacha Coffee", "", "", "카페", "바샤 커피 · 매장 위치와 운영 시간 확인"],
  [
    "Baymax Cinemas",
    "7",
    "AFT",
    "공연",
    "베이맥스 영화관 · 상영작과 시작 시각은 앱에서 확인",
  ],
  [
    "Baymax Super Exercise Expo",
    "10",
    "MID",
    "공연",
    "베이맥스 운동 체험 · 이매지네이션 가든",
  ],
  [
    "Beverage Tastings",
    "",
    "",
    "식당",
    "주류 테이스팅 · 코냑과 위스키 각각 성인 1명 예약, 장소는 앱에서 확인",
  ],
  [
    "Bewitching Boba and Brews",
    "10",
    "AFT",
    "카페",
    "디스커버리 리프 · 버블티와 음료",
  ],
  [
    "Bibbidi Bobbidi Boutique",
    "7",
    "MID",
    "키즈",
    "비비디 바비디 부티크 · 어린이 변신 체험, 예약·추가 요금 확인",
  ],
  ["Buccaneer Bar", "6", "AFT", "카페", "버커니어 바 · 해적 테마 바"],
  ["Castle Collection", "11", "MID", "쇼핑", "캐슬 컬렉션 · 성 테마 기념품"],
  [
    "Cosmic Kebabs",
    "10",
    "AFT",
    "식당",
    "코스믹 케밥 · 디스커버리 리프 간편식",
  ],
  [
    "D Lounge",
    "7",
    "MID",
    "공연",
    "디 라운지 · 가족 참여 프로그램과 이벤트 확인",
  ],
  ["Diamonds and Wishes", "7", "MID", "쇼핑", "다이아몬드와 장신구"],
  [
    "Disney Studio and Royal Studio",
    "7",
    "MID",
    "쇼핑",
    "디즈니 스튜디오 · 로열 스튜디오 기념사진 촬영",
  ],
  [
    "Duffy and Friends Shop",
    "7",
    "AFT",
    "쇼핑",
    "더피와 친구들 기념품 · 영화관 근처",
  ],
  [
    "Duffy and The Friend Ship",
    "",
    "",
    "공연",
    "더피와 친구들 공연 · 장소와 시간은 앱에서 확인",
  ],
  ["Edge", "7", "AFT", "키즈", "엣지 · 11–14세 청소년 클럽"],
  [
    "Fitness Center",
    "10",
    "MID",
    "휴식",
    "피트니스 센터 · 일부 수업은 승선 후 예약",
  ],
  ["Garden Bar", "11", "MID", "카페", "가든 바 · 이매지네이션 가든 전망"],
  [
    "Garden Stage",
    "10",
    "MID",
    "공연",
    "가든 스테이지 · 어벤져스와 베이맥스 공연",
  ],
  [
    "Gramma Tala’s Kitchen",
    "10",
    "MID",
    "식당",
    "그라마 탈라 키친 · 이매지네이션 가든 간편식",
  ],
  [
    "Groot Galaxy Spin",
    "18",
    "AFT",
    "놀이",
    "그루트 회전 놀이기구 · 마블 랜딩",
  ],
  [
    "Infinite Bliss Spa – ELEMIS at Sea",
    "10",
    "MID",
    "휴식",
    "인피니트 블리스 스파 · 유료 트리트먼트와 레인포레스트 이용권",
  ],
  ["Infinity Bar", "18", "AFT", "카페", "인피니티 풀 옆 음료 바"],
  [
    "Infinity Pool",
    "18",
    "AFT",
    "놀이",
    "인피니티 수영장 · 이용 연령과 운영 시간 확인",
  ],
  [
    "Ironcycle Test Run",
    "19",
    "AFT",
    "놀이",
    "아이언사이클 테스트 런 · 롤러코스터 탑승 조건 확인",
  ],
  [
    "“it’s a small world” nursery!",
    "8",
    "FWD",
    "키즈",
    "영유아 돌봄 · 생후 6개월–3세, 유료, 최소 1시간 예약",
  ],
  [
    "Let’s Set Sail",
    "",
    "",
    "공연",
    "출항 축하 행사 · 승선일 시간과 장소 확인",
  ],
  [
    "The Lion King: Celebration in the Sky",
    "",
    "",
    "공연",
    "라이온 킹 불꽃놀이 · 진행일과 관람 위치는 선내 공지 확인",
  ],
  ["Market Bar", "17", "AFT", "카페", "마켓 바 · 픽사 마켓 근처"],
  [
    "Marvel Style Studio",
    "6",
    "AFT",
    "키즈",
    "마블 스타일 스튜디오 · 히어로 변신 체험, 추가 요금 확인",
  ],
  [
    "Mickey's Color Spin Dance Party",
    "",
    "",
    "공연",
    "미키 댄스 파티 · 가족 참여 행사",
  ],
  [
    "Mike and Sulley's Flavors of Asia",
    "10",
    "AFT",
    "식당",
    "마이크 앤 설리 · 아시아 요리, 예약과 추가 요금 확인",
  ],
  [
    "Mowgli’s Eatery",
    "10",
    "MID",
    "식당",
    "모글리 식당 · 이매지네이션 가든 간편식",
  ],
  [
    "The National Geographic Store",
    "7",
    "AFT",
    "쇼핑",
    "내셔널 지오그래픽 기념품",
  ],
  [
    "Navigator's Club",
    "6",
    "AFT",
    "식당",
    "내비게이터스 클럽 · 승선일 점심 후보, 저녁은 앱 배정 확인",
  ],
  [
    "Opulence Spa – ELEMIS at Sea",
    "18",
    "FWD",
    "휴식",
    "오퓰런스 스파 · 컨시어지 전용",
  ],
  [
    "Palace Treasures",
    "17",
    "FWD",
    "쇼핑",
    "팰리스 트레저스 · 컨시어지 구역 출입 조건 확인",
  ],
  ["Palo Café", "10", "AFT", "카페", "팔로 카페 · 이탈리아 커피와 간식"],
  ["Pics Photo Shop", "7", "FWD", "쇼핑", "사진 구매 · 월트 디즈니 극장 근처"],
  [
    "Pixar Market Restaurant",
    "17",
    "AFT",
    "식당",
    "픽사 마켓 · 승선일 점심 뷔페, 저녁은 배정 확인",
  ],
  [
    "Pizza Planet",
    "17",
    "MID",
    "식당",
    "피자 플래닛 · 토이 스토리 플레이스의 간편식",
  ],
  [
    "Private Karaoke Rooms",
    "7",
    "MID",
    "놀이",
    "가족 노래방 · 전용 방 예약과 이용 요금 확인",
  ],
  [
    "Pym Quantum Racers",
    "18",
    "AFT",
    "놀이",
    "핌 퀀텀 레이서 · 마블 랜딩 범퍼카",
  ],
  ["Room Service", "", "", "식당", "룸서비스 · 객실에서 메뉴와 추가 요금 확인"],
  ["Royal Court Lounge", "6", "MID", "카페", "로열 코트 라운지 · 타운 스퀘어"],
  [
    "Royal Society for Friendship and Tea",
    "",
    "",
    "키즈",
    "프린세스 티파티 · 유료 예약 체험",
  ],
  ["Spellbound", "6", "MID", "카페", "스펠바운드 · 타운 스퀘어 테마 바"],
  [
    "Stitch's Ohana Grill",
    "10",
    "AFT",
    "식당",
    "스티치 오하나 그릴 · 디스커버리 리프 간편식",
  ],
  [
    "Taverna Portorosso",
    "11",
    "AFT",
    "카페",
    "타베르나 포르토로소 · 이탈리아 테마 바",
  ],
  [
    "Tiana's Bayou Lounge",
    "5",
    "MID",
    "카페",
    "티아나 라운지 · 뉴올리언스 테마 음료",
  ],
  [
    "Treasures Untold",
    "10",
    "AFT",
    "쇼핑",
    "트레저스 언톨드 · 디스커버리 리프 기념품",
  ],
  ["TWG Tea", "", "", "카페", "TWG 티 · 차와 선물 구매"],
  ["Vibe", "7", "AFT", "키즈", "바이브 · 14–17세 청소년 클럽"],
  [
    "Walt Disney Theatre",
    "5–7",
    "FWD",
    "공연",
    "월트 디즈니 극장 · 입장층과 배정 공연 시간 확인",
  ],
  ["Wayfinder Bar", "10", "AFT", "카페", "웨이파인더 베이 음료 바"],
  [
    "Wheezy’s Freezies",
    "17",
    "MID",
    "카페",
    "위지스 프리지가 있는 아이스크림 코너",
  ],
  [
    "World of Disney",
    "5",
    "MID",
    "쇼핑",
    "월드 오브 디즈니 · 캐릭터 상품과 선물",
  ],
  [
    "World of Disney Too",
    "5",
    "MID",
    "쇼핑",
    "월드 오브 디즈니 투 · 티아나 라운지 근처",
  ],
  [
    "Guest Services",
    "6",
    "MID",
    "편의",
    "게스트 서비스 · 선내 결제 정산, 분실물, 더피 조식 문의",
  ],
  [
    "Big Hero Arcade",
    "7",
    "AFT",
    "놀이",
    "빅 히어로 아케이드 · 산프란소쿄 거리 게임 시설",
  ],
  [
    "Disney Imagination Garden",
    "10",
    "MID",
    "공연",
    "디즈니 이매지네이션 가든 · 야외 무대와 식당",
  ],
  [
    "Disney Discovery Reef",
    "10",
    "AFT",
    "식당",
    "디즈니 디스커버리 리프 · 간편식과 음료",
  ],
  [
    "Sunnyside Pool",
    "17",
    "MID",
    "놀이",
    "써니사이드 수영장 · 토이 스토리 플레이스",
  ],
  [
    "Toy Story Splash Pad",
    "17",
    "MID",
    "놀이",
    "토이 스토리 어린이 물놀이 공간",
  ],
  ["Running Track", "18", "MID", "휴식", "러닝 트랙 · 산책과 조깅"],
];
export const directory = entries.map(
  ([title, deck, zone, category, description]) => ({
    title,
    category,
    description,
    meta: category,
    locations: deck ? [{ deck, zone, venue: "" }] : [],
    group: "",
    index: -1,
  }),
);
export function galleryCategory(group: string, index: number) {
  if (group === "restaurants") return "식당";
  if (group === "activities")
    return index === 3 ? "키즈" : index === 4 ? "휴식" : "공연";
  return index === 4 ? "카페" : "놀이";
}
export const normalizeSearch = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f’'\s]/g, "")
    .normalize("NFC");

export const searchAliases: Record<string,string> = {
  "Disney Seas the Adventure":"디즈니 씨즈 어드벤처",
  "Remember":"리멤버",
  "Moana: Call of the Sea":"모아나",
  "Oceaneer Club":"Disney's Oceaneer Club 오세니어 오셔니어 키즈클럽",
  "Marvel Landing":"마블 랜딩",
  "Toy Story Place":"토이 스토리 플레이스",
  "San Fransokyo Street":"산프란소쿄 거리",
  "Wayfinder Bay":"웨이파인더 베이",
  "Animator’s Palate":"애니메이터 팔레트",
  "Hollywood Spotlight Club":"할리우드 스포트라이트 더피 조식",
  "Enchanted Summer":"Enchanted Summer Restaurant 인챈티드 서머 뷔페 조식 중식",
  "Palo Trattoria":"팔로 트라토리아",
  "Navigator's Club":"네비게이터스 클럽 중식",
  "Pixar Market Restaurant":"픽사 마켓 조식 중식",
  "Guest Services":"고객센터 게스트 서비스 분실물",
};
