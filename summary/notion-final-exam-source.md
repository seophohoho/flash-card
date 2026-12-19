# 1. Airflow에 대해서

---

## 1.1 Airflow란?

- <code>Python</code> 기반 데이터 파이프라인 자동화 및 스케줄링 도구
- 배치 프로세스를 관리하는 워크플로우 오케스트레이션 도구

<callout color="gray_bg">
### 워크플로우 오케스트레이션

작업을 정해진 순서에 따라 실행하고 자동화하는 기능
</callout>

## 1.2 Airflow 쓰기 전/후

### 기존 방식(Cron Job, Bash Script)

- 작업간 의존성 관리 어려움
- 장애 발생 시 원인 추적 및 복구 어려움
- 로그 관리 및 모니터링 부족

### Airflow를 도입하니….

- DAG 기반 의존성 관리 → Task 실행 순서 설정 가능
- Web UI 제공 → 직관적인 모니터링 가능
- 재시도 및 알림 기능 → 장애 발생 시 자동 대응
- 확장성 및 유연성 → 다양한 실행 환경 지원

## 1.3 Airflow 장/단점

### 장점

- <code>Python</code> 기반 → 개발자가 쉽게 접근 가능
- 강력한 UI 제공 → 직관적인 모니터링 가능
- Task간 의존성 관리 용이 → DAG 구조 활용
- 확장성 높음 → 다양한 <code>Executor</code> 지원
- 장애 복구 기능 제공 → 재시도 및 알림 설정 가능

### 단점

- 초기 설정 및 러닝 커브 빡셈
- 실시간 데이터 처리에는 적합하지 않음
- 복잡한 DAG는 성능 튜닝 필요

## 1.4 Airflow 활용 사례

### Business Operations

- 기업 비즈니스 운영 자동화
- 데이터 중심 애플리케이션 및 업무 자동화
- 정기적인 리포트 생성 및 배포
- 고객 데이터 파이프라인 및 CRM 연동

### ELT/ETL

- 데이터 파이프라인 구축 및 관리
- 수집(<code>Extract</code>) → 변환(<code>Transform</code>) → 적재(<code>Load</code>) 자동화
- Data Warehouse(<code>BigQuery</code> ,<code>Snowflake</code>)와 연계하여 최적화

### Infrastructure Management

- Airflow를 활용한 인프라 배포 및 운영 자동화
  - 클라우드 리소스 자동 프로비저닝 Airflow를 활용한 인프라 배포 및 운영 자동화
  - AWS, GCP, Azure 등
  - CI/CD 파이프라인 자동 실행
  - <code>Kubernetes</code> 및 서버 및 배포 자동화

### MLOps

- Airflow를 활용한 머신러닝 파이프라인 자동화
  - 데이터 수집 → 모델 학습 → 평가 → 배포 과정 자동화
  - 머신러닝 워크플로우 오케스트레이션
  - 모델 재학습 및 모니터링 자동화

## 1.5 Airflow 주요 컴포넌트

<callout color="gray_bg">
### DAG란?

- Airflow에서 Task들의 실행 순서를 정의하는 그래프(핵심 구조)
- 방향성(Directed) → 작업이 정해진 순서로 실행됨
- 비순환(Acyclic) → 순환(loop) 구조가 없어 무한 실행 방지
</callout>

<callout color="gray_bg">
### Task란?

- Task는 DAG 내에서 실행되는 개별 작업 단위
- 특정 연산을 수행하는 Operator를 사용하여 정의
- DAG 내에서 하나의 노드(Node)로 존재하고, 특정한 작업(데이터 처리, API 호출, SQL 실행 등)을 수행
- Task는 서로 의존성을 설정하여, 순차적 실행(Sequentail) 또는 병렬 실행(Parellel)이 가능함
- 재시도(Retry) 및 실행 시간 제한 설정 가능
</callout>

