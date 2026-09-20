/* 프로젝트 내용 데이터
 * 카드 문구, 상세 설명, 성과 수치, 차트 행을 이 파일에서 편집합니다.
 * 화면 구조와 클릭 기능은 app.js에 두어 내용 수정과 동작 수정을 분리했습니다.
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: 'cozy', phase: 'FINAL', cardTitle: '체형 기반\n패션 추천', cardCopy: '상세 치수를 몰라도 추천을 시작할 수 있게 입력·추정·추천 흐름을 연결했습니다.', title: 'COZY', kicker: 'FINAL · AI FASHION SERVICE',
    summary: '101명 설문으로 기능 범위를 좁히고, 신체치수 추정의 기준을 바로잡아 실제 사용 흐름에 연결했습니다.',
    role: '신체치수 추정·추론 API, 공유 옷장 도메인과 모바일 연동. 기존 입력·사진 업로드 구조를 이어받아 구현했습니다.',
    tags: ['Python', 'Django', 'React Native'],
    metric: { value: '1.537 cm', label: '정의 교정·재학습 후 다리 길이 MAE' },
    problem: '온라인 의류 선택에서 자신의 상세 치수를 모르는 사용자가 많았습니다. 키·몸무게나 사진으로 치수를 추정하더라도 측정 부위의 정의가 다르면 추천에 쓰기 어렵습니다.',
    decisions: [
      { title: '설문을 기능 범위로 바꾸기', body: '101명 설문에서 옷장 기능 희망 94%, 날씨·TPO의 선택 영향 85%, 체형 추천 희망 85%를 확인했습니다. 상세 치수를 모르는 진입 장벽을 낮추려 키·몸무게 기반 추정을 먼저 두고, 사진 입력은 선택 경로로 검토했습니다. 데이터·API 비용과 구현 일정도 함께 봤습니다.' },
      { title: '모델보다 먼저 측정 정의 확인', body: '기존 예측은 실제 길이보다 한쪽으로 크게 치우쳤습니다. 랜드마크가 서비스에서 쓰려는 다리 길이와 달랐습니다. 동일 4,485행의 정답 기준으로 비교하고, 길이 정의를 교정한 뒤 모델을 분리해 재학습했습니다.' },
      { title: '사진과 공유 상태는 실패 조건까지 보기', body: '143명 비교에서 사진은 가슴·허리 오차를 줄였지만 다른 5개 부위는 악화했습니다. 공유옷장에서는 비동기 업로드 사이 공유방 상태가 사라지는 문제를 DB 예약 상태로 다뤘고, 멤버십·역할에 따라 접근을 제한했습니다.' }
    ],
    result: '동일 4,485행에서 다리 길이 MAE가 11.613→1.537cm로 바뀌었습니다. 측정 정의 교정과 재학습을 함께 반영한 결과입니다. 추론 실패 사유·지연 상태 처리와 공유방·멤버·아이템 API도 모바일 흐름에 연결했습니다.',
    limitations: '사진의 효과는 부위마다 달랐고, 추천 만족도는 측정하지 않았습니다. 현재 코드에서는 새 추정값이 직접 입력한 치수를 덮을 수 있습니다.',
    next: '직접 입력값을 우선 보존하고, 사람 단위로 분리한 평가에서 부위별 사진 채택 기준을 검증하겠습니다. 추천에는 사람의 관련도 라벨을 붙여 NDCG@K와 사용자 평가를 따로 보겠습니다.',
    architecture: ['키·몸무게 / 선택 사진', 'Django 추론 API', '치수·체형 추정', '결과·실패 상태 저장', '모바일 프로필·추천'],
    chart: { title: '다리 길이 오차 비교', unit: 'cm', rows: [{ label: '기존 대체 정의', value: 11.613 }, { label: '정의 교정·재학습', value: 1.537 }], note: '낮을수록 좋음 · 동일 4,485행·정확 정의 정답 기준. 기존 181명 모델과 exact-v2 교차검증 결과 비교.' },
    survey: { count: 101, rows: [{ label: '옷장 기능 희망', value: 94 }, { label: '날씨·TPO 영향', value: 85 }, { label: '체형 추천 희망', value: 85 }], note: '발표 자료의 설문 요약. 각 비율은 서로 다른 문항을 뜻하며, 동일한 선호 순위로 해석하지 않습니다.' },
    photo: { count: 143, rows: [{ label: '가슴', without: 4.755, with: 3.532 }, { label: '허리', without: 4.117, with: 3.187 }], note: 'MAE(cm), 낮을수록 좋음. 사진은 위 두 부위를 개선했지만 엉덩이·허벅지·종아리·팔뚝·어깨의 오차는 늘었습니다. 부위별 하이브리드는 아직 적용하지 않았습니다.' },
    evidence: [
      { label: '프로젝트 저장소', href: 'https://github.com/SKNETWORKS-FAMILY-AICAMP/SKN28-FINAL-1Team' },
      { label: '길이 비교 원본', href: 'https://github.com/SKNETWORKS-FAMILY-AICAMP/SKN28-FINAL-1Team/blob/main/ml/body_measurement/data/hist/comparison_exact_lengths_v2.json' },
      { label: '사진 입력 비교', href: 'https://github.com/SKNETWORKS-FAMILY-AICAMP/SKN28-FINAL-1Team/blob/main/docs/body-measurement-api-design.md' },
      { label: '추론 구현', href: 'https://github.com/SKNETWORKS-FAMILY-AICAMP/SKN28-FINAL-1Team/blob/main/ml/body_measurement/src/inference.py' }
    ]
  },
  {
    id: 'agent', phase: '4TH', cardTitle: '복지·법령\n정보 탐색 Agent', cardCopy: '360문항으로 답변 실패를 살피고 외부 도구의 입출력 계약을 검증했습니다.', title: '옆집손주', kicker: '04 · AGENT & EVALUATION',
    summary: '고령층의 복지·법령 정보 탐색을 돕는 Agent에서 답변 평가와 외부 도구 연결을 맡았습니다.',
    role: '초기 file-search 연결, Agent backend, SSE 응답, 외부 MCP 도구·계약 테스트와 평가. 현행 GraphRAG 전체는 팀원 구현입니다.',
    tags: ['LangGraph', 'FastAPI', 'MCP'],
    metric: { value: '360 문항', label: '법령·정책·시설 정보를 다루는 평가 질문' },
    problem: '복지·법령 질문에는 근거와 최신 정보가 중요합니다. 자연스러운 문장만 읽어서는 근거 없는 단정과 정보 누락을 놓치기 쉬웠고, 모델과 외부 도구를 고를 기준도 필요했습니다.',
    decisions: [
      { title: '도구 미연결 조건을 먼저 비교', body: '법령·정책·시설 질문 360개를 만들고 모델·provider별 답변을 LLM judge로 판정했습니다. Pro 274/360, Flash 249/360, OSS 228/360으로 답변 판정만 보면 Pro가 높았지만, 응답 시간과 실패도 함께 기록했습니다. 이 비교를 실제 RAG 서비스 정확도로 해석하지 않았습니다.' },
      { title: '오답을 수선할 위치로 분류', body: '모델·문항 쌍의 오답 405건을 8유형으로 분류했습니다. 구체 데이터 누락, 근거 연결 오류, 근거 없는 단정이 66.4%를 차지해 검색 결과와 근거 연결을 먼저 점검할 대상으로 정했습니다.' },
      { title: '답변 품질과 도구 계약을 분리 검증', body: '외부 정보를 얻는 MCP 도구의 요청·응답·오류 처리를 fake API 16건과 live API 12건으로 확인했습니다. 초기 file-search, Agent backend와 SSE 응답도 연결했지만, 계약 테스트 통과를 답변 품질 개선으로 주장하지 않습니다.' }
    ],
    result: '평가 질문 360개와 오답 405건·8유형의 분석 자료를 만들었습니다. MCP 계약 테스트는 보관된 한 실행에서 fake 16/16, live 12/12로 총 28/28건을 통과했습니다.',
    limitations: '모델 판정률은 검색 도구를 연결하지 않은 후보 비교입니다. 도구 연결 후 저장된 judge 판정은 2문항뿐이라 서비스 전체의 답변 품질을 말할 수 없습니다.',
    next: 'Flash의 도구 미연결 오답 111건으로 구성한 회귀평가 후보를 실제 도구 연결 조건에서 다시 실행하고, 출처 포함률·도구 호출 성공률·답변 판정·p95 지연을 함께 추적하겠습니다.',
    architecture: ['사용자 질문', 'FastAPI · LangGraph', '검색 RAG / 외부 MCP', 'LLM 응답 · SSE', 'Trace · 오답 분석'],
    chart: { title: '도구 미연결 답변의 LLM judge 통과율', unit: '%', rows: [{ label: 'DeepSeek v4-pro · 274/360', value: 76.11 }, { label: 'DeepSeek v4-flash · 249/360', value: 69.17 }, { label: 'GPT-OSS · 228/360', value: 63.33 }], note: '각 360문항의 도구 미연결 후보 비교. 현행 RAG 서비스 정확도나 도구 연결 전후 개선율이 아닙니다. 200문항만 완료한 Qwen은 제외했습니다.' },
    evidence: [
      { label: '프로젝트 저장소', href: 'https://github.com/SKNETWORKS-FAMILY-AICAMP/SKN28-4th-1Team' },
      { label: '벤치마크 보고서', href: 'https://github.com/SKNETWORKS-FAMILY-AICAMP/SKN28-4th-1Team/blob/main/presentation/test-data/no-tool-benchmark/no_tool_benchmark_report.md' },
      { label: 'Judge 평가 원본', href: 'https://github.com/SKNETWORKS-FAMILY-AICAMP/SKN28-4th-1Team/blob/main/presentation/test-data/llm-as-a-judge/artifacts/tools-no/llm_judge_model_summary.csv' },
      { label: 'MCP 계약 테스트', href: 'https://github.com/SKNETWORKS-FAMILY-AICAMP/SKN28-4th-1Team/blob/main/external_mcp/tests/blackbox/reports/mcp_blackbox_test_report.md' }
    ]
  },
  {
    id: 'churn', phase: '2ND', cardTitle: '고객 이탈\n예측 분석', cardCopy: '놓치는 고객과 오탐 비용을 함께 비교했습니다.', title: 'CEO', kicker: '02 · CHURN PREDICTION',
    summary: '고객 이탈 예측에서 놓치는 고객과 오탐 비용을 비교하고, 판단 기준을 조정했습니다.',
    role: '국내 앱 리뷰 수집, 개인 EDA·전처리·모델링·임계값 실험. 최종 서비스에는 팀원 pipeline이 연결됐습니다.',
    tags: ['Python', 'XGBoost', 'Optuna'],
    metric: { value: '92.59%', label: '개인 실험 · 이탈 고객 재현율 175/189' },
    problem: '이탈 고객 비율이 낮아 전체 정확도만 보면 놓치는 고객이 가려졌습니다. 공개 정형 데이터에 국내 사용자의 불편이 충분히 담겨 있지 않은 점도 문제였습니다.',
    decisions: [
      { title: '리뷰와 학습 데이터를 목적에 맞게 구분', body: '국내 앱 리뷰 388,918건을 수집해 이탈 신호를 살폈습니다. 모델 학습에는 항목이 정리된 5,630행×20항목의 공개 데이터를 사용했습니다.' },
      { title: '임계값을 별도로 조정', body: '개인 XGBoost 실험에서 검증셋 F1을 기준으로 임계값 0.32를 선택했습니다. 이탈 고객을 놓치는 비용까지 실제로 최적화한 실험은 아니므로, 재현율과 오탐을 함께 보여줍니다.' },
      { title: '성공 수치 옆에 오탐도 공개', body: '이탈 189명 중 175명을 탐지했고 14명을 놓쳤습니다. 잔류 고객 45명에 대한 오탐도 함께 기록해, 재현율을 높이는 데 따른 비용을 설명했습니다.' }
    ],
    result: '앱 리뷰 388,918건 수집. 개인 평가 1,126명에서 Recall 92.59%, Precision 79.55%, ROC-AUC 0.9746을 기록했습니다.',
    limitations: '개인 분석 실험 수치입니다. 중복 행, 분할 전 결측치 대치, test가 모델 선택에 관여한 절차 때문에 일반화 성능은 별도 검증이 필요합니다.',
    next: '중복 제거와 데이터 분할을 먼저 수행하고 전처리를 학습 구간 안에서 맞추겠습니다. 모델·임계값 선택 이후 독립 평가셋으로 성능을 다시 확인하겠습니다.',
    architecture: ['공개 정형 데이터', '개인 EDA · 전처리', 'XGBoost · Optuna', '임계값 0.32', '혼동행렬 · 비용 비교'],
    chart: { title: '이탈 고객 189명에 대한 결과', unit: '명', rows: [{ label: '탐지한 이탈 고객', value: 175 }, { label: '놓친 이탈 고객', value: 14 }], note: '개인 실험 · 평가 1,126명 · 임계값 0.32. 잔류 고객 중 오탐 45명, 정상 판정 892명.' },
    evidence: [
      { label: '프로젝트 저장소', href: 'https://github.com/SKNETWORKS-FAMILY-AICAMP/SKN28-2nd-4Team' },
      { label: '개인 모델링 노트북', href: 'https://github.com/SKNETWORKS-FAMILY-AICAMP/SKN28-2nd-4Team/blob/master/back_research/%EC%A0%84%ED%95%98%EC%98%81/notebooks/modeling.ipynb' },
      { label: '개인 EDA 노트북', href: 'https://github.com/SKNETWORKS-FAMILY-AICAMP/SKN28-2nd-4Team/blob/master/back_research/%EC%A0%84%ED%95%98%EC%98%81/notebooks/EDA.ipynb' }
    ]
  },
  {
    id: 'parking', phase: '1ST', cardTitle: '주차장 검색·\n수급 분석', cardCopy: '주소를 대조해 같은 이름의 다른 장소를 구분했습니다.', title: '주차장 검색·수급 분석', kicker: '01 · DATA COLLECTION',
    summary: '동명이인 주차장에 다른 리뷰가 붙는 문제를 주소 대조로 해결했습니다.',
    role: '네이버 크롤러, 주소 정규화·대조, 수집 데이터 모델·SQL과 수집 실패 처리.',
    tags: ['Python', 'Selenium', 'SQL'],
    metric: { value: '34 개', label: '공공데이터 항목을 검토해 기능 범위 결정' },
    problem: '처음 기획한 실시간 빈자리 안내에 필요한 점유 데이터가 없었습니다. 이름으로 수집한 리뷰는 같은 이름의 다른 주차장과 연결되기도 했습니다.',
    decisions: [
      { title: '데이터가 지원하는 범위로 기획 조정', body: '공공 표준데이터 34개 항목에 실시간 점유 정보가 없음을 확인했습니다. 빈자리 예측 범위를 줄이고 운영 종료까지 남은 시간을 계산하는 방향으로 조정했습니다.' },
      { title: '이름 검색 뒤 주소로 동일 장소 확인', body: '광역시 표기를 통일하고 도로명·지번의 문자열과 번지수를 대조했습니다. 주소가 맞는 대상만 수집하고, 끝내 매칭되지 않는 대상은 기록 후 건너뛰었습니다.' },
      { title: '수급 수치에 실제 이용 경험을 보완', body: '주차 면수만으로 설명하기 어려운 현장 불편을 리뷰로 보완하고자 했습니다. 수집 결과의 DB 모델과 SQL을 정리해 검색 데이터와 연결했습니다.' }
    ],
    result: '주소 정규화와 번지수 대조를 포함한 수집 로직, 저장 모델·SQL을 구현했습니다. 데이터의 제약을 확인한 뒤 제공 가능한 기능으로 범위를 정리했습니다.',
    limitations: '실시간 빈자리 정보는 제공하지 못합니다. 주소 매칭의 정량 정확도와 다양한 주소 예외에 대한 평가는 추가로 필요합니다.',
    next: '정식 주소 식별자와 좌표를 결합하고, 오매칭 사례를 모은 평가셋으로 정밀도·누락률을 측정하겠습니다.',
    architecture: ['공공 주차장 데이터', '네이버 장소 검색', '주소 정규화·번지 대조', '일치 리뷰 수집 · DB', '검색·지역 수급 분석'],
    evidence: [
      { label: '프로젝트 저장소', href: 'https://github.com/SKNETWORKS-FAMILY-AICAMP/SKN28-1st-2team' },
      { label: '데이터 수집 코드', href: 'https://github.com/SKNETWORKS-FAMILY-AICAMP/SKN28-1st-2team/tree/main/src/collect' }
    ]
  }
];
