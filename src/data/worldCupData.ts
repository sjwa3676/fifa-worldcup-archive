import { EraData, TacticalEvolution, QuizQuestion } from '../types';

export const ERA_DATA_LIST: EraData[] = [
  {
    id: 'era-1930-1950',
    title: '태동과 각성의 시대',
    subtitle: '초창기 월드컵의 탄생과 전후의 위대한 복귀',
    period: '1930 - 1950',
    description: '1930년 남미의 축구 강국 우루과이에서 개최된 최초의 월드컵을 시작으로, 제2차 세계대전을 비껴간 세 대회가 펼쳐졌습니다. 이 시기는 교통과 인프라의 극심한 한계, 참혹한 전쟁의 역사 속에서도 축구가 인류 통합의 제전으로 굳건히 발돋움하는 기틀이 된 시기이자, 브라질의 슬픔인 ‘마라카나조’ 같은 세기의 충격이 기록된 무대입니다.',
    summaryPoints: [
      '1930년 우루과이: 리플리 대성당 같은 열기 속에 치러진 초대 대회에서 홈팀 우루과이가 우승컵을 안았습니다.',
      '1934년 & 1938년: 이탈리아가 명감독 비토리오 포초의 정밀한 전술로 사상 최초의 2회 연속 우승을 차지했습니다.',
      '1950년 브라질: 12년의 전쟁 공백을 깨고 복귀한 대회에서, 우루과이가 마라카낭 스타디움을 침묵시키고 극적인 우승을 차지했습니다.'
    ],
    keyHighlightImage: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=600&auto=format&fit=crop',
    tournaments: [
      {
        year: 1930,
        host: '우루과이',
        winner: '우루과이',
        runnerUp: '아르헨티나',
        topScorer: '기예르모 스타빌레 (아르헨티나 - 8골)',
        goals: 70,
        matches: 18,
        attendance: '590,549명',
        notableStory: '초대 대회 결승전은 아르헨티나와 우루과이가 각자의 전용 공을 쓰겠다고 주장해 전·후반에 서로 다른 공을 사용하여 경기를 펼친 독특한 일화를 가지고 있습니다.',
        image: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?q=80&w=400&auto=format&fit=crop'
      },
      {
        year: 1934,
        host: '이탈리아',
        winner: '이탈리아',
        runnerUp: '체코슬로바키아',
        topScorer: '올드리치 네예들리 (체코슬로바키아 - 5골)',
        goals: 70,
        matches: 17,
        attendance: '363,000명',
        notableStory: '최초로 예선 제도가 도입된 월드컵으로, 심지어 개최국인 이탈리아조차 예선 경기를 통과해야만 본선에 진출할 수 있었습니다.',
        image: 'https://images.unsplash.com/photo-1518063319789-7217e6706b04?q=80&w=400&auto=format&fit=crop'
      },
      {
        year: 1938,
        host: '프랑스',
        winner: '이탈리아',
        runnerUp: '헝가리',
        topScorer: '레오니다스 (브라질 - 7골)',
        goals: 84,
        matches: 18,
        attendance: '375,700명',
        notableStory: '전쟁의 전운이 감도는 삼엄한 정치적 환경 속 개최되었으며, 브라질의 전설적인 스타 레오니다스가 스웨덴전에서 신발이 벗겨진 채 맨발로 골을 터뜨리는 무서운 투혼을 보여주었습니다.',
        image: 'https://images.unsplash.com/photo-1431324155629-1a6edd1d141d?q=80&w=400&auto=format&fit=crop'
      },
      {
        year: 1950,
        host: '브라질',
        winner: '우루과이',
        runnerUp: '브라질',
        topScorer: '아데미르 (브라질 - 8골)',
        goals: 88,
        matches: 22,
        attendance: '1,045,246명',
        notableStory: '우승이 거의 확실시되던 홈팀 브라질이 최종 경기에서 우루과이에 1-2로 역전패하여 국장(國葬) 수준의 통곡이 발생했습니다. 이 사건은 리우데자네이루의 상처인 ‘마라카나조’로 영원히 기억됩니다.',
        image: 'https://images.unsplash.com/photo-1509840144214-1716fa4ee1f5?q=80&w=400&auto=format&fit=crop'
      }
    ]
  },
  {
    id: 'era-1954-1974',
    title: '전설들과 패러다임의 전쟁',
    subtitle: '스위스의 기적에서 요한 크루이프의 토탈 풋볼까지',
    period: '1954 - 1974',
    description: '펠레, 가린샤, 베켄바우어, 그리고 크루이프까지 이름만으로도 가슴 뛰는 영웅들이 전세계를 전율시킨 위대한 황금기입니다. 1954년 무적 헝가리를 무너뜨린 서독의 의지가 미디어를 통해 TV 생중계되기 시작했고, 전술적으로도 삼바 4-2-4에서 역사상 가장 혁명적인 아이디어인 ‘토탈 풋볼’까지 축구의 문법 자체가 송두리째 뒤바뀌었습니다.',
    summaryPoints: [
      '1954년 스위스: ‘베른의 기적’으로 불리는 결승전에서 무적의 마자르 군단 헝가리를 꺾은 독일의 투지가 전후 국가 발흥의 상징이 되었습니다. 대한민국이 역사적인 첫 출전을 이루었습니다.',
      '1958년 스웨덴: 17세 소년 펠레(Pelé)가 혜성같이 등장하여 완벽한 축구황제의 등극을 세계에 선포했습니다.',
      '1970년 멕시코: 펠레 최후의 3대 우승이자 역사상 가장 매혹적인 예술 브라질팀의 쇼케이스가 컬러 TV 중계로 보급되었습니다.',
      '1974년 서독: 리베로의 교과서 베켄바우어가 이끄는 서독이 혁신적인 토탈 풋볼러 크루이프의 네덜란드를 접전 끝에 가라앉히며 유서 깊은 트로피를 차지했습니다.'
    ],
    keyHighlightImage: 'https://images.unsplash.com/photo-1579952365873-27f3bade9f55?q=80&w=600&auto=format&fit=crop',
    tournaments: [
      {
        year: 1954,
        host: '스위스',
        winner: '서독',
        runnerUp: '헝가리',
        topScorer: '산도르 코치시 (헝가리 - 11골)',
        goals: 140,
        matches: 26,
        attendance: '767,000명',
        notableStory: '기세등등하던 예선 8-3으로 서독을 참패시켰던 헝가리를 결승에서 다시 만나 0-2의 열세를 극복하고 3-2로 월드컵 역사상 최고의 업셋 우승인 ‘베른의 기적’을 일궈냈습니다. 대한민국은 이때 전란의 참화 속에서 60여 시간 고단한 수송 비행을 견디고 투지 하나로 출전하여 뜨거운 박수를 받았습니다.',
        image: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?q=80&w=400&auto=format&fit=crop'
      },
      {
        year: 1958,
        host: '스웨덴',
        winner: '브라질',
        runnerUp: '스웨덴',
        topScorer: '쥐스트 퐁텐 (프랑스 - 13골)',
        goals: 126,
        matches: 35,
        attendance: '819,810명',
        notableStory: '단일 대회 최다골 기록(13골)을 남긴 프랑스의 퐁텐도 위대했지만, 정작 무대를 훔친 것은 월드컵 최연소 우승 및 득점 기록을 모두 경신해버린 17세의 삼바 영웅 펠레였습니다.',
        image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=400&auto=format&fit=crop'
      },
      {
        year: 1962,
        host: '칠레',
        winner: '브라질',
        runnerUp: '체코슬로바키아',
        topScorer: '가린샤 (브라질), 발렌틴 이바노프 (소련) 등 6명 (각 4골)',
        goals: 89,
        matches: 32,
        attendance: '897,070명',
        notableStory: '펠레가 부상으로 조기 탈락했음에도 불구하고, 신기의 드리블러 ‘새 수술이(가린샤)’가 팀을 전적으로 이끌며 이탈리아와 맞붙은 조별예선 ‘산티아고의 전투’ 등 불뿜는 거친 혈전을 헤치고 브라질의 대회 2연패를 완성해냈습니다.',
        image: 'https://images.unsplash.com/photo-1510566339491-1ef2474b8f43?q=80&w=400&auto=format&fit=crop'
      },
      {
        year: 1966,
        host: '잉글랜드',
        winner: '잉글랜드',
        runnerUp: '서독',
        topScorer: '에우제비우 (포르투갈 - 9골)',
        goals: 89,
        matches: 32,
        attendance: '1,563,000명',
        notableStory: '축구 종가 잉글랜드가 최초로 줄리메컵을 들어 올렸으나, 결승전 허스트의 슈팅이 크로스바를 맞고 골라인 안에 들어갔는지는 지금까지도 영원한 역사적 미스터리로 남아있습니다. 한편 신비의 북한 군단이 이탈리아를 격파하고 8강 신화를 작성하며 아시아 파란을 불러일으켰습니다.',
        image: 'https://images.unsplash.com/photo-1544698310-74ea9d1c8258?q=80&w=400&auto=format&fit=crop'
      },
      {
        year: 1970,
        host: '멕시코',
        winner: '브라질',
        runnerUp: '이탈리아',
        topScorer: '게르트 뮐러 (서독 - 10골)',
        goals: 95,
        matches: 32,
        attendance: '1,603,975명',
        notableStory: '사상 최고 수준의 완성도를 자랑하는 펠레, 토스탕, 리벨리누의 브라질 공격진이 완벽히 가동되며 3관왕에 등극, 쥘 리메 컵을 영구 영토로 소유하게 되었습니다. 이때 축구장에 옐로/레드카드가 처음 공식 배포되어 신사적 룰을 정립했습니다.',
        image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=400&auto=format&fit=crop'
      },
      {
        year: 1974,
        host: '서독',
        winner: '서독',
        runnerUp: '네덜란드',
        topScorer: '그제고시 라토 (폴란드 - 7골)',
        goals: 97,
        matches: 38,
        attendance: '1,865,754명',
        notableStory: '요한 크루이프의 ‘토탈 풋볼’ 네덜란드가 압도적 점유와 전방위 압박으로 극착을 받았으나, 영리한 ‘차르’ 베켄바우어가 버틴 조직적인 서독이 냉철하게 공세를 마크해 내며 안방 우승의 패권을 움켜쥐었습니다.',
        image: 'https://images.unsplash.com/photo-1526676001775-44089b7473b5?q=80&w=400&auto=format&fit=crop'
      }
    ]
  },
  {
    id: 'era-1978-1998',
    title: '글로벌 엔터테인먼트 쇼',
    subtitle: '마라도나의 신의 손에서 바조의 애끓는 눈물까지',
    period: '1978 - 1998',
    description: '컬러 미디어의 완숙과 위성 방송망의 비약적 발전은 월드컵을 전세계 60억 인구가 매 경기 동시 몰입하는 최고의 상업적 스포츠이자 메가 이벤트로 격상시켰습니다. 1986년 디에고 마라도나가 단 한 대회에서 보여준 전대미문의 ‘원맨 캐리 쇼’는 전 세계 축구 팬들의 뇌리에 지워지지 않는 강렬한 아이콘으로 남았고, 1994년 뜨거운 캘리포니아 볕 아래 떨군 바조의 승부차기 눈물은 비장한 드라마와도 같았습니다.',
    summaryPoints: [
      '1986년 멕시코: 디에고 마라도나가 축구 역사에 영원히 각인될 ‘신의 손’ 골과 60미터 단독 드리블 원더골을 잉글랜드전에 기록했습니다.',
      '1994년 미국: 사커 불모지인 미국에서 치러진 월드컵은 관람석 신기록을 경신하며 성대한 쇼비즈니스로 진일보했고, 결승전 사상 최초의 승부차기 드라마를 연출했습니다.',
      '1998년 프랑스: 지네딘 지단의 위풍당당한 기량과 자국 영웅의 완벽한 멀티골로 가공할 삼바 군단을 잠재우고 자국 최전성기에 마침표를 찍었습니다.'
    ],
    keyHighlightImage: 'https://images.unsplash.com/photo-1511886929837-354d827aae26?q=80&w=600&auto=format&fit=crop',
    tournaments: [
      {
        year: 1978,
        host: '아르헨티나',
        winner: '아르헨티나',
        runnerUp: '네덜란드',
        topScorer: '마리오 켐페스 (아르헨티나 - 6골)',
        goals: 102,
        matches: 38,
        attendance: '1,545,791명',
        notableStory: '자국 군부 독재 정권의 혹독한 통제 속에서 마리오 켐페스의 전력 질주와 결승전을 가득 수놓은 특이한 ‘종이 가루’ 연출이 유명합니다. 크루이프가 없는 네덜란드를 꺾고 정상을 밟았습니다.',
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=400&auto=format&fit=crop'
      },
      {
        year: 1982,
        host: '스페인',
        winner: '이탈리아',
        runnerUp: '서독',
        topScorer: '파올로 로시 (이탈리아 - 6골)',
        goals: 146,
        matches: 52,
        attendance: '2,109,727명',
        notableStory: '브라질의 위대한 황금 4중주(지쿠, 소크라치스, 팔캉, 세레주)가 펼친 낭만적 삼바 축구를, 완벽한 역습 킬러 파올로 로시가 이끈 빗장수비 이탈리아가 해트트릭으로 침몰시켰습니다.',
        image: 'https://images.unsplash.com/photo-1552667466-07770ae110db?q=80&w=400&auto=format&fit=crop'
      },
      {
        year: 1986,
        host: '멕시코',
        winner: '아르헨티나',
        runnerUp: '서독',
        topScorer: '게리 리네커 (잉글랜드 - 6골)',
        goals: 132,
        matches: 52,
        attendance: '2,394,115명',
        notableStory: '포클랜드 전쟁의 처참한 후유증 속 치러진 아르헨티나 대 잉글랜드전에서, 마라도나는 손으로 밀어 넣은 부정적인 ‘신의 손’ 논란 4분 뒤에, 절묘한 하프라인 단독 출발로 5명을 완전히 낙엽처럼 쓸어 넘긴 세기의 예술 골을 기록 우승을 완성했습니다.',
        image: 'https://images.unsplash.com/photo-1524015364290-95a279093f4e?q=80&w=400&auto=format&fit=crop'
      },
      {
        year: 1990,
        host: '이탈리아',
        winner: '서독',
        runnerUp: '아르헨티나',
        topScorer: '살바토레 스킬라치 (이탈리아 - 6골)',
        goals: 115,
        matches: 52,
        attendance: '2,516,215명',
        notableStory: '수비적 지공 위주로 역사상 경기당 골수가 가장 낮아 지루한 대회로 손꼽혔으나, ‘철인’ 로타르 마테우스의 지휘 아래 장벽 붕괴에 활기를 얻은 서독이 1986년 패배를 깔끔히 설복하며 3번째 영광을 재현했습니다.',
        image: 'https://images.unsplash.com/photo-1560272564-c83d66b1ad12?q=80&w=400&auto=format&fit=crop'
      },
      {
        year: 1994,
        host: '미국',
        winner: '브라질',
        runnerUp: '이탈리아',
        topScorer: '흐리스토 스토이치코프 (불가리아), 올레크 살렌코 (러시아) (각 6골)',
        goals: 141,
        matches: 52,
        attendance: '3,587,538명',
        notableStory: '대회 내내 부상과 고난을 딛고 신적인 구세주 역할을 수행한 이탈리아 최고의 판타지스타 로베르토 바조가 결승 승부차기에서 마지막 하늘 위로 실축 공을 날리고 고개를 푹 숙인 모습은 축구사 가장 뜨거운 눈물의 아이콘이 되었습니다.',
        image: 'https://images.unsplash.com/photo-1508847154043-be12a3b2b6c6?q=80&w=400&auto=format&fit=crop'
      },
      {
        year: 1998,
        host: '프랑스',
        winner: '프랑스',
        runnerUp: '브라질',
        topScorer: '다보르 슈케르 (크로아티아 - 6골)',
        goals: 171,
        matches: 64,
        attendance: '2,785,100명',
        notableStory: '당대 최고의 괴물 공격수 호나우두가 미지의 급성 컨디션 난조로 침묵하는 사이, 프랑스의 영웅 지단이 결승 전반에만 공중 머리받기 슛으로 2골을 연속 터지게 만들며 생애 최고의 환희를 만끽했습니다.',
        image: 'https://images.unsplash.com/photo-1551244072-5d12893278ab?q=80&w=400&auto=format&fit=crop'
      }
    ]
  },
  {
    id: 'era-2002-2022',
    title: '글로벌 제국과 대황제의 대관식',
    subtitle: '한일의 붉은 물결에서 메시의 완벽한 메가드라마 대관식까지',
    period: '2002 - 2022',
    description: '월드컵은 마침내 아시아와 아프리카, 중동 대륙의 장벽까지 완벽히 정복하며 말 그대로 ‘지구촌 전체의 축제’가 되었습니다. 전술적으로는 한 치의 오차도 허용치 않는 점진적 티키타카 패스 축구와 정교한 전술 방어, 고도화된 비디오 판독(VAR) 기술의 개입이 늘어났습니다. 그리고 2022년 겨울, 축구 역사상 가장 위대한 피날레를 장식하며 21세기 신화의 종착지에 리오넬 메시가 황금 대관을 올렸습니다.',
    summaryPoints: [
      '2002년 한일: 아시아 최초로 치러진 역사적 대회에서 영리한 거장 부르조 히딩크가 이끄는 대한민국이 거대한 승부욕으로 아시아 유일의 ‘신화적 4강’에 상륙했습니다.',
      '2010년 남아공: 무서운 패스 조직 체제인 ‘라 로하’ 스페인의 우아한 티키타카(Tiki-Taka) 전술이 역사상 첫 보상컵을 확보했습니다.',
      '2014년 브라질: 영원히 지워지지 않는 일격인 미네이랑의 비극(서독 7 : 1 브라질)의 충격이 중계되었습니다.',
      '2022년 카타르: 축구의 화신 리오넬 메시(Lionel Messi)가 결승전에서 승부차기 끝에 펠레와 마라도나를 뛰어넘는 커리어 그랜드슬래머 최고 신황제로 우뚝 섰습니다.'
    ],
    keyHighlightImage: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?q=80&w=600&auto=format&fit=crop',
    tournaments: [
      {
        year: 2002,
        host: '대한민국 · 일본',
        winner: '브라질',
        runnerUp: '독일',
        topScorer: '호나우두 (브라질 - 8골)',
        goals: 161,
        matches: 64,
        attendance: '2,705,197명',
        notableStory: '대한민국의 밤거리를 수놓은 수천만 붉은악마의 거리 응원이 지구촌을 감동시켰으며, 1998년 실축 후 부활을 별렀던 최고의 ‘호돈신’ 호나우두가 독특한 반달 머리 모양으로 올리버 칸을 두 번 뚫어 내며 역사를 썼습니다.',
        image: 'https://images.unsplash.com/photo-1543351611-58f69d7c1781?q=80&w=400&auto=format&fit=crop'
      },
      {
        year: 2006,
        host: '독일',
        winner: '이탈리아',
        runnerUp: '프랑스',
        topScorer: '미로슬라프 클로제 (독일 - 5골)',
        goals: 147,
        matches: 64,
        attendance: '3,359,439명',
        notableStory: '결승 연장전에서 축구 황혼의 지네딘 지단이 자극하는 이탈리아 수비수 마테라치의 가슴을 머리로 세차게 들이받고 붉은 카드를 받아 퇴장한 ‘헤드벗 스캔들’은 역사에 오래 회고됩니다.',
        image: 'https://images.unsplash.com/photo-1550136513-548af44d6723?q=80&w=400&auto=format&fit=crop'
      },
      {
        year: 2010,
        host: '남아프리카공화국',
        winner: '스페인',
        runnerUp: '네덜란드',
        topScorer: '토마스 뮐러 (독일), 다비드 비야 (스페인) 등 4명 (각 5골)',
        goals: 145,
        matches: 64,
        attendance: '3,178,856명',
        notableStory: '부부젤라 소음 속 펼쳐진 아프리카 대지에서 패스의 극의에 도달한 스페인이 매 경기 견고한 1-0 예술로 네덜란드를 압도하고 축구 종가다운 유일무이한 세계 트로피를 선봉에 올렸습니다.',
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=400&auto=format&fit=crop'
      },
      {
        year: 2014,
        host: '브라질',
        winner: '독일',
        runnerUp: '아르헨티나',
        topScorer: '하메스 로드리게스 (콜롬비아 - 6골)',
        goals: 171,
        matches: 64,
        attendance: '3,429,873명',
        notableStory: '준결승전 축구 성지 브라질 안방에서 전차 군단 독일이 브라질을 쉴 새 없이 몰아쳐 7-1이라는 말도 안 되는 대승을 터뜨렸습니다. 브라질 현대사에 기록될 최대 비극 ‘미네이랑의 비극’입니다.',
        image: 'https://images.unsplash.com/photo-1518063319789-7217e6706b04?q=80&w=400&auto=format&fit=crop'
      },
      {
        year: 2018,
        host: '러시아',
        winner: '프랑스',
        runnerUp: '크로아티아',
        topScorer: '해리 케인 (잉글랜드 - 6골)',
        goals: 169,
        matches: 64,
        attendance: '3,031,768명',
        notableStory: '비디오 판독(VAR) 기술이 최초 도입되어 패널티킥 선언이 역대 최다를 기록했습니다. 음바페라는 초대형 번개 소년이 탄생하며 프랑스가 두 번째 삼색기를 꽂았습니다.',
        image: 'https://images.unsplash.com/photo-1431324155629-1a6edd1d141d?q=80&w=400&auto=format&fit=crop'
      },
      {
        year: 2022,
        host: '카타르',
        winner: '아르헨티나',
        runnerUp: '프랑스',
        topScorer: '킬리안 음바페 (프랑스 - 8골)',
        goals: 172,
        matches: 64,
        attendance: '3,404,252명',
        notableStory: '리오넬 메시의 운명적 커리어 여정의 종착점. 전반 2-0 리드, 후반 음바페의 90초 2골, 연장 3-3 극강 동점골, 승부차기 피를 말리는 영웅 마르티네즈의 선방극까지, 인류 역사상 최고의 결승전 각본을 소화하며 메시가 트로피를 높이 휘둘렀습니다.',
        image: 'https://images.unsplash.com/photo-1544698310-74ea9d1c8258?q=80&w=400&auto=format&fit=crop'
      }
    ]
  }
];