<image source="notion-file-block://43a4e9fb-8d57-804d-8198-fb14c08a0c3c/8ebfb09e-7e39-4584-a1ac-17eb4a9ed395?space_id=17c4e9fb-8d57-815d-9084-0003dcd634ba&name=image.png" />

### Dag Directory

- <code>Python</code> 으로 작성된 <code>DAG</code> 파일을 저장하는 공간
- <code>dag_folder</code> ,<code>dags_folde</code> 라고 불림
- 기본적으로 <code>$AIRFLOW/dags/</code>로 설정되어 있음
- <code>DAG</code>를 작성한 후 <code>DAG Directory</code>에 저장하면, <code>Airflow Schedule</code>r가 주기적으로 <code>DAG Directory</code>를 스캔한 후 <code>DAG</code>를 파싱함

### Scheduler

- DAG 파일을 파싱하고, Task 및 DAG를 모니터링하며 실행을 스케줄링하는 핵심 컴포넌트
- DAG Run과 Task Instance 상태를 관리하고 Executor에게 실행을 요청하는 역할 수행
- DAG 파일 처리 과정
  1. DAG 파일 검색 및 로드
  2. DAG 파일 파싱 및 해석
  3. DAG 등록 및 실행 준비

### Executor

- Executor는 Scheduler에서 생성하는 서브 프로세스
- Queue에 들어온 Task Instance를 실제로 실행하는 역할
- 단일 프로세스형(Single-Process)
  - Sequential Executor : 한 번에 하나의 Task만 순차적으로 실행하며, 개발 및 테스트용으로 사용됨
- 로컬 병렬형(Local Multi-Process)
  - Local Executor : Scheduler 내부에서 여러 Task를 병렬로 실행할 수 있음 (멀티프로세싱 기반)
- 분산형(Distributed)
  - Celery Executor : 여러 워커 노드에 Task를 분산 실행하며, 대규모 분산 환경에 적합함
  - Kubernetes Executor : 각 Task를 독립적인 Pod로 실행하여 완전한 격리와 자동 확장을 지원

### Meta DB

- Airflow의 DAG, DAG Run, Task Instance, Variables, Connections 등 여러 컴포넌트에서 사용해야하는 데이터를 저장

### Webserver

- Meta DB와 통신하며 DAG, DAG Run, Task Instance, Variables, Connections 등의 데이터를 가져와 웹에서 보여주고 유저와 상호작용할 수 있게 함

## 1.6 오퍼레이터(Operator)란?

- Task를 실행하는 역할을 수행하는 객체
- DAG 내에서 개별 Taks로 사용되며, 다양한 실행 방식을 제공
- Python 기반으로 확장 가능하며, 기본 제공(내장) 오퍼레이터와 사용자 정의 오퍼레이터가 있음

### 오퍼레이터(Operator) 종류

<table header-row="true">
<colgroup>
<col width="526" />
<col width="526" />
</colgroup>
<tr>
<td>
종류
</td>
<td>
설명
</td>
</tr>
<tr>
<td>
Action Operators(기본 실행 오퍼레이터)
</td>
<td>
특정 동작을 수행하는 오퍼레이터
</td>
</tr>
<tr>
<td>
Sensor Operators(센서 오퍼레이터)
</td>
<td>
특정 이벤트를 감지할 때까지 대기
</td>
</tr>
<tr>
<td>
Transfer Operators(데이터 전송 오퍼레이터)
</td>
<td>
한 위치에서 다른 위치로 데이터를 이동
</td>
</tr>
<tr>
<td>
Database Operators(데이터베이스 관련 오퍼레이터)
</td>
<td>
DB에서 SQL을 실행하는 오퍼레이터
</td>
</tr>
<tr>
<td>
Big Data & ML Operators(빅 데이터 & 머신러닝 오퍼레이터)
</td>
<td>
Spark, Hive, Dataproc, ML 관련 오퍼레이터
</td>
</tr>
<tr>
<td>
Docker & Kubernetes Operator
</td>
<td>
컨테이너 환경에서 실행
</td>
</tr>
<tr>
<td>
Empty Operators
</td>
<td>
Task 흐름을 설정하는 데 사용
</td>
</tr>
</table>

