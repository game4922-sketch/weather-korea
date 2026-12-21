# 기상마루 · GDPS 한반도

ECCC GDPS 공개 0.15° GRIB2로 동작하는 정적 웹사이트입니다. 관측값이나 공식 특보를 제공하지 않습니다.

## 수집과 배포

- GitHub Pages의 Build and deployment에서 GitHub Actions를 선택합니다. main 푸시, Actions 수동 실행 또는 예약 실행 시 자동 배포됩니다.
- UTC 05:30, 17:30은 각각 한국시간 14:30, 다음 날 02:30입니다. 40분 뒤 보완 실행합니다. 수집은 5시간 30분 이상 지난 최신 00Z·12Z를 대상으로 합니다. 지연 시 파일별 재시도와 전체 재시도를 거치며 실패 시 기존 배포를 유지합니다.
- update.py가 최초 두 회차를 준비하고 이후 최대 네 회차를 보관합니다. 캐시가 사라지면 최근 두 회차부터 복구합니다. 사이트에는 완성된 한반도 자료만 올라갑니다. verify_live.py가 배포 후 목록과 최신 +84h의 바이트를 검사합니다.
- 로컬 실행은 Python 3.12, curl 및 pip install -r requirements.txt 설치 후 python update.py, python -m http.server 8765 --bind 127.0.0.1 --directory site 순서입니다. 특정 회차는 python collect.py YYYYMMDDHH 형식으로 지정합니다.
- HTTPS에서 홈 화면 추가를 지원합니다. 서비스 워커는 이미 열어본 회차를 저장합니다. 오프라인에서는 갱신 시각을 확인하세요. 다시 열거나 새로고침하면 서버 목록을 확인합니다.
- 공개 표준 러너는 무료입니다. Pages 게시 한도 1GB, 월 트래픽 권고 한도 100GB, 호스팅 러너 작업당 6시간입니다. 2026년 12월 20일 12Z와 21일 00Z의 압축 예보 파일 합계는 8.79MB였습니다. 저장소 활동이 60일간 없으면 GitHub가 예약 실행을 중지할 수 있습니다. 예약 시각은 실제 게시 시각과 다를 수 있습니다. 실패와 중지 여부는 Actions에서 확인합니다.
- https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule
- https://docs.github.com/en/actions/concepts/billing-and-usage
- https://docs.github.com/en/actions/reference/limits

## 자료 정의

원본은 https://dd.weather.gc.ca/today/model_gdps/15km/ 과 https://hpfx.collab.science.gc.ca/ 의 날짜별 WXO-DD/model_gdps/15km/ 경로를 순서에 맞게 조회합니다. 2026-12-21 00Z의 +003, +084 디렉터리에서 확인한 파일 게시 표시는 각각 03:52와 04:32 UTC입니다. 모든 날짜에 적용되는 보장 시각은 아닙니다.

- 모델 초기시각부터 +3~84h까지 3시간 간격입니다. 타임라인은 한국시각으로 직전 3시간 구간을 표시합니다. 나머지 변수는 해당 구간 종료 시점의 순간값입니다.
- 30~48°N, 114~138°E를 추출합니다. 파일은 gzip으로 압축한 little-endian int32 [11,121,161]입니다. 남에서 북으로, 서에서 동으로 0.15° 간격이며 필드 순서는 collect.py의 spec을 따릅니다.
- 3시간 총강수, 비, 눈은 kg/m² 수분량을 mm와 동일하게 읽어 100배 저장합니다. 총강수에서 이전 3시간 값을 빼지 않습니다. 강수 0.25 mm 이상에서 눈 90% 이상은 가로줄, 비 90% 이상은 단색, 나머지는 혼합 또는 기타로 분류합니다. 어는 비와 얼음싸라기를 별도 식별하지 않습니다. 강수형태 기준은 이 사이트의 표시 규칙입니다.
- 해면기압 Pa에서 hPa로, 기온·이슬점은 K에서 °C로 변환합니다. 풍속은 10m U·V의 벡터 크기입니다. 돌풍은 WindGust_AGL-10m 순간값입니다. 지상 변수는 각각 hPa, °C, m/s, % 단위의 10배로 저장합니다.
- 이전 회차 비교는 유효시각이 겹치는 지점 그래프의 첫 번째 변수들에만 적용합니다. GDPS 단일 모델 버전입니다. 기존 상층 단면, 1시간 및 240시간 제품은 이 버전에 포함하지 않습니다.

자료 Environment and Climate Change Canada, Open Government Licence – Canada https://open.canada.ca/en/open-government-licence-canada
지도 Natural Earth public domain. 개인적으로 가공한 자료로 ECCC 또는 기상청의 공식 서비스가 아닙니다.