export const TACTICAL_EVOLUTIONS: TacticalEvolution[] = [
  {
    era: '1930s',
    name: '클래식 피라미드 포메이션 (2-3-5)',
    description: '축구의 기본 전술 태동기로, 공격에 무려 5명의 대형 포워드를 조준 배치했습니다. 수방(수비방벽)보다 공격의 막강한 화력이 무조건 경기를 이끄리라는 단순하고 맹목적인 기조였습니다.',
    bestRepresentedBy: '1930년 우루과이 국대 / 피치 폭풍 질주',
    positions: [
      { x: 50, y: 10, label: 'GK' },
      { x: 35, y: 30, label: 'DF' },
      { x: 65, y: 30, label: 'DF' },
      { x: 20, y: 55, label: 'MF' },
      { x: 50, y: 55, label: 'MF' },
      { x: 80, y: 55, label: 'MF' },
      { x: 10, y: 85, label: 'FW' },
      { x: 30, y: 85, label: 'FW' },
      { x: 50, y: 85, label: 'CF' },
      { x: 70, y: 85, label: 'FW' },
      { x: 90, y: 85, label: 'FW' }
    ],
    keyStats: ['평균 공격수 수: 5명', '후방 전문 수비진: 단 2명', '전형적 전술 사상: 화력 위주의 호쾌함']
  },
  {
    era: '1950s',
    name: '혁신적인 WM 포메이션 (3-2-2-3)',
    description: '오프사이드 규칙의 정교한 개정에 대응해 고안된 시스템입니다. 전설적 허버트 채프먼이 구축한 하이 세팅으로 공격의 "W"와 수비의 "M"이 철저하게 피치를 이중 분할 배치하며 공수 밸런스를 획기적으로 개선시켰습니다.',
    bestRepresentedBy: '1954년 무적 마자르 헝가리의 공격 변조형 시스템',
    positions: [
      { x: 50, y: 10, label: 'GK' },
      { x: 25, y: 25, label: 'DF' },
      { x: 50, y: 25, label: 'CB' },
      { x: 75, y: 25, label: 'DF' },
      { x: 35, y: 45, label: 'DMF' },
      { x: 65, y: 45, label: 'DMF' },
      { x: 35, y: 65, label: 'AMF' },
      { x: 65, y: 65, label: 'AMF' },
      { x: 15, y: 85, label: 'WF' },
      { x: 50, y: 88, label: 'CF' },
      { x: 85, y: 85, label: 'WF' }
    ],
    keyStats: ['공수 균형 분화 최초 확립', '수비벽 중앙 집중 강화', '미드필더진 삼각형 패스 빌드업의 전신']
  },
  {
    era: '1958s',
    name: '삼바 4-2-4 시스템의 정점',
    description: '펠레가 등장한 시점의 완벽하고도 탄성 강한 삼바 포메이션입니다. 수비라인에 확고한 4백 라인을 세운 채, 윙포워드와 공격수 4명이 지체 없이 날카롭게 스위칭하여 공수 전역을 화려하게 격파했습니다.',
    bestRepresentedBy: '1958년 펠레·가린샤의 전방 파괴형 브라질',
    positions: [
      { x: 50, y: 10, label: 'GK' },
      { x: 15, y: 30, label: 'LB' },
      { x: 38, y: 30, label: 'CB' },
      { x: 62, y: 30, label: 'CB' },
      { x: 85, y: 30, label: 'RB' },
      { x: 35, y: 55, label: 'CM' },
      { x: 65, y: 55, label: 'CM' },
      { x: 10, y: 85, label: 'LW' },
      { x: 40, y: 85, label: 'CF' },
      { x: 60, y: 85, label: 'CF' },
      { x: 90, y: 85, label: 'RW' }
    ],
    keyStats: ['현대 포백 시스템의 찬란한 시초', '2미들 체제와 양 측면 윙어의 전방 압박', '공격 전환 시 가공할 폭발력']
  },
  {
    era: '1974s',
    name: '크루이프의 혁명적 ‘토탈 풋볼’',
    description: '특정 포지션의 영역 개념을 완전히 해체 시켜 버렸습니다. 골키퍼를 제외한 모든 선수가 사방으로 전원 압박하고 빈자리로 쉼 없이 자유롭게 스위칭해 상대 진형을 점유하는 사상 가장 극단적이며 세련된 예술입니다.',
    bestRepresentedBy: '1974년 요한 크루이프의 위대한 오렌지 군단',
    positions: [
      { x: 50, y: 14, label: 'GK' },
      { x: 20, y: 40, label: 'Active DF' },
      { x: 50, y: 30, label: 'Sweeper' },
      { x: 80, y: 40, label: 'Active DF' },
      { x: 30, y: 58, label: 'Volante' },
      { x: 70, y: 58, label: 'Volante' },
      { x: 50, y: 65, label: 'Playmaker' },
      { x: 15, y: 78, label: 'Free-Wing' },
      { x: 40, y: 82, label: 'Dynamic Target' },
      { x: 60, y: 82, label: 'Dynamic Target' },
      { x: 85, y: 78, label: 'Free-Wing' }
    ],
    keyStats: ['전원 공격, 전원 수비의 극의', '공간(Space) 창출의 새로운 해석', '오프사이드 트랩의 극대화 기용']
  },
  {
    era: '2010s',
    name: '스페인의 무적 티키타카 (4-3-3 / False 9)',
    description: '물 흐르듯 미드필더 전진 패스와 삼각형 패스를 순식간에 수백 번 엮습니다. 확실하고 전방위적인 소유권(Possession) 확보로, 상대가 공을 만져보지도 못한 채 극도의 전술적 탈진에 빠지게 유도했습니다. 가짜 9번(False 9) 공격수 전형이 만개했습니다.',
    bestRepresentedBy: '2010년 스페인 사비-이니에스타의 패스 황금기',
    positions: [
      { x: 50, y: 10, label: 'GK' },
      { x: 15, y: 35, label: 'LB' },
      { x: 35, y: 32, label: 'CB' },
      { x: 65, y: 32, label: 'CB' },
      { x: 85, y: 35, label: 'RB' },
      { x: 50, y: 50, label: 'DMF' },
      { x: 35, y: 65, label: 'CMF' },
      { x: 65, y: 65, label: 'CMF' },
      { x: 15, y: 80, label: 'LW' },
      { x: 50, y: 78, label: 'False 9' },
      { x: 85, y: 80, label: 'RW' }
    ],
    keyStats: ['경기 점유율 평균: 65% 이상', '짧은 패스 성공률 극대화', '가짜 9번 공격형 미드필더의 유기적 침투']
  }
];