### Action Operators

- Task는 특정 오퍼레이터를 기반으로 정의됨
  - BashOperator → Bash 명령어 수행
  - PythonOperator → Python 함수 실행
  - EmailOperator → 이메일 전송
- 각 오퍼레이터를 조합하여 다양한 워크플로우를 구성할 수 있음

### Empty Operator

- Task 실행 없이 DAG 구조를 설정하는데 사용됨
- DAG의 논리적 흐름을 구성하는 용도로 활용

## 1.7 Airflow Web UI에 대해서

- DAG 및 Taks 실행 상태를 시각적으로 모니터링하고, DAG 실행을 제어할 수 있는 웹 기반 인터페이스
  - DAG 및 Task의 실행 상태 확인
  - DAG 수동 실행 및 중지
  - Task의 재시도 및 강제 실행
  - 실행 로그 확인 및 실패 원인 분석
  - DAG 및 Task의 의존성 시각화

### DAGs View

- 등록된 모든 DAG을 조회할 수 있는 기본 화면
- DAG 실행 상태(활성, 비활성, 일시정지) 확인 가능
- 특정 DAG을 클릭해서 세부 정보 확인 가능

### Graph View

- DAG 내부의 Task 간 관계를 시각적 그래프로 표현
- Task들의 의존성(Upstream/Downstream) 구조 확인 가능
- 각 Task의 실행 상태를 색상으로 구분(성공, 실패, 진행 중)

### Tree View

- DAG의 실행 이력을 날짜별 트리 구조로 제공
- DAG 실행 시 Taks가 어떤 상태였는지 기록 확인 가능
- 특정 실행 날짜의 DAG 상태를 쉽게 추적 가능

### Tree Instance Details(태스크 실행 상세 정보)

- 특정 Task를 클릭하면 실행 정보와 로그를 확인 가능
  - DAG 실행 시 Task가 어떤 상태였는지 기록 확인 가능
- 실패한 Task를 다시 실행하거나, 강제로 종료할 수 있음

### Gantt Chart(간트 차트)

- DAG 실행 시 각 Task의 실행 시간을 시각화
- Task 실행 시간 비교 및 병렬 실행 분석 가능
- 실행 시간이 오래 걸리는 Task를 찾아 최적화할 수 있음

### Log View(로그 뷰)

- 실행된 Taks의 로그를 확인하여 오류 분석 및 디버깅 가능
- 실패한 Task의 원인을 파악하고, 재시도를 결정하는 데 활용

### DAG 실행

- DAG 실행 어떻게 함?
  - 자동 실행 : DAG에 설정된 스케줄(Interval, cron 등)에 따라 실행
  - 수동 실행 : Web UI 또는 CLI를 통해 즉시 실행
  - 이벤트 기반 실행 : 특정 트리거(ex. API 요청, 파일 업로드)로 실행

### Airflow 스케줄링

- Schedule : DAG를 실행하는 주기를 설정하는 방식
- Schedule Interval : DAG이 실행되는 시간 간격을 결정하는 속성

```py
dag = DAG(
		dag_id = "example_schedule",
		start_date = datetime(2025,3,1),
		schedule_interval = "0 6 * * *",
		catchup = False
)
```

