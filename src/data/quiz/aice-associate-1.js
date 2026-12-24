// 1~10일 차 (난이도 하). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "aice-associate-001", certId: "aice-associate", day: 1, subject: "파이썬", status: "확인 완료",
    question: "고객 자료를 불러와 빈 값을 세는 코드이다. 출력 결과는?",
    code: "import pandas as pd\nimport numpy as np\ndf = pd.DataFrame({\"나이\": [25, np.nan, 41, np.nan],\n                   \"지역\": [\"서울\", \"부산\", None, \"서울\"],\n                   \"요금\": [100, 200, 150, 120]})\nprint(df.isnull().sum().sum())",
    choices: [
      "2",
      "3",
      "4",
      "12"
    ],
    answer: 2,
    explain: "isnull()은 빈 값이면 True를 주고, 첫 sum()은 열마다(나이 2, 지역 1, 요금 0), 두 번째 sum()은 그 값을 모두 더해 3이에요. sum()을 한 번만 쓰면 어느 열을 채워야 하는지 볼 수 있어요."
  },
  {
    id: "aice-associate-002", certId: "aice-associate", day: 1, subject: "파이썬", status: "확인 완료",
    question: "다음 코드의 출력 결과는?",
    code: "import pandas as pd\ndf = pd.DataFrame({\"지역\": [\"서울\", \"부산\", \"서울\", \"부산\"],\n                   \"가입\": [1, 1, 0, 1],\n                   \"요금\": [100, 50, 300, 70]})\nr = df[df[\"가입\"] == 1].groupby(\"지역\")[\"요금\"].mean()\nprint(r[\"서울\"], r[\"부산\"])",
    choices: [
      "100.0 60.0",
      "60.0 100.0",
      "200.0 60.0",
      "200.0 120.0"
    ],
    answer: 1,
    explain: "먼저 가입이 1인 줄만 남겨서 서울은 100 하나, 부산은 50과 70이에요. 조건으로 거르지 않으면 서울 평균에 300이 들어가 200이 돼요."
  },
  {
    id: "aice-associate-003", certId: "aice-associate", day: 1, subject: "파이썬", status: "확인 완료",
    question: "연식, 주행 거리, 차종으로 중고차 가격(만 원)을 예측하려고 한다. 가장 알맞은 모델과 평가 지표의 짝은?",
    code: null,
    choices: [
      "KMeans, 정밀도",
      "RandomForestClassifier, 정확도",
      "LogisticRegression, F1 점수",
      "RandomForestRegressor, MAE"
    ],
    answer: 4,
    explain: "가격처럼 이어지는 숫자를 맞히는 것은 회귀이고, MAE(평균 절대 오차)로 평균 몇 만 원 틀렸는지 봐요. LogisticRegression은 이름에 회귀가 있지만 어느 종류인지 나누는 분류 모델이에요."
  },
  {
    id: "aice-associate-004", certId: "aice-associate", day: 2, subject: "파이썬", status: "확인 완료",
    question: "요금의 평균을 구하려고 하니 오류가 났고 df[\"요금\"]에는 \"1,200\" 같은 글자가 들어 있다. 숫자로 바꾸는 올바른 코드는?",
    code: null,
    choices: [
      "pd.to_numeric(df[\"요금\"].str.replace(\",\", \"\"))",
      "pd.to_numeric(df[\"요금\"], errors=\"coerce\")",
      "df[\"요금\"].astype(int)",
      "df[\"요금\"].fillna(0).astype(float)"
    ],
    answer: 1,
    explain: "쉼표를 없앤 뒤 숫자로 바꿔야 해요. errors=\"coerce\"만 쓰면 오류는 나지 않지만 \"1,200\"이 빈 값(NaN)으로 바뀌어 자료를 잃게 돼요."
  },
  {
    id: "aice-associate-005", certId: "aice-associate", day: 2, subject: "파이썬", status: "확인 완료",
    question: "아래 소득의 빈 값을 채우려고 한다. 아주 큰 값의 영향을 덜 받는 방법과 채워지는 값은?",
    code: "소득 = [200, 220, 240, 260, 5000, NaN]",
    choices: [
      "평균값, 1184",
      "중앙값, 260",
      "평균값, 240",
      "중앙값, 240"
    ],
    answer: 4,
    explain: "중앙값은 순서대로 세웠을 때 가운데 값이라 5000이 있어도 240이에요. 평균은 5000에 끌려 1184가 되어 대부분의 사람과 동떨어진 값으로 채워요."
  },
  {
    id: "aice-associate-006", certId: "aice-associate", day: 2, subject: "파이썬", status: "확인 완료",
    question: "다음 코드의 출력 결과는?",
    code: "import pandas as pd\ndf = pd.DataFrame({\"x\": [10, 20, 30, 40, 50]})\nprint(len(df.iloc[1:3]), len(df.loc[1:3]))",
    choices: [
      "2 3",
      "3 3",
      "2 2",
      "3 2"
    ],
    answer: 1,
    explain: "iloc은 위치로 자르며 끝(3)을 빼서 1, 2번 두 줄이에요. loc은 이름표로 자르며 끝을 포함해서 1, 2, 3번 세 줄이에요."
  },
  {
    id: "aice-associate-007", certId: "aice-associate", day: 3, subject: "파이썬", status: "확인 완료",
    question: "해지 여부를 예측할 자료의 정답 분포이다. 모델을 만들기 전에 알 수 있는 것은?",
    code: "df[\"해지\"].value_counts(normalize=True)\n\n0    0.93\n1    0.07",
    choices: [
      "해지 고객이 93%이므로 빈 값이 많은 자료이다",
      "두 값을 더하면 1이므로 자료가 고르게 나뉘어 있다",
      "모두 0으로 예측해도 정확도가 93%이므로 다른 지표도 봐야 한다",
      "정답이 두 종류이므로 회귀 모델을 써야 한다"
    ],
    answer: 3,
    explain: "normalize=True는 개수가 아니라 비율을 보여 줘요. 한쪽이 훨씬 많은 불균형 자료라서 정확도만 보면 해지 고객을 하나도 못 찾는 모델도 좋아 보일 수 있어요."
  },
  {
    id: "aice-associate-008", certId: "aice-associate", day: 3, subject: "파이썬", status: "확인 완료",
    question: "다음 코드의 출력 결과는?",
    code: "import pandas as pd\ndf = pd.DataFrame({\"고객번호\": [1, 2], \"나이\": [30, 40], \"요금\": [10, 20]})\ndf.drop(columns=[\"고객번호\"])\nprint(df.shape)",
    choices: [
      "(2, 2)",
      "(2, 3)",
      "(1, 3)",
      "(3, 2)"
    ],
    answer: 2,
    explain: "drop은 지운 결과를 새로 돌려줄 뿐 원래 df는 그대로라서 열이 3개예요. df = df.drop(...)처럼 다시 저장해야 하며, 시험에서 자주 하는 실수예요."
  },
  {
    id: "aice-associate-009", certId: "aice-associate", day: 3, subject: "파이썬", status: "확인 완료",
    question: "숫자 열 12개에서 어느 두 열이 서로 관계가 큰지 한눈에 비교하려고 한다. 가장 알맞은 것은? (seaborn 기준)",
    code: null,
    choices: [
      "boxplot에 열 12개를 모두 넣는다",
      "heatmap에 df.isnull()을 넣는다",
      "histplot을 열마다 하나씩 그린다",
      "heatmap에 df.corr()를 넣는다"
    ],
    answer: 4,
    explain: "상관계수 표를 색으로 보여 주는 히트맵은 여러 쌍을 한 번에 비교하기 좋아요. df.isnull()을 넣은 히트맵은 빈 값의 위치를, boxplot과 histplot은 열마다 값이 퍼진 모양을 보여 줘요."
  },
  {
    id: "aice-associate-010", certId: "aice-associate", day: 4, subject: "파이썬", status: "확인 완료",
    question: "다음 코드의 출력 결과는?",
    code: "import pandas as pd\ndf = pd.DataFrame({\"요금\": [10, 20, 30, 40],\n                   \"지역\": [\"서울\", \"부산\", \"대구\", \"서울\"]})\nd = pd.get_dummies(df, columns=[\"지역\"], drop_first=True)\nprint(d.shape)",
    choices: [
      "(4, 4)",
      "(4, 5)",
      "(4, 3)",
      "(4, 2)"
    ],
    answer: 3,
    explain: "지역은 3종류라 원-핫 열이 3개 생기지만 drop_first=True로 하나를 빼 2개, 여기에 요금을 더해 3개예요. 나머지가 모두 0이면 빠진 지역이라는 것을 알 수 있어 정보는 잃지 않아요."
  },
  {
    id: "aice-associate-011", certId: "aice-associate", day: 4, subject: "파이썬", status: "확인 완료",
    question: "IQR 방식으로 이상치를 찾는 코드이다. 출력 결과는?",
    code: "import pandas as pd\ns = pd.Series([10, 12, 13, 14, 15, 16, 40])\nq1, q3 = s.quantile(0.25), s.quantile(0.75)\niqr = q3 - q1\nout = s[(s < q1 - 1.5 * iqr) | (s > q3 + 1.5 * iqr)]\nprint(out.tolist())",
    choices: [
      "[]",
      "[40]",
      "[16, 40]",
      "[10, 40]"
    ],
    answer: 2,
    explain: "q1은 12.5, q3은 15.5라서 IQR은 3이고 정상 범위는 8~20이에요. 40만 벗어나고, 가장 작은 10은 범위 안에 있어서 이상치가 아니에요."
  },
  {
    id: "aice-associate-012", certId: "aice-associate", day: 4, subject: "파이썬", status: "확인 완료",
    question: "다음 코드의 출력 결과는?",
    code: "from sklearn.preprocessing import LabelEncoder\nle = LabelEncoder()\nprint(le.fit_transform([\"저\", \"중\", \"고\", \"중\"]).tolist())",
    choices: [
      "[1, 2, 0, 2]",
      "[2, 1, 0, 1]",
      "[0, 1, 2, 1]",
      "[1, 2, 3, 2]"
    ],
    answer: 1,
    explain: "LabelEncoder는 나온 순서나 뜻이 아니라 글자를 정렬한 순서(고, 저, 중)로 0부터 번호를 붙여요. '저 < 중 < 고'처럼 뜻이 있는 순서를 살리려면 map으로 직접 번호를 정해야 해요."
  },
  {
    id: "aice-associate-013", certId: "aice-associate", day: 5, subject: "파이썬", status: "확인 완료",
    question: "학습 자료와 평가 자료의 크기를 맞추는(스케일링) 올바른 코드는?",
    code: null,
    choices: [
      "두 자료를 합쳐 fit한 뒤 각각 transform",
      "X_train과 X_test에 각각 fit_transform",
      "scaler.fit(X_test) 후 두 자료를 모두 transform",
      "scaler.fit(X_train) 후 두 자료를 모두 transform"
    ],
    answer: 4,
    explain: "평가 자료는 아직 모르는 미래 자료로 다뤄야 하므로 기준(평균, 최댓값 등)은 학습 자료에서만 구해요. 각각 fit하면 같은 값이 두 자료에서 다른 숫자로 바뀌어 비교가 어긋나요."
  },
  {
    id: "aice-associate-014", certId: "aice-associate", day: 5, subject: "파이썬", status: "확인 완료",
    question: "다음 코드의 출력 결과는?",
    code: "from sklearn.preprocessing import MinMaxScaler\nsc = MinMaxScaler()\nsc.fit([[0], [50], [100]])\nprint(float(sc.transform([[150]])[0][0]))",
    choices: [
      "0.0",
      "1.0",
      "1.5",
      "150.0"
    ],
    answer: 3,
    explain: "학습 자료의 최소 0, 최대 100을 기준으로 (150 - 0) ÷ 100 = 1.5가 돼요. MinMaxScaler가 0~1로 맞추는 것은 학습 자료이고, 새 자료가 범위를 벗어나면 1을 넘을 수 있어요."
  },
  {
    id: "aice-associate-015", certId: "aice-associate", day: 5, subject: "파이썬", status: "확인 완료",
    question: "다음 코드의 출력 결과는?",
    code: "from sklearn.model_selection import train_test_split\nX = [[i] for i in range(100)]\ny = [1] * 20 + [0] * 80\nX_tr, X_te, y_tr, y_te = train_test_split(\n    X, y, test_size=0.3, stratify=y, random_state=0)\nprint(len(X_tr), sum(y_te))",
    choices: [
      "70 6",
      "70 14",
      "70 20",
      "30 6"
    ],
    answer: 1,
    explain: "test_size=0.3이라 학습 70개, 평가 30개예요. stratify=y는 1의 비율 20%를 두 자료에 똑같이 지켜서 평가 자료의 1은 30 × 0.2 = 6개예요."
  },
  {
    id: "aice-associate-016", certId: "aice-associate", day: 6, subject: "파이썬", status: "확인 완료",
    question: "나이(20~70)와 연소득(2,000만~2억 원)을 크기 조정 없이 그대로 넣었을 때, 단위 차이 때문에 결과가 가장 크게 왜곡되는 모델은?",
    code: null,
    choices: [
      "그래디언트 부스팅 트리",
      "랜덤 포레스트",
      "K-최근접 이웃(KNN)",
      "결정 트리"
    ],
    answer: 3,
    explain: "KNN은 자료 사이의 거리를 재기 때문에 숫자가 큰 소득이 거리를 거의 다 정해 버려요. 트리 계열은 한 번에 한 열을 기준값으로 나누므로 단위의 영향을 거의 받지 않아요."
  },
  {
    id: "aice-associate-017", certId: "aice-associate", day: 6, subject: "파이썬", status: "확인 완료",
    question: "다음 코드의 출력 결과는?",
    code: "import pandas as pd\na = pd.DataFrame({\"id\": [1, 2, 3], \"이름\": [\"민수\", \"지영\", \"현우\"]})\nb = pd.DataFrame({\"id\": [1, 1, 3], \"구매\": [100, 200, 300]})\nm = pd.merge(a, b, on=\"id\", how=\"left\")\nprint(len(m), m[\"구매\"].isnull().sum())",
    choices: [
      "3 0",
      "4 1",
      "4 0",
      "3 1"
    ],
    answer: 2,
    explain: "how=\"left\"는 왼쪽 고객을 모두 남겨요. 구매가 두 번인 id 1은 두 줄이 되고, 구매가 없는 id 2는 빈 값으로 한 줄 남아 모두 4줄이에요. 합친 뒤 줄 수가 늘었는지 꼭 확인해야 해요."
  },
  {
    id: "aice-associate-018", certId: "aice-associate", day: 6, subject: "파이썬", status: "확인 완료",
    question: "다음 코드의 출력 결과는?",
    code: "import pandas as pd\ndf = pd.DataFrame({\"날짜\": [\"2026-01-31\", \"2026-02-01\", \"2026-02-15\"],\n                   \"매출\": [10, 20, 30]})\ndf[\"날짜\"] = pd.to_datetime(df[\"날짜\"])\nprint(df.groupby(df[\"날짜\"].dt.month)[\"매출\"].sum().tolist())",
    choices: [
      "[10, 20, 30]",
      "[30, 30]",
      "[60]",
      "[10, 50]"
    ],
    answer: 4,
    explain: "글자를 날짜로 바꾸면 dt.month로 월만 꺼낼 수 있어요. 1월은 10, 2월은 20 + 30 = 50이에요. 이렇게 날짜에서 월, 요일을 뽑으면 모델에 넣을 새 열로도 쓸 수 있어요."
  },
  {
    id: "aice-associate-019", certId: "aice-associate", day: 7, subject: "파이썬", status: "확인 완료",
    question: "다음 코드의 출력 결과가 뜻하는 것은?",
    code: "from sklearn.metrics import accuracy_score, recall_score\ny_true = [0] * 95 + [1] * 5\ny_pred = [0] * 93 + [1] * 2 + [1] + [0] * 4\nprint(accuracy_score(y_true, y_pred), recall_score(y_true, y_pred))\n\n# 출력: 0.94 0.2",
    choices: [
      "실제 0의 94%를 맞혔고, 실제 1은 20%를 찾았다",
      "전체의 94%를 맞혔고, 실제 1은 20%를 찾았다",
      "전체의 94%를 맞혔고, 1이라고 예측한 것은 20%가 맞았다",
      "실제 1의 94%를 찾았고, 전체는 20%를 맞혔다"
    ],
    answer: 2,
    explain: "정확도(accuracy)는 전체 100개 중 맞힌 비율이라 (93 + 1) ÷ 100 = 0.94이고, 재현율(recall)은 실제 1인 5개 중 찾아낸 1개의 비율이라 0.2예요. 1이라고 예측한 것은 3개이고 그중 1개만 맞아서 정밀도는 약 0.33이에요."
  },
  {
    id: "aice-associate-020", certId: "aice-associate", day: 7, subject: "파이썬", status: "확인 완료",
    question: "sklearn의 confusion_matrix 결과이다. 1(해지)에 대한 정밀도는 약 얼마인가? (행은 실제 0, 1이고 열은 예측 0, 1)",
    code: "[[50 10]\n [ 5 35]]",
    choices: [
      "0.70",
      "0.78",
      "0.85",
      "0.88"
    ],
    answer: 2,
    explain: "정밀도는 1이라고 예측한 45명(10 + 35) 중 진짜 1인 35명의 비율이라 0.78이에요. 0.88은 실제 1인 40명 중 찾아낸 비율인 재현율이에요."
  },
  {
    id: "aice-associate-021", certId: "aice-associate", day: 7, subject: "파이썬", status: "확인 완료",
    question: "결정 트리의 점수가 학습 자료에서 0.99, 평가 자료에서 0.71이다. 가장 먼저 해 볼 조정은?",
    code: null,
    choices: [
      "max_depth를 줄여 트리를 단순하게 만든다",
      "min_samples_leaf를 1로 줄인다",
      "평가 자료를 학습에 함께 넣는다",
      "max_depth를 늘려 더 잘게 나누게 한다"
    ],
    answer: 1,
    explain: "학습 자료만 외우고 새 자료에는 약한 과적합이라 모델을 단순하게 해야 해요. 깊이를 늘리거나 잎에 남길 최소 개수를 줄이면 더 자세히 외우게 되고, 평가 자료를 넣으면 실제 실력을 알 수 없어요."
  },
  {
    id: "aice-associate-022", certId: "aice-associate", day: 8, subject: "파이썬", status: "확인 완료",
    question: "'해지'가 정답(타깃) 열이다. 다음 전처리 뒤에 남는 줄 수와 빈 값의 수는?",
    code: "import pandas as pd\nimport numpy as np\ndf = pd.DataFrame({\"나이\": [20, np.nan, 40, np.nan, 60],\n                   \"해지\": [0, 1, np.nan, 0, 1]})\ndf = df.dropna(subset=[\"해지\"])\ndf[\"나이\"] = df[\"나이\"].fillna(df[\"나이\"].median())\nprint(len(df), df.isnull().sum().sum())",
    choices: [
      "2 0",
      "4 2",
      "4 0",
      "5 0"
    ],
    answer: 3,
    explain: "정답이 빈 줄은 학습에 쓸 수 없어 지우고, 나이는 남은 20과 60의 중앙값 40으로 채워요. subset 없이 dropna()를 쓰면 나이가 빈 줄까지 사라져 2줄만 남아요."
  },
  {
    id: "aice-associate-023", certId: "aice-associate", day: 8, subject: "파이썬", status: "확인 완료",
    question: "해지 확률이 0.5 이상이면 해지로 보던 기준을 0.3으로 낮췄다. 아래 자료에서 정밀도와 재현율은 어떻게 바뀌는가?",
    code: "실제:  1    1    1    0    0    0\n확률: 0.9  0.6  0.4  0.35 0.2  0.1",
    choices: [
      "정밀도는 올라가고 재현율은 내려간다",
      "정밀도는 내려가고 재현율은 올라간다",
      "정밀도와 재현율이 모두 올라간다",
      "정밀도와 재현율이 모두 내려간다"
    ],
    answer: 2,
    explain: "0.5일 때는 2명을 골라 모두 맞아 정밀도 1.0, 재현율 0.67이에요. 0.3으로 낮추면 4명 중 3명이 맞아 정밀도 0.75, 재현율 1.0이 돼요. 놓치면 안 되는 일이면 기준을 낮추는 것을 생각해 볼 수 있어요."
  },
  {
    id: "aice-associate-024", certId: "aice-associate", day: 8, subject: "파이썬", status: "확인 완료",
    question: "두 모델의 예측 오차(실제 - 예측)이다. 판단으로 옳은 것은?",
    code: "A 모델: 4, -4, 4, -4\nB 모델: 0,  0, 0, 12",
    choices: [
      "MAE와 RMSE 모두 B가 더 좋다",
      "MAE는 A가, RMSE는 B가 더 좋다",
      "MAE와 RMSE 모두 A가 더 좋다",
      "MAE는 B가, RMSE는 A가 더 좋다"
    ],
    answer: 4,
    explain: "MAE는 A가 4, B가 3이고 RMSE는 A가 4, B가 6이며 둘 다 작을수록 좋아요. RMSE는 오차를 제곱해서 크게 한 번 틀린 것을 더 무겁게 보므로, 큰 실수가 위험한 일이면 A가 나아요."
  },
  {
    id: "aice-associate-025", certId: "aice-associate", day: 9, subject: "파이썬", status: "확인 완료",
    question: "Keras로 '해지(1) / 유지(0)'를 예측하는 신경망을 만든다. 정답은 0과 1이 든 열 하나이다. 마지막 층과 손실 함수의 짝으로 옳은 것은?",
    code: null,
    choices: [
      "Dense(1, activation='softmax'), binary_crossentropy",
      "Dense(1, activation='relu'), categorical_crossentropy",
      "Dense(1, activation='sigmoid'), binary_crossentropy",
      "Dense(2, activation='relu'), mse"
    ],
    answer: 3,
    explain: "sigmoid는 값 하나를 0~1의 확률로 바꿔 이진 분류에 맞아요. softmax는 여러 값의 합을 1로 만들기 때문에 노드가 하나뿐이면 항상 1이 나와 구별하지 못해요."
  },
  {
    id: "aice-associate-026", certId: "aice-associate", day: 9, subject: "파이썬", status: "확인 완료",
    question: "Keras에서 EarlyStopping(monitor='val_loss', patience=2)를 썼다. 에폭마다 val_loss가 아래와 같을 때 학습은 몇 번째 에폭 뒤에 멈추는가?",
    code: "에폭:     1     2     3     4     5     6\nval_loss: 0.60  0.48  0.45  0.47  0.50  0.44",
    choices: [
      "3번째",
      "4번째",
      "5번째",
      "6번째"
    ],
    answer: 3,
    explain: "3번째가 가장 좋고 4, 5번째에 연속 두 번 나아지지 않아 5번째 뒤에 멈춰요. 가장 좋았던 3번째의 가중치를 쓰려면 restore_best_weights=True를 함께 써야 해요."
  },
  {
    id: "aice-associate-027", certId: "aice-associate", day: 9, subject: "파이썬", status: "확인 완료",
    question: "다음 설정으로 가장 좋은 값을 찾을 때, 교차 검증 과정에서 모델을 몇 번 학습하는가? (찾은 뒤 전체 자료로 다시 하는 한 번은 빼고)",
    code: "params = {\"max_depth\": [3, 5, 7], \"n_estimators\": [100, 200]}\ngs = GridSearchCV(RandomForestClassifier(), params, cv=5)",
    choices: [
      "6번",
      "10번",
      "25번",
      "30번"
    ],
    answer: 4,
    explain: "조합이 3 × 2 = 6가지이고 조합마다 자료를 5조각으로 나눠 5번 학습하므로 30번이에요. 값을 하나씩 늘릴 때마다 시간이 곱으로 늘어나므로 시험에서는 후보를 적게 잡는 것이 좋아요."
  },
  {
    id: "aice-associate-028", certId: "aice-associate", day: 10, subject: "파이썬", status: "확인 완료",
    question: "해지를 예측하는 모델의 평가 점수가 1.0으로 지나치게 좋게 나왔다. 원인은?",
    code: "X = df.drop(columns=[\"고객번호\"])\ny = df[\"해지\"]\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, random_state=0)\nmodel = DecisionTreeClassifier().fit(X_tr, y_tr)\nprint(model.score(X_te, y_te))",
    choices: [
      "입력 X에 정답인 해지 열이 그대로 들어 있다",
      "random_state를 0으로 해서 자료가 섞이지 않았다",
      "학습 자료가 아닌 평가 자료로 점수를 구했다",
      "고객번호 열을 지워서 고객을 구별하지 못한다"
    ],
    answer: 1,
    explain: "모델이 정답을 보고 맞힌 것이라 새 자료에서는 쓸 수 없어요. df.drop(columns=[\"고객번호\", \"해지\"])로 정답도 빼야 해요. random_state는 섞는 방법을 고정하는 값이라 0이어도 자료는 섞여요."
  },
  {
    id: "aice-associate-029", certId: "aice-associate", day: 10, subject: "파이썬", status: "확인 완료",
    question: "학습 자료와 새 자료를 따로 원-핫 인코딩했더니 열이 달라 예측할 수 없다. 새 자료의 열을 학습 때와 똑같이 맞추는 코드는?",
    code: "import pandas as pd\ntrain = pd.get_dummies(pd.DataFrame({\"지역\": [\"서울\", \"부산\", \"대구\"]}), dtype=int)\nnew = pd.get_dummies(pd.DataFrame({\"지역\": [\"부산\", \"서울\"]}), dtype=int)",
    choices: [
      "new.rename(columns=train.columns)",
      "new.fillna(0)",
      "pd.concat([train, new]).fillna(0)",
      "new.reindex(columns=train.columns, fill_value=0)"
    ],
    answer: 4,
    explain: "reindex는 학습 때의 열 이름과 순서에 맞추고 없던 '대구' 열은 0으로 채워요. fillna는 이미 있는 칸의 빈 값만 채우므로 없는 열은 만들지 못하고, concat은 학습 자료의 줄까지 섞여요."
  },
  {
    id: "aice-associate-030", certId: "aice-associate", day: 10, subject: "파이썬", status: "확인 완료",
    question: "해지할 고객의 80% 이상을 찾아내야 하고, 그 조건을 지키면서 헛된 상담 전화를 가장 줄이고 싶다. 고를 모델은?",
    code: "모델 | 정확도 | 정밀도 | 재현율\nA | 0.94 | 0.90 | 0.55\nB | 0.90 | 0.62 | 0.82\nC | 0.85 | 0.45 | 0.93\nD | 0.92 | 0.71 | 0.78",
    choices: [
      "C",
      "B",
      "A",
      "D"
    ],
    answer: 2,
    explain: "찾아내는 비율인 재현율이 0.8 이상인 것은 B와 C이고, 전화한 사람 중 실제 해지할 사람의 비율인 정밀도는 B가 더 높아요. 정확도가 가장 높은 A는 해지 고객의 절반 가까이를 놓쳐요."
  }
];