export const WORLD_CUP_QUIZ: QuizQuestion[] = [
  {
    id: 1,
    question: "1930년 개최된 역사적인 1회 월드컵의 개최국은 과연 어디일까요?",
    options: ["아르헨티나", "이탈리아", "우루과이", "브라질"],
    correctAnswerIndex: 2,
    explanation: "최초의 월드컵은 1930년 우루과이 몬테비데오 지역에서 성대하게 개최되었으며, 개최국인 우루과이가 결승전에서 아르헨티나를 4-2로 꺾고 역사적인 초대 챔피언으로 등극했습니다."
  },
  {
    id: 2,
    question: "1954년 무적이라 칭송받던 최고 전력의 헝가리를 무너뜨리고 서독이 역전 우승을 이뤄낸 스포츠 기적의 명칭은?",
    options: ["프랑크푸르트의 햇살", "베른의 기적", "뮌헨의 약속", "베를린의 함성"],
    correctAnswerIndex: 1,
    explanation: "전후 빈국 수준이던 서독이 결승에서 압도적 강자 헝가리를 상대로 0-2에서 3-2로 극적인 대역전을 일궈내 조국에 희망을 준 사건을 ‘베른의 기적(Miracle of Bern)’이라 칭송합니다."
  },
  {
    id: 3,
    question: "17세라는 경이로운 나이로 스웨덴 월드컵에 등장해 해트트릭 및 결승골을 퍼부으며 영원한 ‘축구황제’로 등극한 신화적 인물은?",
    options: ["마라도나", "펠레", "에우제비우", "가린샤"],
    correctAnswerIndex: 1,
    explanation: "펠레(Pelé)는 1958년 스웨덴 대회에서 17세 244일의 나이로 데뷔하여 최고의 드리블로 상대를 압도하며 세계 최고 신황제 타이틀에 당당히 섰습니다."
  },
  {
    id: 4,
    question: "1986년 멕시코 월드컵 8강전 잉글랜드와의 경기에서 디에고 마라도나가 선보인 유명한 첫 번째 논란의 골 제목은?",
    options: ["하늘의 도약", "천사의 날개", "황금 발가락", "신의 손 (Hand of God)"],
    correctAnswerIndex: 3,
    explanation: "마라도나는 골키퍼 피터 실턴과의 경합 중 손을 몰래 써 골망을 흔들었고, 경기 후 언론 인터뷰에서 ‘내 머리가 조금, 그리고 신의 손이 조금 들어가 기록한 골’이라고 재치 넘치게 말해 ‘신의 손’으로 오래 불립니다."
  },
  {
    id: 5,
    question: "체계적인 압박과 완벽한 스위칭 전원으로 포지션 개념을 아예 깨부순 요한 크루이프 네덜란드의 대표 전술은?",
    options: ["카테나치오 (Catenaccio)", "티키타카 (Tiki-Taka)", "토탈 풋볼 (Total Football)", "안티풋볼"],
    correctAnswerIndex: 2,
    explanation: "오렌지 군단 지휘자 요한 크루이프와 명장 미헬스 감독은 필드 위의 10명이 공격과 수비의 공간 창조를 도맡아 유기적으로 회전한 혁명 전술 ‘토탈 풋볼(Total Football)’로 축구사를 영원히 재창조했습니다."
  },
  {
    id: 6,
    question: "2022년 카타르 월드컵에서 조국 아르헨티나를 정상에 올리며 커리어 역사상 유일한 월드클래스 트로피 대관식을 완성한 사상 최강의 축구 천재는?",
    options: ["네이마르", "크리스티아누 호날두", "리오넬 메시", "킬리안 음바페"],
    correctAnswerIndex: 2,
    explanation: "리오넬 메시(Lionel Messi)는 발롱도르, UEFA 챔피언스리그, 올림픽 금메달에 이어 마침내 2022년 카타르 월드컵 골든볼과 함께 아르헨티나에 3번째 별을 달아주어 완벽한 GOAT로 우뚝 섰습니다."
  }
];