<table>
<colgroup>
<col width="239.66666666666666" />
<col width="239.66666666666666" />
<col width="288.6528015136719" />
</colgroup>
<tr>
<td>
설정 방식
</td>
<td>
설명
</td>
<td>
예제
</td>
</tr>
<tr>
<td>
None
</td>
<td>
DAG이 자동 실행되지 않음(수동 실행만 가능)
</td>
<td>
<code>schedule_interval = None</code>
</td>
</tr>
<tr>
<td>
예약어 사용
</td>
<td>
실행 주기를 간단히 지정
</td>
<td>
<code>@daily</code>(매일), <code>@hourly</code>(매 시간)
</td>
</tr>
<tr>
<td>
Cron 표현식 사용
</td>
<td>
세부적인 실행 주기 설정 가능
</td>
<td>
“<code>0 9 * * *</code>”(매일 오전 9시 실행)
</td>
</tr>
<tr>
<td>
Timedelta 사용
</td>
<td>
특정 시간 간격마다 실행
</td>
<td>
<code>schedule_interval=timedelta(hours=6)</code>
</td>
</tr>
</table>

## 1.8 DAG 실행 흐름

### DAG 내 Task 간 의존성(Dependency)란?

- Airflow에서는 DAG 내에서 Task 간 실행 순서(의존성)을 정의해야 함.
- Task간 의존성을 설정하면 특정 Task가 완료된 후 다음 Task가 실행됨.
- 연산자(>> 또는 \<\<)를 활용해서 Task간 의존성을 설정

### Task 연결 원리

- Task 연결 방식은 순차 실행(Sequential Execution), 병렬 실행(Parallel Execution)으로 나뉨

<table header-row="true">
<colgroup>
<col width="239.66666666666666" />
<col width="389.6527862548828" />
</colgroup>
<tr>
<td>
종류
</td>
<td>
설명
</td>
</tr>
<tr>
<td>
Upstream Task
</td>
<td>
현재 Task 이전에 실행되는 Task
</td>
</tr>
<tr>
<td>
Downstream Task
</td>
<td>
현재 Task 이후에 실행되는 Task
</td>
</tr>
<tr>
<td>
Linear Dependency
</td>
<td>
순차적으로 Task를 실행(Task A → Task B → Task C)
</td>
</tr>
<tr>
<td>
Branching
</td>
<td>
특정 조건에 따라 Task 실행 흐름을 분기
</td>
</tr>
<tr>
<td>
Parallel Execution
</td>
<td>
여러 Task를 병렬로 실행
</td>
</tr>
</table>

### 순차 실행

- task\_1 >> task\_2
  - task\_1이 완료된 후 task\_2 실행한다는 뜻

<image source="notion-file-block://43b4e9fb-8d57-80c5-a4bf-c00a44e483f4/5914d25d-cb94-45ed-82eb-dee402a8481b?space_id=17c4e9fb-8d57-815d-9084-0003dcd634ba&name=image.png" />

<image source="notion-file-block://43b4e9fb-8d57-8085-876d-ea1d0e5640ea/3470a1b3-a5ae-4c63-a15e-f54e12fa0174?space_id=17c4e9fb-8d57-815d-9084-0003dcd634ba&name=image.png" />

### 병렬 실행(다중 Task 연결)

- task\_1 >> \[task\_2, task\_3\]
  - task\_1 실행 후, task\_2와 task\_3 병렬 실행한다는 의미

<image source="notion-file-block://43b4e9fb-8d57-80db-86b2-fc4c5238179f/5e8fe234-6e18-429a-9f54-52a66c410fe8?space_id=17c4e9fb-8d57-815d-9084-0003dcd634ba&name=image.png" />

<image source="notion-file-block://43b4e9fb-8d57-8003-827b-f6e7fd82336d/d413e7c6-e37d-43fb-a70b-515b6b77818a?space_id=17c4e9fb-8d57-815d-9084-0003dcd634ba&name=image.png" />

### Trigger Rule(트리거 규칙)

- Task가 실행되기 위한 조건을 설정하는 기능
- 기본적으로 모든 Upstream Task가 성공해야 실행됨(all\_success)
- 특정 Task의 실행 결과에 따라 실행 조건을 다르게 설정할 수 있음

