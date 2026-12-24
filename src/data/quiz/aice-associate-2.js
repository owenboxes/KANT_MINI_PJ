// 11~20일 차 (난이도 중). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "aice-associate-031", certId: "aice-associate", day: 11, subject: "파이썬", status: "확인 완료",
    question: "지역이 '서울'이면서 요금이 100 이상인 행을 고르는 다음 코드의 출력 결과와, 조건마다 소괄호 ()를 반드시 써야 하는 까닭으로 알맞은 것은?",
    code: "import pandas as pd\ndf = pd.DataFrame({\"지역\": [\"서울\", \"부산\", \"서울\", \"대구\", \"서울\"],\n                   \"요금\": [100, 200, 150, 300, 80]})\nr = df[(df[\"지역\"] == \"서울\") & (df[\"요금\"] >= 100)]\nprint(len(r))",
    choices: [
      "2 — & 연산자가 비교 연산자(==, >=)보다 우선순위가 높기 때문",
      "3 — & 연산자가 비교 연산자(==, >=)보다 우선순위가 높기 때문",
      "2 — 파이썬에서는 and 키워드가 숫자 비교에 동작하지 않기 때문",
      "1 — 괄호 안에 문자열과 숫자를 함께 넣을 수 없기 때문"
    ],
    answer: 1,
    explain: "서울이면서 요금이 100 이상인 행은 100과 150 두 행이에요. 파이썬에서 비트 연산자 &는 ==나 >=보다 우선순위가 높아 괄호를 빼면 \"서울\" & df[\"요금\"]부터 계산하려다 오류가 나요."
  },
  {
    id: "aice-associate-032", certId: "aice-associate", day: 11, subject: "파이썬", status: "확인 완료",
    question: "같은 고객 id의 주문 기록이 여러 번 들어 있을 때, 마지막 기록만 남기고 합계를 구하는 코드이다. 출력 결과는?",
    code: "import pandas as pd\ndf = pd.DataFrame({\"id\": [1, 1, 2, 2, 3],\n                   \"금액\": [10, 25, 30, 40, 50]})\nr = df.drop_duplicates(subset=[\"id\"], keep=\"last\")\nprint(r[\"금액\"].sum())",
    choices: [
      "90",
      "115",
      "155",
      "50"
    ],
    answer: 2,
    explain: "keep=\"last\"는 중복된 id 가운데 가장 아래쪽 행을 남겨요. id 1은 25, id 2는 40, id 3은 50이 남아 합계는 115예요. 기본값인 keep=\"first\"로 두면 10 + 30 + 50 = 90이 나와요."
  },
  {
    id: "aice-associate-033", certId: "aice-associate", day: 11, subject: "파이썬", status: "확인 완료",
    question: "이진 분류 모델의 정밀도(Precision)가 0.8, 재현율(Recall)이 0.2로 나왔다. F1 점수는 얼마인가?",
    code: null,
    choices: [
      "0.50",
      "0.40",
      "0.32",
      "0.16"
    ],
    answer: 3,
    explain: "F1 점수는 정밀도와 재현율의 조화평균인 2 × P × R ÷ (P + R)이에요. 2 × 0.8 × 0.2 ÷ (0.8 + 0.2) = 0.32로, 산술평균(0.50)보다 훨씬 낮게 나와 두 지표 중 한쪽만 낮은 불균형을 잘 드러내요."
  },
  {
    id: "aice-associate-034", certId: "aice-associate", day: 12, subject: "파이썬", status: "확인 완료",
    question: "다음 피벗 테이블 코드의 출력 결과는?",
    code: "import pandas as pd\ndf = pd.DataFrame({\"지점\": [\"A\", \"A\", \"B\"],\n                   \"상품\": [\"책\", \"펜\", \"책\"],\n                   \"매출\": [10, 20, 30]})\npt = df.pivot_table(index=\"지점\", columns=\"상품\",\n                    values=\"매출\", aggfunc=\"sum\", fill_value=0)\nprint(pt.loc[\"A\", \"책\"], pt.loc[\"B\", \"펜\"])",
    choices: [
      "10 NaN",
      "30 0",
      "20 0",
      "10 0"
    ],
    answer: 4,
    explain: "지점 A의 책 매출 합은 10이고, 지점 B에는 펜 거래가 원래 없어 결측치가 되지만 fill_value=0 덕분에 0으로 채워져요. fill_value를 빼면 NaN이 나와 후속 계산에 걸릴 수 있어요."
  },
  {
    id: "aice-associate-035", certId: "aice-associate", day: 12, subject: "파이썬", status: "확인 완료",
    question: "평균 0, 표준편차 1로 변환하는 StandardScaler 코드의 출력 결과는?",
    code: "from sklearn.preprocessing import StandardScaler\nsc = StandardScaler()\nsc.fit([[10], [10], [30], [30]])\nprint(float(sc.transform([[35]])[0][0]))",
    choices: [
      "1.5",
      "1.0",
      "0.5",
      "2.5"
    ],
    answer: 1,
    explain: "학습 자료 [10, 10, 30, 30]의 평균은 20이고 모표준편차는 10이에요. 따라서 35는 (35 - 20) ÷ 10 = 1.5로 변환돼요. StandardScaler는 범위를 0~1로 자르지 않고 평균에서 표준편차의 몇 배 떨어졌는지를 나타내요."
  },
  {
    id: "aice-associate-036", certId: "aice-associate", day: 12, subject: "파이썬", status: "확인 완료",
    question: "신경망으로 고객 등급을 3가지(0: 일반, 1: 우수, 2: 최우수)로 분류한다. 정답 열 y가 원-핫 인코딩 없이 정수 0, 1, 2 그대로 들어 있을 때, 마지막 출력층의 활성화 함수와 손실 함수의 올바른 조합은? (Keras 기준)",
    code: null,
    choices: [
      "노드 1개 · sigmoid / binary_crossentropy",
      "노드 3개 · softmax / sparse_categorical_crossentropy",
      "노드 3개 · softmax / categorical_crossentropy",
      "노드 3개 · relu / mean_squared_error"
    ],
    answer: 2,
    explain: "3개 클래스 중 하나를 고르는 다중 분류는 출력 노드를 클래스 수와 같은 3개로 두고 확률 합을 1로 만드는 softmax를 써요. 정답이 원-핫 벡터가 아니라 정수(0, 1, 2) 형태이므로 sparse_categorical_crossentropy를 짝지어야 해요."
  },
  {
    id: "aice-associate-037", certId: "aice-associate", day: 13, subject: "파이썬", status: "확인 완료",
    question: "결제 금액 열에 df[\"금액\"].describe()를 실행한 결과가 아래와 같다. 이 분포에 대한 가장 알맞은 해석은?",
    code: "count    10.0\nmean    715.0\nstd    1505.5\nmin     200.0\n25%     222.5\n50%     245.0\n75%     267.5\nmax    5000.0",
    choices: [
      "값의 75%가 267.5 이하이고 중앙값이 245인데, 큰 이상치 때문에 평균과 표준편차가 크게 끌어올려졌다",
      "평균(715)이 중앙값(245)보다 크므로 자료의 절반 이상이 715보다 큰 값을 가진다",
      "표준편차(1505.5)가 평균보다 크므로 자료가 평균 715를 중심으로 좌우 대칭 종 모양이다",
      "사분위 범위(IQR)가 45이므로 200과 5000 모두 정상 범위 안에 들어 있다"
    ],
    answer: 1,
    explain: "50%(중앙값)는 245, 75%도 267.5에 불과한데 최댓값 5000 같은 극단적인 큰 값이 평균을 715로, 표준편차를 1505.5로 크게 부풀렸어요(오른쪽 꼬리가 긴 분포). IQR은 45라 5000은 명백한 이상치예요."
  },
  {
    id: "aice-associate-038", certId: "aice-associate", day: 13, subject: "파이썬", status: "확인 완료",
    question: "순서가 있는 등급 문자열을 숫자로 바꾸는 다음 코드의 출력 결과는?",
    code: "import pandas as pd\ns = pd.Series([\"낮음\", \"보통\", \"높음\", \"매우높음\"])\nm = s.map({\"낮음\": 1, \"보통\": 2, \"높음\": 3})\nprint(int(m.isnull().sum()), float(m.sum()))",
    choices: [
      "0 6.0",
      "1 6.0",
      "0 10.0",
      "1 0.0"
    ],
    answer: 2,
    explain: "map에 전달한 딕셔너리에 없는 키(\"매우높음\")는 오류를 내지 않고 NaN으로 바뀌어요. 그래서 결측치는 1개이고, pandas sum()은 기본적으로 NaN을 빼고 더하므로 1 + 2 + 3 = 6.0이 나와요."
  },
  {
    id: "aice-associate-039", certId: "aice-associate", day: 13, subject: "파이썬", status: "확인 완료",
    question: "회귀 모델의 평가 결과 r2_score(y_true, y_pred)가 -3.0으로 나왔다. 이 결과의 정확한 해석은?",
    code: "from sklearn.metrics import r2_score\nprint(r2_score([10, 20, 30], [30, 20, 10]))\n# 출력: -3.0",
    choices: [
      "R²는 상관계수의 제곱이므로 음수가 나올 수 없어 계산 라이브러리 버그이다",
      "예측값과 실제값의 부호가 반대로 나와 오차의 평균이 정확히 -3.0이라는 뜻이다",
      "모든 값을 실제값의 평균(20)으로만 찍는 단순 기준선보다 예측 오차가 더 크다는 뜻이다",
      "데이터의 분산이 0이어서 0으로 나누기 오류가 발생한 대신 -3.0을 돌려준 것이다"
    ],
    answer: 3,
    explain: "결정 계수 R²는 1 - (모델 오차 제곱합 ÷ 평균 기준선 오차 제곱합)이에요. 모델이 모든 행을 평균(20)으로 예측하는 것보다 더 크게 틀리면 분수가 1을 넘어 R²가 음수가 돼요. 위 예에서 평균 기준 오차 제곱합은 200인데 모델 오차 제곱합은 800이라 1 - 4 = -3.0이에요."
  },
  {
    id: "aice-associate-040", certId: "aice-associate", day: 14, subject: "파이썬", status: "확인 완료",
    question: "일별 매출의 3일 이동 평균을 구하는 다음 코드의 출력 결과는?",
    code: "import pandas as pd\ns = pd.Series([10, 20, 30, 40, 50])\nr = s.rolling(3).mean()\nprint(int(r.isnull().sum()), float(r.iloc[-1]))",
    choices: [
      "3 40.0",
      "2 45.0",
      "0 40.0",
      "2 40.0"
    ],
    answer: 4,
    explain: "rolling(3)은 현재 행을 포함해 앞 3개 값이 모두 모여야 평균을 내므로 0번과 1번 인덱스 두 칸이 NaN이 돼요. 마지막 칸은 [30, 40, 50]의 평균인 40.0이에요."
  },
  {
    id: "aice-associate-041", certId: "aice-associate", day: 14, subject: "파이썬", status: "확인 완료",
    question: "부서별 점수 중앙값으로 결측치를 채우는 다음 코드의 출력 결과는?",
    code: "import pandas as pd\nimport numpy as np\ndf = pd.DataFrame({\"부서\": [\"개발\", \"개발\", \"개발\", \"영업\", \"영업\", \"영업\"],\n                   \"점수\": [80, 100, np.nan, 40, 60, np.nan]})\ndf[\"점수\"] = df[\"점수\"].fillna(df.groupby(\"부서\")[\"점수\"].transform(\"median\"))\nprint(df.loc[2, \"점수\"], df.loc[5, \"점수\"])",
    choices: [
      "90.0 50.0",
      "70.0 70.0",
      "80.0 40.0",
      "90.0 70.0"
    ],
    answer: 1,
    explain: "transform(\"median\")은 그룹별 중앙값을 원래 데이터프레임과 같은 길이의 시리즈로 돌려줘요. 개발 부서 중앙값은 90.0, 영업 부서 중앙값은 50.0이므로 각 부서 결측치에 자기 부서 중앙값이 채워져요. 70.0은 전체 중앙값으로 채웠을 때의 값이에요."
  },
  {
    id: "aice-associate-042", certId: "aice-associate", day: 14, subject: "파이썬", status: "확인 완료",
    question: "전체 100개 샘플 중 양성(1)이 10개, 음성(0)이 90개인 불균형 분류 자료에 StratifiedKFold(n_splits=5)를 적용했다. 각 검증 폴드(20개)에 들어가는 양성(1) 샘플 수와, 일반 KFold 대신 이를 쓰는 까닭은?",
    code: null,
    choices: [
      "폴드마다 10개 — 학습 데이터와 검증 데이터의 전체 크기를 다르게 맞추기 위해",
      "폴드마다 2개 — 각 폴드의 클래스 비율(10%)을 원래 자료와 똑같이 유지하기 위해",
      "폴드마다 5개 — 양성 샘플을 복제해 음성 샘플 수와 1대1로 맞추기 위해",
      "폴드마다 0개 또는 10개 — 양성 샘플을 한 폴드에 모아 극한 상황을 시험하기 위해"
    ],
    answer: 2,
    explain: "StratifiedKFold는 층화 분할로 모든 폴드에 전체 양성 비율(10%)을 고르게 나눠 5개 폴드마다 양성 2개씩 들어가요. 일반 KFold는 운이 나쁘면 어떤 검증 폴드에 양성이 하나도 안 들어가 평가가 흔들릴 수 있어요."
  },
  {
    id: "aice-associate-043", certId: "aice-associate", day: 15, subject: "파이썬", status: "확인 완료",
    question: "메모에 '긴급'이 들어간 행만 남기려고 아래 코드를 실행했더니, 빈 값 때문에 행을 고르는 곳에서 오류가 났다. contains를 알맞게 고친 것과 그때 남는 행 수는?",
    code: "import pandas as pd\nmemo = pd.Series([\"긴급 요청\", None, \"일반 문의\", \"긴급 수정\"], dtype=object)\ndf = pd.DataFrame({\"메모\": memo})\nr = df[df[\"메모\"].str.contains(\"긴급\")]",
    choices: [
      "contains(\"긴급\", case=False) — 2행",
      "contains(\"긴급\", na=True) — 3행",
      "contains(\"긴급\", na=False) — 2행",
      "contains(\"긴급\", regex=False) — 2행"
    ],
    answer: 3,
    explain: "빈 값에서는 맞는지 틀리는지 알 수 없어 True나 False 대신 빈 값이 나오고, 이것이 섞이면 행을 고를 수 없어요. na=False는 빈 값을 '들어 있지 않음'으로 쳐서 '긴급 요청'과 '긴급 수정' 2행만 남겨요. na=True도 오류는 없애지만 빈 메모까지 남아요. case는 대소문자, regex는 찾는 방식을 정할 뿐이라 오류가 그대로예요."
  },
  {
    id: "aice-associate-044", certId: "aice-associate", day: 15, subject: "파이썬", status: "확인 완료",
    question: "연속형 나이 열을 세 구간으로 나누는 다음 코드의 출력 결과는?",
    code: "import pandas as pd\nages = pd.Series([10, 20, 25, 30, 40])\ncats = pd.cut(ages, bins=[0, 20, 30, 50], labels=[\"A\", \"B\", \"C\"])\nvc = cats.value_counts()\nprint(vc[\"A\"], vc[\"B\"], vc[\"C\"])",
    choices: [
      "1 2 2",
      "1 3 1",
      "2 1 2",
      "2 2 1"
    ],
    answer: 4,
    explain: "pd.cut의 기본값은 right=True라 왼쪽 경계는 빼고 오른쪽 경계는 포함해요((0, 20], (20, 30], (30, 50]). 그래서 10·20은 A(2개), 25·30은 B(2개), 40은 C(1개)에 들어가요."
  },
  {
    id: "aice-associate-045", certId: "aice-associate", day: 15, subject: "파이썬", status: "확인 완료",
    question: "단일 결정 트리(DecisionTreeClassifier)는 학습 점수가 매우 높지만 데이터가 조금만 바뀌어도 예측이 크게 흔들렸다. 랜덤 포레스트(RandomForestClassifier)로 바꿨을 때 분산(과적합)이 줄어드는 핵심 원리는?",
    code: null,
    choices: [
      "부트스트랩 추출과 무작위 특성 선택으로 여러 트리를 만들어 합친다",
      "이전 트리가 틀린 샘플에 큰 가중치를 주어 순차적으로 오차를 끝까지 0으로 줄인다",
      "모든 수치형 특성을 평균 0, 분산 1로 자동 표준화해 거리 계산 왜곡을 없앤다",
      "트리의 깊이를 항상 1로 고정하고 학습률을 줄여 선형 경계만 학습한다"
    ],
    answer: 1,
    explain: "랜덤 포레스트는 데이터를 중복 허용 추출(배깅)하고, 각 분기에서 전체 특성 중 일부만 무작위로 골라 서로 덜 닮은 트리를 여럿 만든 뒤 투표나 평균으로 합쳐 분산을 낮춰요. 이전 오차에 가중치를 주어 순차적으로 보완하는 것은 부스팅의 원리예요."
  },
  {
    id: "aice-associate-046", certId: "aice-associate", day: 16, subject: "파이썬", status: "확인 완료",
    question: "인덱스가 일부 다른 두 데이터프레임을 세로(axis=0)와 가로(axis=1)로 합치는 다음 코드의 출력 결과는?",
    code: "import pandas as pd\nd1 = pd.DataFrame({\"A\": [1, 2]}, index=[0, 1])\nd2 = pd.DataFrame({\"B\": [3, 4]}, index=[1, 2])\nc0 = pd.concat([d1, d2], axis=0)\nc1 = pd.concat([d1, d2], axis=1)\nprint(c0.shape, c1.shape)",
    choices: [
      "(4, 2) (2, 2)",
      "(4, 2) (3, 2)",
      "(3, 2) (3, 2)",
      "(4, 1) (2, 2)"
    ],
    answer: 2,
    explain: "axis=0은 위아래로 붙여 행이 2 + 2 = 4개가 되고, 열 이름이 A와 B로 달라 열은 2개가 돼요. axis=1은 인덱스를 기준으로 양쪽을 맞추므로 인덱스 0, 1, 2 세 행과 열 A, B 두 개가 되어 (3, 2)예요."
  },
  {
    id: "aice-associate-047", certId: "aice-associate", day: 16, subject: "파이썬", status: "확인 완료",
    question: "거래 금액 열에 0원이 포함되어 있고 큰 값 쪽으로 길게 치우쳐 있다. 로그 변환을 할 때 np.log(x) 대신 np.log1p(x)를 써야 하는 까닭과 np.log1p(0)의 결과는?",
    code: null,
    choices: [
      "np.log(0)은 1이 되어 왜곡되므로 np.log1p를 쓰며, np.log1p(0)은 1.0이다",
      "np.log(0)은 0을 그대로 돌려주므로 np.log1p를 쓰며, np.log1p(0)은 -1.0이다",
      "np.log(0)은 음의 무한대(-inf)가 되어 학습이 깨지므로 np.log1p를 쓰며, np.log1p(0)은 0.0이다",
      "np.log(0)은 결측치(NaN)를 1로 덮어쓰므로 np.log1p를 쓰며, np.log1p(0)은 0.0이다"
    ],
    answer: 3,
    explain: "수학적으로 log(0)은 정의되지 않아 numpy에서 -inf가 나오고 모델 학습에 오류를 일으켜요. np.log1p(x)는 log(1 + x)를 계산하므로 0이 들어와도 log(1) = 0.0으로 안전하게 변환돼요."
  },
  {
    id: "aice-associate-048", certId: "aice-associate", day: 16, subject: "파이썬", status: "확인 완료",
    question: "특성 3개 중 1개만 타깃과 관련 있고 나머지 2개는 무작위 잡음인 회귀 자료에 Lasso(alpha=0.5)와 Ridge(alpha=0.5)를 각각 학습했다. 두 규제 모델의 계수 변화 차이로 알맞은 것은?",
    code: null,
    choices: [
      "Ridge(L2)는 잡음 특성의 계수를 정확히 0으로 만들어 변수를 자동 제거한다",
      "두 모델 모두 규제를 쓰므로 잡음 특성의 계수를 정확히 0으로 만든다",
      "Lasso(L1)는 잡음 특성의 계수를 정확히 0으로 만들어 변수 선택 효과를 낸다",
      "두 모델 모두 계수 크기를 키우는 방향으로 가중치를 조정해 과적합을 막는다"
    ],
    answer: 3,
    explain: "Lasso는 가중치 절댓값의 합(L1 규제)을 벌점으로 써서 덜 중요한 특성의 계수를 정확히 0으로 만들 수 있어요. Ridge는 가중치 제곱합(L2 규제)을 써서 계수를 0에 가깝게 줄이지만 정확히 0으로 만들지는 않아요."
  },
  {
    id: "aice-associate-049", certId: "aice-associate", day: 17, subject: "파이썬", status: "확인 완료",
    question: "점수 내림차순으로 정렬한 뒤 첫 행을 뽑는 다음 코드의 출력 결과는?",
    code: "import pandas as pd\ndf = pd.DataFrame({\"이름\": [\"민수\", \"지영\", \"현우\"],\n                   \"점수\": [70, 95, 80]})\ns = df.sort_values(\"점수\", ascending=False)\nprint(s.iloc[0][\"이름\"], s.loc[0][\"이름\"])",
    choices: [
      "지영 지영",
      "민수 지영",
      "민수 민수",
      "지영 민수"
    ],
    answer: 4,
    explain: "sort_values로 행 순서가 바뀌어도 원래 인덱스(1, 2, 0)는 따라 움직여요. 위치 기준인 iloc[0]은 맨 위 행인 '지영'을, 인덱스 라벨 기준인 loc[0]은 라벨이 0인 '민수'를 가리켜요. 정렬 뒤 위치와 라벨을 맞추려면 reset_index(drop=True)를 써요."
  },
  {
    id: "aice-associate-050", certId: "aice-associate", day: 17, subject: "파이썬", status: "확인 완료",
    question: "학습 자료에 없던 범주 '대구'가 평가 자료에 들어왔을 때 다음 OneHotEncoder 코드의 출력 결과는?",
    code: "from sklearn.preprocessing import OneHotEncoder\nohe = OneHotEncoder(sparse_output=False, handle_unknown=\"ignore\")\nohe.fit([[\"서울\"], [\"부산\"]])\nprint(ohe.transform([[\"대구\"]]).tolist())",
    choices: [
      "[[0.0, 0.0]]",
      "[[1.0, 0.0]]",
      "[[0.0, 0.0, 1.0]]",
      "[[1.0, 1.0]]"
    ],
    answer: 1,
    explain: "handle_unknown=\"ignore\"를 설정하면 학습 때 보지 못한 범주가 들어와도 오류를 내지 않고 학습된 모든 원-핫 열을 0으로 채워요. 기본값인 handle_unknown=\"error\"를 그대로 두면 transform 단계에서 예외가 발생해 실행이 멈춰요."
  },
  {
    id: "aice-associate-051", certId: "aice-associate", day: 17, subject: "파이썬", status: "확인 완료",
    question: "이진 분류 모델이 모든 평가 샘플에 같은 확률 0.5를 예측했다. 이 모델의 ROC-AUC 점수와 의미로 알맞은 것은?",
    code: null,
    choices: [
      "0.0 — 모든 양성과 음성을 완벽하게 반대로 뒤집어 예측했다는 뜻이다",
      "0.5 — 양성과 음성을 무작위로 찍는 것과 구분력이 같다는 뜻이다",
      "1.0 — 모든 샘플의 예측 확률이 일정해 분산이 0인 완벽한 모델이라는 뜻이다",
      "0.5 — 전체 샘플 중 정확히 절반을 맞혀 정확도가 항상 50%라는 뜻이다"
    ],
    answer: 2,
    explain: "ROC-AUC는 양성 샘플이 음성 샘플보다 더 높은 예측 점수를 받을 확률을 나타내요. 모든 샘플에 같은 점수를 주면 구분력이 전혀 없어 무작위 추측과 같은 0.5가 돼요. 정확도와 달리 분류 임곗값 하나에 묶이지 않고 전체 순위 분리력을 평가해요."
  },
  {
    id: "aice-associate-052", certId: "aice-associate", day: 18, subject: "파이썬", status: "확인 완료",
    question: "결측치 비율이 50%를 초과하는 열을 버리고 남은 열 목록을 출력하는 코드이다. 출력 결과는?",
    code: "import pandas as pd\nimport numpy as np\ndf = pd.DataFrame({\n    \"A\": [1, 2, 3, 4],\n    \"B\": [1, np.nan, np.nan, np.nan],\n    \"C\": [1, 2, np.nan, np.nan],\n})\nkeep = df.columns[df.isnull().mean() <= 0.5].tolist()\nprint(keep)",
    choices: [
      "['A']",
      "['A', 'B', 'C']",
      "['A', 'C']",
      "['B']"
    ],
    answer: 3,
    explain: "df.isnull().mean()은 열별 결측 비율을 구해요. A는 0.0, B는 0.75, C는 0.50이고 조건이 <= 0.5이므로 50%인 C는 살아남아 ['A', 'C']가 출력돼요."
  },
  {
    id: "aice-associate-053", certId: "aice-associate", day: 18, subject: "파이썬", status: "확인 완료",
    question: "점수로 등급을 붙인 뒤 '중' 등급의 팀별 평균을 구하는 다음 코드의 출력 결과는?",
    code: "import numpy as np\nimport pandas as pd\ndf = pd.DataFrame({\"팀\": [\"A\", \"A\", \"A\", \"A\", \"B\", \"B\"],\n                   \"점수\": [80, 60, 100, 50, 60, 90]})\ndf[\"등급\"] = np.where(df[\"점수\"] >= 90, \"상\",\n                      np.where(df[\"점수\"] >= 60, \"중\", \"하\"))\nr = df[df[\"등급\"] == \"중\"].groupby(\"팀\")[\"점수\"].mean()\nprint(r[\"A\"], r[\"B\"])",
    choices: [
      "80.0 75.0",
      "70.0 60.0",
      "80.0 60.0",
      "70.0 75.0"
    ],
    answer: 2,
    explain: "바깥 np.where가 90점 이상을 먼저 '상'으로 정하고, 나머지 가운데 60점 이상만 '중'이 돼요. 그래서 A는 80과 60의 평균 70.0, B는 60 하나라 60.0이에요. 90점 이상도 60점 이상이라고 '중'에 넣으면 80.0과 75.0으로 잘못 구해요."
  },
  {
    id: "aice-associate-054", certId: "aice-associate", day: 18, subject: "파이썬", status: "확인 완료",
    question: "회귀 모델을 학습한 결과, 학습 세트 R²가 0.38, 검증 세트 R²가 0.35로 둘 다 매우 낮게 나왔다. 이 상태의 진단과 가장 먼저 시도할 개선 방법으로 알맞은 것은?",
    code: null,
    choices: [
      "과적합 — 규제 강도(alpha)를 크게 높이고 특성을 더 많이 제거한다",
      "과적합 — 학습 데이터를 절반으로 줄여 모델이 외우지 못하게 한다",
      "과소적합 — 규제 강도를 더 키우고 트리 깊이를 1로 제한한다",
      "과소적합 — 모델 복잡도를 높이거나 유의미한 파생 특성을 추가한다"
    ],
    answer: 4,
    explain: "학습 점수와 검증 점수가 둘 다 낮으면 모델이 데이터의 패턴 자체를 충분히 배우지 못한 과소적합(높은 편향) 상태예요. 규제를 더 강하게 걸면 더 단순해져 악화되므로, 더 표현력이 큰 모델을 쓰거나 유용한 파생 변수를 추가해야 해요."
  },
  {
    id: "aice-associate-055", certId: "aice-associate", day: 19, subject: "파이썬", status: "확인 완료",
    question: "팀별로 매출 평균과 건수 합계를 한 번에 구하는 다음 코드의 출력 결과는?",
    code: "import pandas as pd\ndf = pd.DataFrame({\"팀\": [\"A\", \"A\", \"B\", \"B\"],\n                   \"매출\": [100, 200, 50, 150],\n                   \"건수\": [2, 3, 1, 4]})\ng = df.groupby(\"팀\").agg({\"매출\": \"mean\", \"건수\": \"sum\"})\nprint(g.loc[\"A\", \"매출\"], g.loc[\"B\", \"건수\"])",
    choices: [
      "150.0 5",
      "300.0 5",
      "150.0 2.5",
      "100.0 5"
    ],
    answer: 1,
    explain: "agg에 딕셔너리를 넘기면 열마다 다른 집계 함수를 적용해요. 팀 A의 매출 평균은 (100 + 200) ÷ 2 = 150.0이고, 팀 B의 건수 합계는 1 + 4 = 5예요."
  },
  {
    id: "aice-associate-056", certId: "aice-associate", day: 19, subject: "파이썬", status: "확인 완료",
    question: "이상치를 삭제하지 않고 상한선 40으로 잘라 맞추는 clip 코드의 출력 결과는?",
    code: "import pandas as pd\ns = pd.Series([10, 20, 30, 100])\nprint(s.mean(), s.clip(upper=40).mean())",
    choices: [
      "40.0 20.0",
      "40.0 30.0",
      "40.0 25.0",
      "25.0 25.0"
    ],
    answer: 3,
    explain: "원래 평균은 (10 + 20 + 30 + 100) ÷ 4 = 40.0이에요. clip(upper=40)은 40을 넘는 100을 지우지 않고 40으로 눌러 [10, 20, 30, 40]을 만들므로 평균이 25.0으로 내려가요. 100을 행째로 삭제하면 평균이 20.0이 되지만 표본 수도 줄어요."
  },
  {
    id: "aice-associate-057", certId: "aice-associate", day: 19, subject: "파이썬", status: "확인 완료",
    question: "3개 클래스(0, 1, 2) 분류 모델의 클래스별 실제 개수와 맞힌 개수가 아래와 같다. recall_score의 average=\"macro\"와 average=\"micro\" 값을 차례로 쓴 것은?",
    code: "클래스 0: 실제 10개 중 10개 맞힘 (재현율 1.0)\n클래스 1: 실제 5개 중 4개 맞힘   (재현율 0.8)\n클래스 2: 실제 5개 중 0개 맞힘   (재현율 0.0)",
    choices: [
      "0.70, 0.60",
      "0.60, 0.70",
      "0.60, 0.60",
      "0.70, 0.70"
    ],
    answer: 2,
    explain: "macro 평균은 각 클래스 재현율을 표본 수와 무관하게 같은 비중으로 평균 내어 (1.0 + 0.8 + 0.0) ÷ 3 = 0.60이에요. micro 평균은 전체 맞힌 수(14개)를 전체 표본 수(20개)로 나누어 14 ÷ 20 = 0.70이에요."
  },
  {
    id: "aice-associate-058", certId: "aice-associate", day: 20, subject: "파이썬", status: "확인 완료",
    question: "결측치가 하나 들어 있는 두 열의 피어슨 상관계수를 구하는 다음 코드의 출력 결과는?",
    code: "import pandas as pd\nimport numpy as np\ndf = pd.DataFrame({\"x\": [1, 2, 3, 4],\n                   \"y\": [2, 4, np.nan, 8]})\nprint(round(df[\"x\"].corr(df[\"y\"]), 2))",
    choices: [
      "NaN",
      "0.75",
      "0.5",
      "1.0"
    ],
    answer: 4,
    explain: "pandas의 corr()는 결측치가 있는 쌍(3, NaN)을 자동으로 빼고 나머지 유효한 쌍 (1,2), (2,4), (4,8)만으로 계산해요. 세 점이 정확히 직선 y = 2x 위에 놓이므로 상관계수는 1.0이에요."
  },
  {
    id: "aice-associate-059", certId: "aice-associate", day: 20, subject: "파이썬", status: "확인 완료",
    question: "가입일과 해지일 사이의 경과 일수를 구해 평균을 내는 다음 코드의 출력 결과는?",
    code: "import pandas as pd\ndf = pd.DataFrame({\n    \"가입\": pd.to_datetime([\"2026-01-01\", \"2026-01-10\"]),\n    \"해지\": pd.to_datetime([\"2026-01-11\", \"2026-01-30\"]),\n})\ndays = (df[\"해지\"] - df[\"가입\"]).dt.days\nprint(days.mean())",
    choices: [
      "15.0",
      "10.0",
      "20.0",
      "30.0"
    ],
    answer: 1,
    explain: "두 datetime 열을 빼면 Timedelta 시리즈(10일, 20일)가 만들어지고, .dt.days로 정수 일수 10과 20만 뽑아 평균 15.0을 구해요. 날짜 문자열 그대로 빼면 오류가 나므로 먼저 to_datetime으로 바꿔야 해요."
  },
  {
    id: "aice-associate-060", certId: "aice-associate", day: 20, subject: "파이썬", status: "확인 완료",
    question: "표준화 스케일러와 로지스틱 회귀를 Pipeline으로 묶어 5겹 교차 검증(cross_val_score)에 넘겼을 때 얻는 가장 큰 이점은?",
    code: "from sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import cross_val_score\n\npipe = Pipeline([(\"sc\", StandardScaler()), (\"clf\", LogisticRegression())])\nscores = cross_val_score(pipe, X, y, cv=5)",
    choices: [
      "교차 검증 5번 동안 스케일러의 평균과 표준편차를 전체 X에서 한 번만 계산해 속도를 높인다",
      "각 폴드의 학습 데이터로만 스케일러를 fit하고 검증 데이터에는 transform만 적용해 누수를 막는다",
      "교차 검증 없이도 하이퍼파라미터를 자동으로 최적값으로 탐색해 준다",
      "범주형 문자열 열까지 별도 인코더 없이 자동으로 원-핫 인코딩해 준다"
    ],
    answer: 2,
    explain: "Pipeline을 교차 검증에 넘기면 매 폴드마다 학습 분할에서만 스케일러의 평균·표준편차를 구해(fit) 검증 분할에 적용(transform)해요. 전체 X에 먼저 fit_transform한 뒤 교차 검증하면 검증 폴드의 통계 정보가 스며드는 데이터 누수가 생겨요."
  }
];
