// 21~30일 차 (난이도 상). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "aice-associate-061", certId: "aice-associate", day: 21, subject: "파이썬", status: "확인 완료",
    question: "X와 y는 서로 관계없는 난수라서 정확도가 0.5쯤 나와야 하는데 약 0.85가 나왔다. 바르게 평가하도록 고친 것은?",
    code: "rng = np.random.default_rng(0)\nX = rng.normal(size=(100, 5000))\ny = rng.integers(0, 2, 100)\n\nX_sel = SelectKBest(f_classif, k=20).fit_transform(X, y)\npipe = make_pipeline(StandardScaler(), LogisticRegression())\nprint(cross_val_score(pipe, X_sel, y, cv=5).mean())   # 약 0.85",
    choices: [
      "pipe에서 StandardScaler를 빼고, X_sel을 그대로 넘긴다",
      "고르는 열을 k=5로 줄이고, X_sel을 그대로 넘긴다",
      "교차 검증을 cv=10으로 늘리고, X_sel을 그대로 넘긴다",
      "SelectKBest를 pipe의 맨 앞에 넣고, X를 그대로 넘긴다"
    ],
    answer: 4,
    explain: "열 5,000개 가운데 y와 우연히 닮은 20개를 고를 때 검증에 쓸 행의 정답까지 이미 보았어요. SelectKBest를 pipe 안에 넣으면 폴드마다 학습 부분만 보고 고르므로 점수가 0.5 가까이로 돌아와요. 스케일러가 pipe 안에 있어도 그보다 앞에서 정답을 보고 열을 골랐다면 누수는 그대로이고, 폴드 수나 k만 바꾸어도 마찬가지예요."
  },
  {
    id: "aice-associate-062", certId: "aice-associate", day: 21, subject: "파이썬", status: "확인 완료",
    question: "주문 표와 쿠폰 사용 표를 합쳐 총 주문 금액을 구하려 아래 코드를 썼더니 실제 주문 금액 합(400)보다 크게 나왔다. 출력 결과와 그 원인으로 알맞은 것은?",
    code: "import pandas as pd\norders = pd.DataFrame({\"id\": [1, 1, 2], \"가격\": [100, 100, 200]})\ncoupons = pd.DataFrame({\"id\": [1, 1, 2], \"쿠폰\": [\"A\", \"B\", \"C\"]})\nm = pd.merge(orders, coupons, on=\"id\")\nprint(len(m), m[\"가격\"].sum())",
    choices: [
      "3 400 — id가 중복된 행은 첫 번째 것만 자동 유지된다",
      "5 600 — 양쪽 모두 id=1이 2행씩 있어 2×2=4행으로 곱해져 가격이 두 번씩 더해졌다",
      "4 500 — id=1의 쿠폰 2개만 주문 첫 행에 붙어 1행이 늘어났다",
      "6 800 — inner merge가 두 표의 모든 행을 서로 곱해 3×2=6행이 되었다"
    ],
    answer: 2,
    explain: "orders에 id=1이 2행, coupons에도 id=1이 2행 있으면 merge 시 다대다(M:N) 조합으로 id=1이 4행 생성돼요. 여기에 id=2 1행을 더해 총 5행, 가격 합은 100×4 + 200 = 600으로 부풀려져요. 합치기 전에 쿠폰 표를 id별로 먼저 집계해야 해요."
  },
  {
    id: "aice-associate-063", certId: "aice-associate", day: 21, subject: "파이썬", status: "확인 완료",
    question: "월별 매출 12개월(1월~12월)로 예측 모델을 평가한다. 매출은 한 달 늦게 확정되므로 평가 바로 앞의 한 달은 학습에 쓰지 않는다. 다음 코드가 마지막 분할에서 쓰는 학습 달과 평가 달은?",
    code: "from sklearn.model_selection import TimeSeriesSplit\ntss = TimeSeriesSplit(n_splits=3, test_size=2, gap=1)\nfor tr, te in tss.split(df):      # df는 1월부터 차례로 놓인 12행\n    ...",
    choices: [
      "학습 1~10월, 평가 11~12월",
      "학습 1~9월, 평가 10~12월",
      "학습 1~9월, 평가 11~12월",
      "학습 6~9월, 평가 11~12월"
    ],
    answer: 3,
    explain: "test_size=2라 평가 구간은 뒤에서부터 7~8월, 9~10월, 11~12월이에요. 마지막 분할은 11~12월을 평가하고, gap=1로 10월을 비워 1~9월로 학습해요. 앞 달들을 버리지 않고 쌓아 가며 학습하는 것이 기본이에요. 10월을 학습에 넣으면 실제로는 아직 확정되지 않은 값을 쓰게 되어 점수가 실제보다 좋게 나와요."
  },
  {
    id: "aice-associate-064", certId: "aice-associate", day: 22, subject: "파이썬", status: "확인 완료",
    question: "수치형 열과 범주형 열을 서로 다른 방식으로 전처리하는 ColumnTransformer 코드이다. 출력 결과는?",
    code: "import pandas as pd, numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\n\ndf = pd.DataFrame({\"나이\": [20, np.nan, 40],\n                   \"소득\": [100, 200, 300],\n                   \"지역\": [\"서울\", \"부산\", \"대구\"]})\nct = ColumnTransformer([\n    (\"num\", Pipeline([(\"imp\", SimpleImputer(strategy=\"median\")),\n                      (\"sc\", StandardScaler())]), [\"나이\", \"소득\"]),\n    (\"cat\", OneHotEncoder(sparse_output=False, drop=\"first\"), [\"지역\"]),\n])\nprint(ct.fit_transform(df).shape)",
    choices: [
      "(3, 3)",
      "(3, 5)",
      "(2, 4)",
      "(3, 4)"
    ],
    answer: 4,
    explain: "나이의 결측치는 삭제되지 않고 중앙값으로 채워져 행 수는 3 그대로예요. 수치형 2열(나이, 소득)에 지역 3종류를 drop=\"first\"로 원-핫 인코딩한 2열이 합쳐져 최종 모양은 (3, 4)예요."
  },
  {
    id: "aice-associate-065", certId: "aice-associate", day: 22, subject: "파이썬", status: "확인 완료",
    question: "양성(1) 10건, 음성(0) 90건을 두 모델로 예측한 혼동 행렬이다. 하나는 LogisticRegression(), 다른 하나는 class_weight=\"balanced\"를 준 것이다. balanced를 준 쪽과 그 모델의 정밀도, 재현율은?",
    code: "(행은 실제 0, 1이고 열은 예측 0, 1)\n\n(가) [[88  2]      (나) [[72 18]\n      [ 8  2]]           [ 2  8]]",
    choices: [
      "(나), 정밀도 약 0.31, 재현율 0.80",
      "(나), 정밀도 0.80, 재현율 약 0.31",
      "(가), 정밀도 0.50, 재현율 0.20",
      "(가), 정밀도 0.20, 재현율 0.50"
    ],
    answer: 1,
    explain: "balanced는 수가 적은 클래스를 틀렸을 때의 벌점을 키워 1이라고 더 많이 예측하게 해요. 1로 예측한 것이 4건에서 26건으로 늘어난 (나)가 그 모델이에요. 정밀도는 8÷26=약 0.31, 재현율은 8÷10=0.80이에요. 더 많이 찾아내는 대신 잘못 고르는 것도 늘어나므로 둘을 함께 봐야 해요."
  },
  {
    id: "aice-associate-066", certId: "aice-associate", day: 22, subject: "파이썬", status: "확인 완료",
    question: "고객별 누적 구매액과 고객 내 월별 비중을 함께 계산하는 다음 코드의 출력 결과는?",
    code: "import pandas as pd\ndf = pd.DataFrame({\"고객\": [\"A\", \"A\", \"B\", \"B\"],\n                   \"월\": [1, 2, 1, 2],\n                   \"금액\": [100, 300, 200, 200]})\ndf[\"누적\"] = df.groupby(\"고객\")[\"금액\"].cumsum()\ndf[\"비중\"] = df[\"금액\"] / df.groupby(\"고객\")[\"금액\"].transform(\"sum\")\nprint(df.loc[1, \"누적\"], df.loc[0, \"비중\"])",
    choices: [
      "300 0.125",
      "400 0.25",
      "400 0.125",
      "600 0.25"
    ],
    answer: 2,
    explain: "고객 A의 누적합은 1월 100, 2월 400이므로 인덱스 1의 누적은 400이에요. transform(\"sum\")은 각 행에 자기 고객의 총액(A는 400)을 채우므로 인덱스 0의 비중은 100 ÷ 400 = 0.25예요. 0.125는 전체 합 800으로 나누었을 때의 오답이에요."
  },
  {
    id: "aice-associate-067", certId: "aice-associate", day: 23, subject: "파이썬", status: "확인 완료",
    question: "범주 3개(A, B, C)를 drop_first=False로 모두 원-핫 인코딩해 절편(상수항)이 있는 선형 회귀 모델에 넣었을 때 생기는 문제와, 결정 트리 계열 모델과의 차이로 알맞은 것은?",
    code: null,
    choices: [
      "세 원-핫 열의 합이 0이 되어 선형 회귀가 학습되지 않고, 결정 트리도 똑같이 분기가 멈춘다",
      "drop_first=True를 쓰면 빠진 범주의 정보가 영구히 손실되어 선형 회귀 예측력이 반드시 떨어진다",
      "결정 트리는 원-핫 인코딩 열이 많을수록 완전 다중공선성으로 역행렬 계산 오류가 발생한다",
      "세 열의 합이 1이라 선형 회귀에 다중공선성이 생기지만 트리 모델은 영향을 덜 받는다"
    ],
    answer: 4,
    explain: "모든 범주를 다 열로 만들면 A + B + C = 1이 되어 상수항(절편)과 완전히 겹치는 선형 종속(완전 다중공선성)이 생겨 선형 모델 계수 해석이 흔들려요. 반면 트리 모델은 역행렬을 풀지 않고 매 분기마다 한 열의 기준값만 따지므로 다중공선성에 덜 민감해요."
  },
  {
    id: "aice-associate-068", certId: "aice-associate", day: 23, subject: "파이썬", status: "확인 완료",
    question: "그래디언트 부스팅의 설정을 바꾸어 가며 얻은 정확도이다. 결과를 바르게 읽고 다음에 할 일을 정한 것은?",
    code: "learning_rate | n_estimators | 학습 정확도 | 검증 정확도\n0.2           | 100          | 0.97        | 0.84\n0.05          | 100          | 0.80        | 0.79\n0.05          | 400          | 0.92        | 0.87\n0.05          | 1500         | 0.99        | 0.83",
    choices: [
      "0.05에 100개는 덜 배웠고 1500개는 지나치게 외웠으니, 400개 근처를 더 살핀다",
      "0.05에 100개는 지나치게 외웠고 1500개는 덜 배웠으니, 400개 근처를 더 살핀다",
      "0.05에 100개는 덜 배웠고 1500개는 가장 잘 배웠으니, 2000개로 더 늘려 본다",
      "0.05에서는 100개일 때 점수가 낮으니, 학습률을 0.2로 되돌리고 100개를 쓴다"
    ],
    answer: 1,
    explain: "학습률을 낮추면 트리 하나가 고치는 양이 줄어 100개로는 부족해요. 두 점수가 함께 낮은 것이 덜 배웠다는 신호예요. 1500개는 학습 점수만 오르고 검증 점수는 떨어져 과적합이에요. 학습 점수가 가장 높은 설정이 아니라 검증 점수가 가장 높은 400개 근처에서 멈출 곳을 찾아야 해요."
  },
  {
    id: "aice-associate-069", certId: "aice-associate", day: 23, subject: "파이썬", status: "확인 완료",
    question: "오른쪽으로 치우친 집값 타깃 y에 np.log1p(y)를 적용해 회귀 모델을 학습했다. 검증 데이터의 실제 집값이 [99, 199]이고, 모델의 로그 단위 예측값이 각각 np.log1p(109)와 np.log1p(189)일 때, 원래 집값 단위의 MAE를 구하는 올바른 식과 결과는?",
    code: "import numpy as np\nfrom sklearn.metrics import mean_absolute_error\ny_true = np.array([99.0, 199.0])\ny_pred_log = np.log1p(np.array([109.0, 189.0]))",
    choices: [
      "mean_absolute_error(y_true, y_pred_log) — 약 144.0",
      "mean_absolute_error(y_true, np.exp(y_pred_log)) — 10.5",
      "mean_absolute_error(y_true, np.expm1(y_pred_log)) — 10.0",
      "mean_absolute_error(np.log1p(y_true), y_pred_log) — 10.0"
    ],
    answer: 3,
    explain: "log1p(y) = log(1 + y)로 변환했으므로 원래 단위로 되돌리려면 exp(z) - 1을 계산하는 np.expm1을 써야 해요. 되돌린 예측값은 [109, 189]이고 실제값 [99, 199]와의 절대 오차는 둘 다 10이라 MAE는 10.0이에요. np.exp만 쓰면 1이 덜 빠져 [110, 190]으로 어긋나요."
  },
  {
    id: "aice-associate-070", certId: "aice-associate", day: 24, subject: "파이썬", status: "확인 완료",
    question: "정상(0) 80건, 경고(1) 10건, 장애(2) 10건을 두 모델로 예측한 혼동 행렬이다. 정확도와 Macro-F1이 더 높은 모델을 차례로 쓴 것은?",
    code: "(행은 실제 0, 1, 2이고 열은 예측 0, 1, 2)\n\n모델 A          모델 B\n[[80  0  0]     [[62  9  9]\n [ 8  2  0]      [ 1  8  1]\n [10  0  0]]     [ 1  1  8]]",
    choices: [
      "정확도 A, Macro-F1 A",
      "정확도 A, Macro-F1 B",
      "정확도 B, Macro-F1 A",
      "정확도 B, Macro-F1 B"
    ],
    answer: 2,
    explain: "정확도는 A가 82÷100=0.82, B가 78÷100=0.78이에요. Macro-F1은 세 클래스의 F1을 같은 비중으로 평균 내는데, A는 장애를 하나도 못 찾아 그 F1이 0이라 약 0.41이고 B는 약 0.67이에요. 정상이 많은 자료에서는 정확도만 보면 장애를 모두 놓치는 모델을 고를 수 있어요."
  },
  {
    id: "aice-associate-071", certId: "aice-associate", day: 24, subject: "파이썬", status: "확인 완료",
    question: "서울 지역의 요금을 999로 바꾸려고 (가)와 (나)를 차례로 실행했다. pandas 최신 버전(Copy-on-Write)에서 (가)가 원본을 바꾸지 못하는 이유와 (가), (나) 실행 직후 df.loc[0, \"요금\"]의 값은?",
    code: "import pandas as pd\ndf = pd.DataFrame({\"지역\": [\"서울\", \"부산\"], \"요금\": [100, 200]})\ndf[df[\"지역\"] == \"서울\"][\"요금\"] = 999          # (가)\ndf.loc[df[\"지역\"] == \"서울\", \"요금\"] = 999      # (나)",
    choices: [
      "(가)와 (나) 모두 원본을 바로 수정해 두 번 다 999가 된다",
      "(가)는 999로 바뀌지만, (나)는 loc이 읽기 전용이라 100으로 되돌아간다",
      "(가)와 (나) 모두 inplace=True를 적지 않아 원본이 100 그대로 남는다",
      "(가)는 복사본에 써서 100 그대로이고, (나)는 원본을 고쳐 999가 된다"
    ],
    answer: 4,
    explain: "df[조건][\"열\"] = 값처럼 대괄호를 두 번 잇는 체인 인덱싱은 앞의 필터링이 만든 임시 복사본에 값을 써서 원본 df가 바뀌지 않아요. df.loc[행 조건, 열 이름] = 값으로 한 번에 지정해야 원본이 999로 수정돼요."
  },
  {
    id: "aice-associate-072", certId: "aice-associate", day: 24, subject: "파이썬", status: "확인 완료",
    question: "학습 자료 [10, 12, 14, 16, 18]에서 구한 IQR 1.5배 경계(Q1 - 1.5×IQR, Q3 + 1.5×IQR)를 이용해 평가 자료 [2.0, 15.0, 30.0]의 값을 clip으로 고정한다. 평가 자료의 변환 결과와 학습 자료 기준으로만 경계를 구하는 이유는?",
    code: "tr = pd.Series([10, 12, 14, 16, 18])\nq1, q3 = tr.quantile(0.25), tr.quantile(0.75)\nlo, hi = q1 - 1.5 * (q3 - q1), q3 + 1.5 * (q3 - q1)\nprint(pd.Series([2.0, 15.0, 30.0]).clip(lower=lo, upper=hi).tolist())",
    choices: [
      "[10.0, 15.0, 18.0] — 평가 자료의 최솟값과 최댓값이 학습 범위를 넘지 않게 자른다",
      "[2.0, 15.0, 30.0] — 평가 자료의 자체 분위수로 경계를 새로 구해 분포를 보존한다",
      "[6.0, 15.0, 22.0] — 평가 자료 분포가 전처리 기준에 스며드는 데이터 누수를 막는다",
      "[8.0, 15.0, 20.0] — 학습 자료의 평균과 표준편차 2배 범위를 그대로 적용한다"
    ],
    answer: 3,
    explain: "학습 자료의 Q1=12, Q3=16, IQR=4이므로 하한은 12 - 6 = 6, 상한은 16 + 6 = 22예요. 평가 자료 [2.0, 15.0, 30.0]을 이 경계로 자르면 [6.0, 15.0, 22.0]이 돼요. 이상치 경계 역시 스케일링처럼 학습 자료에서만 구해야 평가 자료 누수를 막고 새 데이터 1건이 들어와도 똑같이 적용할 수 있어요."
  },
  {
    id: "aice-associate-073", certId: "aice-associate", day: 25, subject: "파이썬", status: "확인 완료",
    question: "딥러닝 모델에 드롭아웃(Dropout)과 배치 정규화(BatchNormalization) 층을 넣었다. 학습 단계와 평가(추론) 단계에서 두 층이 동작하는 방식의 차이로 알맞은 것은?",
    code: null,
    choices: [
      "추론 시에는 드롭아웃이 꺼져 모든 뉴런을 사용하고, 배치 정규화는 학습 중 모아 둔 이동 평균·분산을 사용한다",
      "추론 시에도 드롭아웃으로 뉴런을 무작위 꺼서 예측 다양성을 높이고, 배치 정규화는 현재 1건의 분산으로 정규화한다",
      "학습 시에는 드롭아웃을 끄고 추론 시에만 켜며, 배치 정규화는 두 단계 모두 똑같은 배치 통계를 쓴다",
      "추론 시에는 드롭아웃과 배치 정규화 층을 모두 가중치 0으로 바꿔 출력을 통과시키지 않는다"
    ],
    answer: 1,
    explain: "드롭아웃은 학습 때만 일부 뉴런을 무작위로 꺼 과적합을 막고, 추론 때는 모든 뉴런을 켜서 일관된 예측을 내요. 배치 정규화는 추론 때 샘플 1건만 들어와도 안정적으로 정규화할 수 있도록 학습 중 누적해 둔 전체 이동 평균과 이동 분산을 써요."
  },
  {
    id: "aice-associate-074", certId: "aice-associate", day: 25, subject: "파이썬", status: "확인 완료",
    question: "매일 아침 그날의 최종 매출을 예측하는 모델에 아래 두 파생 변수를 만들려 한다. 실전 운영 시점에 사용할 수 없는 데이터 누수 열과, 인덱스 2(3일 차) 행에서의 (어제매출, 내일매출) 값은?",
    code: "import pandas as pd\ndf = pd.DataFrame({\"일\": [1, 2, 3, 4], \"매출\": [10, 20, 30, 40]})\ndf[\"어제매출\"] = df[\"매출\"].shift(1)\ndf[\"내일매출\"] = df[\"매출\"].shift(-1)",
    choices: [
      "어제매출이 누수 열 — (40.0, 20.0)",
      "내일매출이 누수 열 — (20.0, 40.0)",
      "두 열 모두 누수 없음 — (20.0, 40.0)",
      "내일매출이 누수 열 — (40.0, 20.0)"
    ],
    answer: 2,
    explain: "shift(1)은 값을 한 칸 아래로 밀어 현재 행(3일 차, 30)에 어제 매출인 20.0을 가져와요. 반면 shift(-1)은 값을 위로 당겨 아직 일어나지 않은 4일 차 매출 40.0을 3일 차에 넣으므로 예측 시점에 알 수 없는 미래 정보 누수예요."
  },
  {
    id: "aice-associate-075", certId: "aice-associate", day: 25, subject: "파이썬", status: "확인 완료",
    question: "아래 Pipeline 안의 RandomForestClassifier의 max_depth를 GridSearchCV로 탐색하려고 한다. 오류 없이 실행되는 params 딕셔너리 작성법은?",
    code: "pipe = Pipeline([\n    (\"sc\", StandardScaler()),\n    (\"rf\", RandomForestClassifier(random_state=0)),\n])\ngs = GridSearchCV(pipe, params, cv=3)",
    choices: [
      "params = {\"max_depth\": [2, 4]}",
      "params = {\"rf.max_depth\": [2, 4]}",
      "params = {\"RandomForestClassifier__max_depth\": [2, 4]}",
      "params = {\"rf__max_depth\": [2, 4]}"
    ],
    answer: 4,
    explain: "Pipeline 내부 단계의 하이퍼파라미터를 GridSearchCV에 넘길 때는 단계별칭__매개변수명(이중 밑줄) 형식을 써야 해요. 클래스 이름이 아니라 튜플 첫 원소로 지은 별칭 \"rf\"를 써서 \"rf__max_depth\"로 지정해야 하며, 별칭 없이 쓰면 Pipeline 자체의 매개변수로 찾아 오류가 나요."
  },
  {
    id: "aice-associate-076", certId: "aice-associate", day: 26, subject: "파이썬", status: "확인 완료",
    question: "소득을 적지 않은 것 자체가 연체와 관련이 있어, 비어 있었는지를 나타내는 열을 만들고 빈 값은 중앙값으로 채우려고 한다. 다음 코드의 출력과 알맞은 수정은?",
    code: "df = pd.DataFrame({\"소득\": [100, np.nan, 300]})\ndf[\"소득\"] = df[\"소득\"].fillna(df[\"소득\"].median())\ndf[\"소득_빈값\"] = df[\"소득\"].isnull().astype(int)\nprint(df[\"소득_빈값\"].tolist())",
    choices: [
      "[0, 1, 0] — 고치지 않고 그대로 쓴다",
      "[0, 0, 0] — 표시 열을 만드는 줄을 fillna보다 앞으로 옮긴다",
      "[0, 1, 0] — 중앙값 대신 0으로 채우도록 fillna를 바꾼다",
      "[0, 0, 0] — fillna를 지우고 그 자리에 dropna를 넣는다"
    ],
    answer: 2,
    explain: "먼저 중앙값 200으로 채워 버려서, 다음 줄의 isnull()은 빈 값을 하나도 찾지 못해요. 표시 열을 먼저 만들면 [0, 1, 0]이 남고 소득도 채울 수 있어요. 빈 행을 지우면 채울 값도, 적지 않은 사람이라는 신호도 함께 사라져요."
  },
  {
    id: "aice-associate-077", certId: "aice-associate", day: 26, subject: "파이썬", status: "확인 완료",
    question: "사기 거래(1)를 놓치는 거짓 음성(FN) 비용은 건당 100만 원, 정상 거래(0)를 사기로 오인하는 거짓 양성(FP) 비용은 건당 10만 원이다. 아래 5건의 예측 확률에서 총 예상 손실 비용이 가장 작은 분류 임곗값(이상일 때 1로 예측)은?",
    code: "실제:  1    1    0    0    0\n확률: 0.8  0.4  0.6  0.3  0.1",
    choices: [
      "0.70",
      "0.50",
      "0.35",
      "0.20"
    ],
    answer: 3,
    explain: "임곗값 0.70은 FN 1건(100만 원), 0.50은 FN 1건·FP 1건(110만 원), 0.35는 FN 0건·FP 1건(10만 원), 0.20은 FN 0건·FP 2건(20만 원)이에요. FN 비용이 훨씬 클 때는 임곗값을 낮춰 0.35로 두는 것이 총 손실을 가장 크게 줄여요."
  },
  {
    id: "aice-associate-078", certId: "aice-associate", day: 26, subject: "파이썬", status: "확인 완료",
    question: "두 열로 그룹 집계한 결과를 표 형태로 펼치는 다음 코드의 출력 결과는?",
    code: "import pandas as pd\ndf = pd.DataFrame({\"지점\": [\"서울\", \"서울\", \"부산\"],\n                   \"월\": [1, 2, 1],\n                   \"건수\": [5, 3, 4]})\nu = df.groupby([\"지점\", \"월\"])[\"건수\"].sum().unstack(fill_value=0)\nprint(u.shape, int(u.loc[\"부산\", 2]))",
    choices: [
      "(2, 2) 0",
      "(3, 2) 0",
      "(2, 2) 4",
      "(2, 3) 0"
    ],
    answer: 1,
    explain: "groupby([\"지점\", \"월\"])는 (서울,1), (서울,2), (부산,1) 세 조합을 만들고, unstack은 안쪽 인덱스(월: 1, 2)를 열로 올려 지점 2행 × 월 2열인 (2, 2) 표를 만들어요. 없던 (부산, 2) 칸은 fill_value=0으로 0이 돼요."
  },
  {
    id: "aice-associate-079", certId: "aice-associate", day: 27, subject: "파이썬", status: "확인 완료",
    question: "나이(20~60)와 연매출(1,000만~1억 원)을 그대로 넣어 KMeans를 돌렸더니 연매출만으로 묶음이 갈렸다. 두 열을 표준화한 뒤 군집 수 k마다 구한 inertia가 아래와 같을 때, 알맞은 판단은?",
    code: "k       :    1     2     3     4     5     6\ninertia : 1000   520   180   150   130   118",
    choices: [
      "연매출이 고객을 더 잘 나누는 열이라서 그랬고, k는 3이 알맞다",
      "연매출의 숫자가 커서 거리를 거의 정했고, k는 3이 알맞다",
      "연매출의 숫자가 커서 거리를 거의 정했고, k는 6이 알맞다",
      "연매출이 고객을 더 잘 나누는 열이라서 그랬고, k는 6이 알맞다"
    ],
    answer: 2,
    explain: "K-Means는 점 사이의 거리로 묶으므로, 표준화하지 않으면 숫자가 큰 열이 거리를 거의 다 정해요. 그 열이 더 중요해서가 아니라 단위 때문이에요. inertia는 k를 늘리면 줄어들기 마련이라 가장 작은 값을 고르지 않고, 크게 줄다가 갑자기 완만해지는 3을 골라요."
  },
  {
    id: "aice-associate-080", certId: "aice-associate", day: 27, subject: "파이썬", status: "확인 완료",
    question: "범주를 '그 범주의 y 평균'으로 바꾸려고 한다. 마지막 행(B)의 값을 (가)와 (나) 방법으로 구하면 차례로 얼마인가?",
    code: "범주 : A  A  A  A  B\ny    : 1  0  0  1  1\n\n(가) 다섯 행을 모두 써서 범주마다 평균을 낸다\n(나) 그 행을 뺀 나머지 행만으로 범주의 평균을 내고,\n     나머지에 그 범주가 없으면 나머지 행 전체의 평균을 쓴다",
    choices: [
      "1.0, 1.0",
      "0.6, 0.5",
      "1.0, 0.0",
      "1.0, 0.5"
    ],
    answer: 4,
    explain: "B는 한 행뿐이라 (가)의 평균은 자기 정답인 1.0이 돼요. 모델이 정답을 베껴 보는 셈이라 학습 점수만 좋아져요. (나)는 나머지 네 행에 B가 없으니 그 네 행의 평균인 0.5를 써요. 이렇게 정답을 뺀 자료로 구해야 드물게 나오는 범주에서 생기는 누수를 막을 수 있어요."
  },
  {
    id: "aice-associate-081", certId: "aice-associate", day: 27, subject: "파이썬", status: "확인 완료",
    question: "집값(만 원)을 면적(㎡)과 면적(평) 두 열로 예측하는 선형 회귀를, 같은 지역에서 뽑은 두 표본으로 각각 학습했다. 결과를 바르게 읽은 것은?",
    code: "        | ㎡의 계수 | 평의 계수 | 새 자료의 MAE | 두 열의 상관계수\n표본 1  |  922      |  423      | 5,797         | 0.999\n표본 2  | -361      | 4,762     | 5,856         | 0.999",
    choices: [
      "예측은 두 모델이 비슷하지만, 계수로 한 열의 효과를 말하기는 어렵다",
      "표본 2에서 ㎡의 계수가 음수이므로, 넓은 집일수록 값이 싸다고 볼 수 있다",
      "계수의 부호가 서로 다르므로, 두 모델의 예측은 모두 쓸 수 없다",
      "평의 계수가 더 크게 나온 표본 2를 보면, 평이 ㎡보다 중요한 열이다"
    ],
    answer: 1,
    explain: "두 열은 단위만 다른 같은 정보라서, 모델은 효과를 어느 쪽에 얼마나 나누어 줄지 정하지 못하고 표본마다 계수가 크게 흔들려요. 그래도 두 계수를 합친 효과는 비슷해서 예측 오차는 거의 같아요. 계수를 해석하려면 한 열을 빼거나, 계수를 작게 묶는 Ridge를 써요."
  },
  {
    id: "aice-associate-082", certId: "aice-associate", day: 28, subject: "파이썬", status: "확인 완료",
    question: "정수만 들어 있어야 할 수량 열에 '없음'이라는 문자열이 하나 섞여 들어왔다. 아래 코드의 출력 결과와 이유를 바르게 짝지은 것은?",
    code: "import pandas as pd\ns = pd.Series([10, 20, \"없음\"])\ns_num = pd.to_numeric(s, errors=\"coerce\")\nprint(int(s_num.isnull().sum()), float(s_num.mean()))",
    choices: [
      "0 15.0 — 변환 불가 문자열이 자동으로 0으로 바뀌어 평균에 포함된다",
      "1 10.0 — 변환 불가 문자열이 NaN이 되고 mean()이 NaN을 0으로 쳐서 나눈다",
      "1 15.0 — 변환 불가 문자열이 NaN이 되고 mean()이 이를 빼고 평균을 낸다",
      "0 10.0 — 변환 불가 문자열 행을 아예 지워서 남은 두 행만으로 평균을 낸다"
    ],
    answer: 3,
    explain: "숫자와 문자열이 섞이면 열 전체가 문자열·객체형으로 읽혀 수치 집계가 막혀요. to_numeric(..., errors=\"coerce\")는 숫자로 못 바꾸는 '없음'을 NaN으로 변환해 행 수를 유지하고, mean()은 NaN을 제외한 10과 20의 평균 15.0을 구해요."
  },
  {
    id: "aice-associate-083", certId: "aice-associate", day: 28, subject: "파이썬", status: "확인 완료",
    question: "자료를 학습용과 테스트용으로 나눈 뒤 후보 모델 50개를 비교했다. 처음 보는 자료에서 낼 성능을 가장 치우치지 않게 보고한 것은?",
    code: null,
    choices: [
      "50개를 학습용으로 만들고, 테스트 점수가 가장 높은 모델과 그 점수를 보고한다",
      "학습용 안의 교차 검증으로 하나를 고르고, 그 모델의 교차 검증 점수를 보고한다",
      "학습용 안의 교차 검증으로 세 개를 남기고, 그중 가장 높은 테스트 점수를 보고한다",
      "학습용 안의 교차 검증으로 하나를 고르고, 그 모델의 테스트 점수를 보고한다"
    ],
    answer: 4,
    explain: "여러 후보에서 가장 높은 점수를 고르면 실력에 운까지 섞여 실제보다 좋게 나와요. 그래서 고르는 데 쓴 점수는 그대로 보고하면 안 돼요. 교차 검증 점수도 50개 가운데 고르는 데 썼으니 조금 부풀어 있어요. 테스트 자료는 모델을 하나로 정한 뒤 한 번만 써야 해요."
  },
  {
    id: "aice-associate-084", certId: "aice-associate", day: 28, subject: "파이썬", status: "확인 완료",
    question: "출현 빈도가 2회 미만인 희귀 범주를 '기타'로 묶은 뒤 원-핫 인코딩하는 코드이다. 묶기 전과 후의 원-핫 열 개수를 차례로 쓴 것은?",
    code: "import pandas as pd\ns = pd.Series([\"A\", \"A\", \"A\", \"B\", \"B\", \"B\", \"C\", \"D\", \"E\"])\nvc = s.value_counts()\ns_grouped = s.where(s.map(vc) >= 2, \"기타\")\nprint(pd.get_dummies(s).shape[1], pd.get_dummies(s_grouped).shape[1])",
    choices: [
      "5 2",
      "5 4",
      "5 3",
      "3 3"
    ],
    answer: 3,
    explain: "원래 고유 범주는 A, B, C, D, E 5개라 원-핫 열이 5개 생겨요. 빈도가 1회뿐인 C, D, E가 모두 '기타' 하나로 합쳐지면 고유 범주가 A, B, 기타 3개로 줄어들어 열이 3개가 되고 희귀 범주 과적합도 줄어들어요."
  },
  {
    id: "aice-associate-085", certId: "aice-associate", day: 29, subject: "파이썬", status: "확인 완료",
    question: "랜덤 포레스트의 두 가지 중요도이다. 빼더라도 검증 점수가 거의 떨어지지 않을 열 두 개는? (네 열끼리는 서로 거의 관계가 없다)",
    code: "열          | feature_importances_ | 검증 자료의 순열 중요도\n고객 번호   | 0.41                 | 0.000\n최근 접속일 | 0.33                 | 0.120\n지역        | 0.18                 | 0.002\n요금제      | 0.08                 | 0.045",
    choices: [
      "지역, 요금제",
      "최근 접속일, 요금제",
      "고객 번호, 요금제",
      "고객 번호, 지역"
    ],
    answer: 4,
    explain: "feature_importances_는 학습할 때 나누는 데 많이 쓴 열을 높게 보아서, 값이 모두 다른 고객 번호처럼 나눌 곳이 많은 열을 부풀려요. 순열 중요도는 검증 자료에서 그 열을 섞었을 때 점수가 얼마나 떨어지는지 재요. 0에 가까운 고객 번호와 지역은 새 자료를 맞히는 데 거의 도움이 되지 않아요."
  },
  {
    id: "aice-associate-086", certId: "aice-associate", day: 29, subject: "파이썬", status: "확인 완료",
    question: "두 매장의 5일 매출을 describe()로 요약한 값의 일부이다. 매장 B에서 매출이 가장 컸던 하루를 뺀 나머지 4일의 평균과, 평소 더 잘 파는 매장은?",
    code: "        매장 A   매장 B\ncount      5        5\nmean     120      200\n50%      120      100\nmax      140      620",
    choices: [
      "145, 매장 B",
      "145, 매장 A",
      "95, 매장 A",
      "95, 매장 B"
    ],
    answer: 3,
    explain: "매장 B의 합계는 200×5=1,000이고 620을 빼면 380이라, 나머지 4일의 평균은 380÷4=95예요. 매장 A는 평균과 중앙값이 모두 120이라 평소에는 A가 더 잘 팔아요. B의 평균 200은 하루의 큰 매출이 끌어올린 값이므로, 중앙값과 최댓값을 함께 봐야 해요."
  },
  {
    id: "aice-associate-087", certId: "aice-associate", day: 29, subject: "파이썬", status: "확인 완료",
    question: "뉴스 기사 한 편에 '정치, 경제, IT, 스포츠' 네 주제 중 해당되는 태그를 0개 이상 동시에 여러 개 붙이는 딥러닝 분류 모델을 만든다. 이 문제의 유형과 알맞은 출력층 활성화·손실 함수 조합은?",
    code: null,
    choices: [
      "다중 클래스 분류 — 노드 4개, softmax, categorical_crossentropy",
      "다중 레이블 분류 — 노드 4개, sigmoid, binary_crossentropy",
      "다중 레이블 분류 — 노드 4개, softmax, binary_crossentropy",
      "다중 클래스 분류 — 노드 1개, sigmoid, sparse_categorical_crossentropy"
    ],
    answer: 2,
    explain: "한 샘플에 여러 정답 태그가 동시에 켜질 수 있는 문제는 다중 레이블(Multi-Label) 분류예요. 네 태그가 서로 배타적이지 않고 각자 독립된 0/1 여부이므로, 출력 노드 4개에 각각 독립 확률을 내는 sigmoid와 binary_crossentropy를 써야 해요. softmax는 네 확률의 합을 1로 묶어 동시 선택에 맞지 않아요."
  },
  {
    id: "aice-associate-088", certId: "aice-associate", day: 30, subject: "파이썬", status: "확인 완료",
    question: "회귀 문제에서 타깃 y를 평균 100, 표준편차 20인 StandardScaler로 표준화해 학습했다. 표준화된 단위에서 검증 MAE가 0.5로 나왔다면, inverse_transform으로 원래 단위로 되돌렸을 때의 실제 MAE는 얼마인가?",
    code: null,
    choices: [
      "0.5",
      "10.0",
      "50.0",
      "110.0"
    ],
    answer: 2,
    explain: "표준화 역변환은 원래값 = 표준화값 × 표준편차 + 평균이에요. 두 값의 차이를 구하면 더해진 평균(100)은 서로 상쇄되고 표준편차(20)만 곱해지므로, 실제 단위의 MAE는 0.5 × 20 = 10.0이에요. 평균 100까지 더해 110.0으로 착각하기 쉬워요."
  },
  {
    id: "aice-associate-089", certId: "aice-associate", day: 30, subject: "파이썬", status: "확인 완료",
    question: "시간 순서대로 나눈 네 폴드의 검증 정확도이다. 다음 달부터 쓸 모델을 고르려고 할 때 가장 알맞은 선택과 까닭은?",
    code: "         | 폴드 1 | 폴드 2 | 폴드 3 | 폴드 4(가장 최근)\n모델 A   | 0.90   | 0.86   | 0.80   | 0.74\n모델 B   | 0.81   | 0.80   | 0.81   | 0.80",
    choices: [
      "모델 A — 네 폴드를 평균 낸 점수가 더 높다",
      "모델 A — 가장 잘 나온 폴드의 점수가 더 높다",
      "모델 B — 최근으로 올수록 A의 점수만 떨어진다",
      "모델 B — 네 폴드를 평균 낸 점수가 더 높다"
    ],
    answer: 3,
    explain: "평균은 A가 0.825로 B의 0.805보다 높지만, A는 최근으로 올수록 계속 떨어져 마지막에는 0.74예요. 다음 달은 가장 최근 자료와 비슷할 테니 고르게 0.80쯤을 내는 B가 알맞아요. 폴드에 시간 순서가 있을 때는 평균만 보지 말고 점수가 흘러가는 방향도 봐야 해요."
  },
  {
    id: "aice-associate-090", certId: "aice-associate", day: 30, subject: "파이썬", status: "확인 완료",
    question: "이탈(1)을 예측하려고 아래 순서로 작업했다. 평가 점수를 믿을 수 있으려면 고쳐야 하는 단계를 모두 고른 것은?",
    code: "단계 A: 전체 df의 빈 나이를 전체 나이의 평균으로 채운다\n단계 B: X = df.drop(columns=[\"고객번호\"]), y = df[\"이탈\"]\n단계 C: train_test_split(X, y, stratify=y)로 나눈다\n단계 D: X_train과 X_test에 각각 StandardScaler의 fit_transform을 쓴다\n단계 E: X_train으로 학습하고 X_test로 재현율을 구한다",
    choices: [
      "A, D",
      "B, D",
      "A, B, C",
      "A, B, D"
    ],
    answer: 4,
    explain: "A는 나누기 전에 평가 자료까지 넣어 평균을 구했고, B는 고객번호만 빼서 X에 정답인 이탈 열이 남아 있어요. D는 평가 자료로 기준을 새로 구해, 같은 값이 두 자료에서 다른 숫자가 돼요. 평가 자료에는 학습 자료로 구한 기준을 transform만 해야 해요. stratify는 이탈 비율을 맞추어 나누는 것이라 고칠 필요가 없어요."
  }
];