<table header-row="true">
<colgroup>
<col width="239.66666666666666" />
<col width="441.6527862548828" />
</colgroup>
<tr>
<td>
Trigger Rule
</td>
<td>
설명
</td>
</tr>
<tr>
<td>
all\_success(기본값)
</td>
<td>
모든 Upstream Task가 성공시 실행
</td>
</tr>
<tr>
<td>
all\_failed
</td>
<td>
모든 Upstream Task가 실패 시 실행
</td>
</tr>
<tr>
<td>
all\_done
</td>
<td>
모든 Upstream Task가 성공, 실패, 스킵 여부와 관계없이 실행
</td>
</tr>
<tr>
<td>
one\_failed
</td>
<td>
최소 1개의 Upstream Task가 실패하면 실행
</td>
</tr>
<tr>
<td>
one\_success
</td>
<td>
최소 1개의 Upstream Task가 성공하면 실행
</td>
</tr>
<tr>
<td>
none\_failed
</td>
<td>
Upstream Task 중 실패가 없는 경우 실행 (성공 또는 스킵)
</td>
</tr>
<tr>
<td>
none\_failed\_or\_skipped
</td>
<td>
Upstream Task 중 실패와 스킵이 없는 경우 실행 (모두 성공)
</td>
</tr>
<tr>
<td>
none\_skipped
</td>
<td>
Upstream Task가 스킵되지 않았다면 실행
</td>
</tr>
</table>

## 1.9 Cron 스케줄링 및 Task 연결에 대해서

### DAG 스케줄

- DAG 실행을 이해하기 위해서는 start\_date, logical\_date, schedule\_date, data\_interval 등의 시간 개념을 정확히 이해해야 함

<image source="notion-file-block://43b4e9fb-8d57-8025-9736-c8a81d230eb4/53f7e257-017c-42ab-a691-cde2c00b56cc?space_id=17c4e9fb-8d57-815d-9084-0003dcd634ba&name=image.png" />

### start\_date

- DAG이 처리하기 시작할 데이터의 기준 시점
- 첫 번째 data\_interval의 시작점을 정의함
- DAG은 start\_date 직후에 실행되지 않고, 해당 구간이 끝난 후에 처음 실행됨
  - ex. @daily, start\_date = 2026-11-16 → 첫 실행은 2026-11-17 00:00에 발생

<callout color="gray_bg">
#### 주의!!!

start\_date는 미래 시점으로 설정하지 말아야 하며, 미래 시점으로 설정하면 DAG이 예상대로 실행되지 않을 수 있음
</callout>

### logical date

- 각 DAG Run을 식별하는 논리적 날짜
- data\_interval\_start와 동일하며, 어떤 데이터를 처리하는 run인지 나타냄
- 실제 실행 시간과는 다르다.
  - ex. logical\_date=1월1일 → 실행은 1월 2일 00:00 이후
- DAG가 매일 실행되는 경우(schedule=”@daily”)
  <table header-row="true">
  <colgroup>
  <col width="214.33333333333334" />
  <col width="214.33333333333334" />
  </colgroup>
  <tr>
  <td>
  Logical Date
  </td>
  <td>
  DAG이 실행되는 실제 시간(run\_at)
  </td>
  </tr>
  <tr>
  <td>
  2026-11-16
  </td>
  <td>
  2026-11-17 00:00:00
  </td>
  </tr>
  <tr>
  <td>
  2026-11-17
  </td>
  <td>
  2026-11-18 00:00:00
  </td>
  </tr>
  <tr>
  <td>
  2026-11-18
  </td>
  <td>
  2026-11-19 00:00:00
  </td>
  </tr>
  </table>
- Logical Date가 2026-11-16이면, DAG는 2026-11-17에 실행됨
- 항상 Logical Date보다 늦게 실행되므로 데이터 정합성 유지하는데 중요
- 즉, 데이터가 모두 적재된 이후에 실행되기 때문에 데이터 정합성을 보장

### schedule(스케줄 간격)

- DAG이 실행되는 주기를 결정하는 설정값
- DAG이 얼마나 자주 실행될지를 정의하는 간격
- Cron 표현식 또는 예약어를 사용하여 주기를 정의
- DAG 실행 주기가 DAG의 Logical Date를 결정함
- schedule 설정 방법은 아래와 같다

<table header-row="true">
<colgroup>
<col width="239.66666666666666" />
<col width="301.6527862548828" />
</colgroup>
<tr>
<td>
설정값
</td>
<td>
설명
</td>
</tr>
<tr>
<td>
None
</td>
<td>
수동 실행(자동 실행 없음)
</td>
</tr>
<tr>
<td>
@once
</td>
<td>
DAG을 한 번만 실행
</td>
</tr>
<tr>
<td>
@hourly
</td>
<td>
매시간 실행
</td>
</tr>
<tr>
<td>
@daily
</td>
<td>
매일 자정(00:00)에 실행
</td>
</tr>
<tr>
<td>
@weekly
</td>
<td>
매주 일요일 00:00 실행
</td>
</tr>
<tr>
<td>
@monthly
</td>
<td>
매월 1일 00:00 실행
</td>
</tr>
<tr>
<td>
@yearly
</td>
<td>
매년 1월 1일 00:00 실행
</td>
</tr>
<tr>
<td>
“0 12 \* \* \*”
</td>
<td>
매일 12시 정각 실행(cron 표현식 사용 가능)
</td>
</tr>
</table>

- Cron 표현식을 사용하여 맞춤형 실행 주기 설정 가능
- Schedule=None 설정 시 DAG는 자동 실행되지 않음

### Cron schedule 표현

<image source="notion-file-block://43b4e9fb-8d57-80c9-947f-c287814b9da4/3b873159-9868-4328-b278-d6a3d8a914c8?space_id=17c4e9fb-8d57-815d-9084-0003dcd634ba&name=image.png" />

- cron 식은 특정 빈도로 스케줄을 정의할 수 없다(3일에 한 번 실행 등)
- timedelta 인스턴스를 사용해 빈도 기반 스케줄을 정의

```py
dag = DAG(
		dag_id = "run_every_3_days_timedelta",
		start_date = datetime(2025,3,1),
		schedule = timedelta(days=3),
		catchup=False
)
```

### Backfill이란?

- 특정 과거 Logical Date에 대해 DAG를 수동 실행하여 데이터 복구하는 작업
- 과거 실행이 누락되었거나, 데이터 오류가 발생했을 때 필요
- airflow dags backfill 명령어를 사용하여 특정 날짜 범위의 DAG 실행 가능

<image source="notion-file-block://43b4e9fb-8d57-8016-83a2-c0da2f9e9d90/9045133f-3740-4b59-8408-000332962e15?space_id=17c4e9fb-8d57-815d-9084-0003dcd634ba&name=image.png" />

### Catchup이란?

- DAG 시작 날짜(start\_date) 이후 누락된 실행을 보완하기 위해 과거의 Logical Date를 채우는 기능
- Catchup=True 설정 시, 과거 미실행 DAG를 자동으로 실행하여 누락된 데이터를 처리
- Catchup=False 설정 시, DAG 가장 최신 실행 기간부터만 실행됨

<image source="notion-file-block://43b4e9fb-8d57-80b9-9d79-eba30c7be263/51a7012e-93a2-491a-9175-d62de25f6834?space_id=17c4e9fb-8d57-815d-9084-0003dcd634ba&name=image.png" />

### 수동 실행 vs 자동 실행

- DAG Run이 생성되는 방식에 따른 구분
- 자동 실행은 스케줄러가 주기적으로 워크플로우를 관리 → 안정적 운영 중심
- 수동 실행은 운영자나 개발자가 직접 트리거 → 테스트, 장애 복구, 백필 등에 활용
- 수동 실행 시에도 Logical\_date는 존재하나, 스케줄 기반 계산이 아니므로 데이터 기준 구간과 어긋날 수 있음

<image source="notion-file-block://43b4e9fb-8d57-80c1-9805-f63daf3b22f3/b278b98f-cfa2-41dd-999d-79670482aa8f?space_id=17c4e9fb-8d57-815d-9084-0003dcd634ba&name=image.png" />

## 1.10 Sensor

- Operator의 한 종류로, 특정 조건이 만족될 때까지 대기하는 Task
  - ex.파일 도착, 외부 시스템 완료, 다른 DAG 종료 등
- 조건이 만족되면 센서 Task가 성공(success)으로 종료됨
  - 내부적으로는 <code>poke()</code> (조건이 만족되었는지 확인하는 함수)가 True를 반환하면 성공으로 판단
- 모든 Sensor는 BaseSensorOperator를 상속해서 구현
  - BaseSensorOperator는 BaseOperator 상속
- 커스텀 Sensor를 만들 때 핵심 구현
  - <code>__init__()</code> : 파라미터/설정 정의
  - <code>poke(context)</code>: 조건을 확인하는 센싱 로직 작성 (True/False 반환)

## 1.11 ExternalTaskSensor

- 다른 DAG의 특정 Task가 완료될 때까지 기다리는 센서 오퍼레이터
- DAG 간 의존성을 설정하여 한 DAG가 실행되기 전에 외부 DAG(Task)의 실행 완료를 감지
- 데이터 의존성이 있는 DAG를 연결할 때 사용
  - DAG A(데이터 적재) → DAG B(데이터 분석)

<image source="notion-file-block://43b4e9fb-8d57-80f9-acd6-eeff404feab1/0921f486-52de-48c6-ae75-2d1dde6517ed?space_id=17c4e9fb-8d57-815d-9084-0003dcd634ba&name=image.png">
DAG B는 DAG A의 task\_a가 완료될 때까지 기다렸다가 수행
</image>

## 1.12 XCom이란?

- Cross-Communication의 약자로, Airflow에서 Task 간 데이터를 주고 받기 위한 기능
- 각 Task가 독립적으로 실행되기 때문에, Task 간 데이터 공유를 위해 XCom을 활용
- DAG Run 내에서만 존재하며, 다른 DAG Run과는 공유되지 않음
- DataFrame과 같은 대용량 데이터는 지원하지 않으며, 주로 문자열, 숫자 등 작은 크기의 데이터를 공유
- PythonOperator를 사용할 경우, 해당 함수의 return 값이 자동으로 XCom에 등록됨

#### XCom 데이터 저장(xcom\_push)

- Taks 실행 중 데이터를 저장할 때 사용
- task\_instance.xcom\_push(key,value)를 사용하여 특정 키로 값 저장

```py
def push_xcom_value(**kwargs):
		kwargs['ti'].xcom_push(key='message', value='Hello from push_task')
```

- Key-Value 형식으로 저장
- 해당 DAG의 실행 내에서만 사용 가능

#### XCom 데이터 조회(xcom\_pull)

- Task 실행 시 이전 Task에서 저장한 데이터를 가져올 때 사용
- task\_instance.xcom\_pull(task\_ids, key)를 사용하여 특정 Task의 데이터를 가져옴

```py
def pull_xcom_value(**kwargs):
		message = kwargs['ti'].xcom_pull(task_ids='push_task', key='message')
		print("XCom에서 받은 값:",message)
```

- Task 실행 시, 특정 task\_id에서 저장한 데이터를 가져옴

## 1.13. Airflow Decorators

- Python 함수 데코레이터로 태스크 정의
  - @task 데코레이터를 사용해서 Python 함수를 간단하게 Airflow 태스크로 변환
  - 코드의 가독성 향상 : 태스크 정의가 간결하고 직관적
  - DAG 정의 간소화 : DAG과 태스트 간의 관계를 쉽게 정의할 수 있음
- 주요 구성
  - @task: 함수 데코레이터, Python 함수가 Airflow 태스크로 변환
  - DAG 정의: dag 매개변수로 태스크가 속할 DAG을 정의
  - 태스크 간 의존성: 데코레이터를 사용하여 태스크 간 의존성 간단히 설정 가능

## 1.14 전역 공유 변수(Variable)란?

- Airflow에서 여러 DAG 및 Task간에 데이터를 공유하기 위한 변수
- 모든 DAG가 공유할 수 있음
  - 협업 환경에서 표준화된 dag를 만들기 위해 사용되며, 상수로 지정해서 사용할 변수를 세팅
- Variable에 등록한 key, value는 메타 데이터베이스에 저장
- 변수 값은 Airflow UI, CLI, API를 통해 관리 가능

## 1.15 전역 공유 변수(Variable) vs XCom?

- XCom은 Task 간 데이터 전달용, Variable은 DAG 실행 간 설정값 저장용으로 사용됨
- DAG 실행 단위로 데이터를 유지하고 싶으면 XCom, 여러 DAG에서 공통으로 사용할 데이터는 Variable 사용

## 1.16 분기 처리에 대해서

### BranchOperator란?

- Airflow에서 DAG 실행 흐름을 조건에 따라 분기할 수 있도록 하는 오퍼레이터
- 특정 조건을 평가하여 어떤 Task를 실행할지 동적으로 결정
- 선택되지 않은 Task는 자동으로 Skipped 상태가 됨.
- DAG 실행을 최적화하고 불필요한 작업을 줄이는데 유용
- BranchPythonOperator
  - Python함수를 사용해서 실행 Task 결정

### TaskGroup이란?

- DAG 내에서 여러 Task를 그룹화하여 논리적으로 관리하는 기능
- DAG의 복잡성을 줄이고, 비슷한 작업을 하나의 그룹으로 묶어서 가독성 및 유지보수성 향상
- UI에서 그룹별로 Task를 시각적으로 확인 가능

## 1.17 Airflow Connections 및 Hook에 대해서

### Connection

- Airflow가 외부 시스템(DB, API, 클라우드 서비스 등)과 연결 할 수 있도록 설정
- Web UI 또는 환경 변수를 통해 관리 가능

### Hook

- Connection을 사용해서 실제 데이터를 전송하거나, 외부 시스템과 상호작용하는 역할
- Operator에서 Hook을 활용해서 작업 수행

## 1.18 배치 처리 워크플로우에 대해서

### 배치 처리(Batch Processing)란?

- 일정량의 데이터를 모아서 한꺼번에 처리하는 방식
- 대량 데이터를 처리하는데 적합, 주로 ETL 파이프라인, 데이터 웨어하우스 적재 등에 활용
- 여러 데이터 소스를 수집해서 일정 시간 단위로 처리한 후 결과를 목적지에 저장

### 배치 워크플로우에서 DAG의 중요성

- 자동화
  - 사람이 직접 실행할 필요 없이 정해진 스케줄에 따라 실행
- 유지보수 용이
  - 실행 로드 및 실패 이력을 기록하여 문제 해결 가능
- 확장성
  - 여러 작업을 DAG 내에서 관리하고, 병렬 실행 가능
- 재시도 및 오류 감지
  - Task 실패 시 자동으로 재시도하여 안정적인 운영 가능

## 1.19 SparkSubmitOperator

- Apache Airflow에서 Spark 애플레키에션을 실행하기 위한 전용 연산자
- Spark 클러스터(Standalone, YARN, Kubernetes 등)에 .py, .jar, .scala 파일 등을 제출
- 복잡한 Spark 작업을 Airflow DAG 내에 통합해서 자동화된 데이터 파이프라인 구성 가능
- DAG 태스크로서 Spark 작업 실행을 스케줄링 및 추적 가능함
- SparkSubmit 명령어를 Python 코드로 대체하여 운영 효율성 확보

# 2. Elasticsearch에 대해서

---

<p />
