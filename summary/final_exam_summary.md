# 1. Airflow에 대해서

---

## 1.1 Airflow란?

- `Python` 기반 **데이터 파이프라인 자동화 및 스케줄링 도구**
- **배치 프로세스**를 관리하는 **워크플로우 오케스트레이션 도구**

### 워크플로우 오케스트레이션

작업을 **정해진 순서에 따라 실행하고 자동화**하는 기능

## 1.2 Airflow 쓰기 전/후

### 기존 방식(Cron Job, Bash Script)

- 작업간 **의존성 관리 어려움**
- 장애 발생 시 **원인 추적 및 복구 어려움**
- 로그 관리 및 모니터링 부족

### Airflow를 도입하니….

- **DAG 기반 의존성 관리** → Task 실행 순서 설정 가능
- **Web UI 제공** → 직관적인 모니터링 가능
- **재시도 및 알림 기능** → 장애 발생 시 자동 대응
- 확장성 및 유연성 → 다양한 실행 환경 지원

## 1.3 Airflow 장/단점

### 장점

- `Python` 기반 → 개발자가 쉽게 접근 가능
- 강력한 UI 제공 → 직관적인 모니터링 가능
- Task간 의존성 관리 용이 → **DAG 구조 활용**
- 확장성 높음 → 다양한 `Executor` 지원
- 장애 복구 기능 제공 → 재시도 및 알림 설정 가능

### 단점

- 초기 설정 및 러닝 커브 빡셈
- **실시간 데이터 처리에는 적합하지 않음**
- 복잡한 DAG는 성능 튜닝 필요

## 1.4 Airflow 활용 사례

### Business Operations

- 기업 비즈니스 운영 자동화
- 데이터 중심 애플리케이션 및 업무 자동화
- 정기적인 리포트 생성 및 배포
- 고객 데이터 파이프라인 및 CRM 연동

### ELT/ETL

- 데이터 파이프라인 구축 및 관리
- 수집(`Extract`) → 변환(`Transform`) → 적재(`Load`) 자동화
- Data Warehouse(`BigQuery` ,`Snowflake`)와 연계하여 최적화

### Infrastructure Management

- Airflow를 활용한 인프라 배포 및 운영 자동화
  - 클라우드 리소스 자동 프로비저닝 Airflow를 활용한 인프라 배포 및 운영 자동화
  - AWS, GCP, Azure 등
  - CI/CD 파이프라인 자동 실행
  - `Kubernetes` 및 서버 및 배포 자동화

### MLOps

- Airflow를 활용한 머신러닝 파이프라인 자동화
  - 데이터 수집 → 모델 학습 → 평가 → 배포 과정 자동화
  - 머신러닝 워크플로우 오케스트레이션
  - 모델 재학습 및 모니터링 자동화

## 1.5 Airflow 주요 컴포넌트

### DAG란?

- Airflow에서 **Task들의 실행 순서를 정의하는 그래프**(핵심 구조)
- **방향성(Directed)** → 작업이 정해진 순서로 실행됨
- **비순환(Acyclic)** → **순환(loop) 구조가 없어 무한 실행 방지**

### Task란?

- Task는 DAG 내에서 실행되는 **개별 작업 단위**
- 특정 연산을 수행하는 **Operator**를 사용하여 정의
- DAG 내에서 하나의 **노드(Node)**로 존재하고, 특정한 작업(데이터 처리, API 호출, SQL 실행 등)을 수행
- Task는 서로 의존성을 설정하여, **순차적 실행(Sequential)** 또는 **병렬 실행(Parallel)**이 가능함
- 재시도(Retry) 및 실행 시간 제한 설정 가능


![](summary/images/airflow-1.png)


### Dag Directory

- `Python` 으로 작성된 `DAG` 파일을 **저장하는 공간**
- `dag_folder`, `dags_folder` 라고 불림
- 기본적으로 `$AIRFLOW/dags/`로 설정되어 있음
- `DAG`를 작성한 후 `DAG Directory`에 저장하면, **`Airflow Scheduler`가 주기적으로 `DAG Directory`를 스캔한 후 `DAG`를 파싱**함

### Scheduler

- DAG 파일을 파싱하고, Task 및 DAG를 모니터링하며 **실행을 스케줄링하는 핵심 컴포넌트**
- DAG Run과 Task Instance 상태를 관리하고 **Executor에게 실행을 요청**하는 역할 수행
- DAG 파일 처리 과정
  1. DAG 파일 검색 및 로드
  2. DAG 파일 파싱 및 해석
  3. DAG 등록 및 실행 준비

### Executor

- Executor는 Scheduler에서 생성하는 서브 프로세스
- Queue에 들어온 **Task Instance를 실제로 실행**하는 역할
- **단일 프로세스형(Single-Process)**
  - **Sequential Executor** : 한 번에 하나의 Task만 순차적으로 실행하며, **개발 및 테스트용**으로 사용됨
- **로컬 병렬형(Local Multi-Process)**
  - **Local Executor** : Scheduler 내부에서 여러 Task를 **병렬로 실행**할 수 있음 (멀티프로세싱 기반)
- **분산형(Distributed)**
  - **Celery Executor** : 여러 워커 노드에 Task를 분산 실행하며, 대규모 분산 환경에 적합함
  - **Kubernetes Executor** : 각 Task를 **독립적인 Pod**로 실행하여 **완전한 격리와 자동 확장**을 지원

### Meta DB

- Airflow의 **DAG, DAG Run, Task Instance, Variables, Connections** 등 여러 컴포넌트에서 사용해야하는 **데이터를 저장**

### Webserver

- **Meta DB와 통신**하며 DAG, DAG Run, Task Instance, Variables, Connections 등의 데이터를 가져와 **웹에서 보여주고 유저와 상호작용**할 수 있게 함

## 1.6 오퍼레이터(Operator)란?

- **Task를 실행하는 역할을 수행하는 객체**
- DAG 내에서 개별 Task로 사용되며, 다양한 실행 방식을 제공
- Python 기반으로 확장 가능하며, 기본 제공(내장) 오퍼레이터와 사용자 정의 오퍼레이터가 있음

### 오퍼레이터(Operator) 종류

| 종류 | 설명 |
| --- | --- |
| **Action Operators**(기본 실행 오퍼레이터) | 특정 동작을 수행하는 오퍼레이터 |
| **Sensor Operators**(센서 오퍼레이터) | **특정 이벤트를 감지할 때까지 대기** |
| **Transfer Operators**(데이터 전송 오퍼레이터) | 한 위치에서 다른 위치로 데이터를 이동 |
| **Database Operators**(데이터베이스 관련 오퍼레이터) | DB에서 SQL을 실행하는 오퍼레이터 |
| **Big Data & ML Operators**(빅 데이터 & 머신러닝 오퍼레이터) | Spark, Hive, Dataproc, ML 관련 오퍼레이터 |
| **Docker & Kubernetes Operator** | 컨테이너 환경에서 실행 |
| **Empty Operators** | **Task 흐름을 설정**하는 데 사용 |

### Action Operators

- Task는 특정 오퍼레이터를 기반으로 정의됨
  - **BashOperator** → Bash 명령어 수행
  - **PythonOperator** → Python 함수 실행
  - **EmailOperator** → 이메일 전송
- 각 오퍼레이터를 조합하여 다양한 워크플로우를 구성할 수 있음

### Empty Operator

- **Task 실행 없이 DAG 구조를 설정**하는데 사용됨
- DAG의 **논리적 흐름을 구성**하는 용도로 활용

## 1.7 Airflow Web UI에 대해서

- DAG 및 Taks 실행 상태를 시각적으로 모니터링하고, DAG 실행을 제어할 수 있는 웹 기반 인터페이스
  - DAG 및 Task의 실행 상태 확인
  - DAG 수동 실행 및 중지
  - Task의 재시도 및 강제 실행
  - 실행 로그 확인 및 실패 원인 분석
  - DAG 및 Task의 의존성 시각화

### DAGs View

- **등록된 모든 DAG을 조회**할 수 있는 기본 화면
- DAG 실행 상태(활성, 비활성, 일시정지) 확인 가능
- 특정 DAG을 클릭해서 세부 정보 확인 가능

### Graph View

- DAG 내부의 **Task 간 관계를 시각적 그래프**로 표현
- Task들의 **의존성(Upstream/Downstream) 구조** 확인 가능
- 각 Task의 실행 상태를 색상으로 구분(성공, 실패, 진행 중)

### Tree View

- DAG의 **실행 이력을 날짜별 트리 구조**로 제공
- DAG 실행 시 Task가 어떤 상태였는지 기록 확인 가능
- 특정 실행 날짜의 DAG 상태를 쉽게 추적 가능

### Tree Instance Details(태스크 실행 상세 정보)

- 특정 Task를 클릭하면 **실행 정보와 로그**를 확인 가능
  - DAG 실행 시 Task가 어떤 상태였는지 기록 확인 가능
- 실패한 Task를 다시 실행하거나, 강제로 종료할 수 있음

### Gantt Chart(간트 차트)

- DAG 실행 시 **각 Task의 실행 시간을 시각화**
- Task 실행 시간 비교 및 **병렬 실행 분석** 가능
- 실행 시간이 오래 걸리는 Task를 찾아 최적화할 수 있음

### Log View(로그 뷰)

- 실행된 Task의 **로그를 확인하여 오류 분석 및 디버깅** 가능
- 실패한 Task의 원인을 파악하고, 재시도를 결정하는 데 활용

### DAG 실행

- DAG 실행 어떻게 함?
  - 자동 실행 : DAG에 설정된 스케줄(Interval, cron 등)에 따라 실행
  - 수동 실행 : Web UI 또는 CLI를 통해 즉시 실행
  - 이벤트 기반 실행 : 특정 트리거(ex. API 요청, 파일 업로드)로 실행

### Airflow 스케줄링

- Schedule : DAG를 실행하는 주기를 설정하는 방식
- Schedule Interval : DAG이 실행되는 시간 간격을 결정하는 속성

```python
dag = DAG(
    dag_id="example_schedule",
    start_date=datetime(2025, 3, 1),
    schedule_interval="0 6 * * *",
    catchup=False
)
```

| 설정 방식 | 설명 | 예제 |
| --- | --- | --- |
| None | DAG이 자동 실행되지 않음(수동 실행만 가능) | `schedule_interval = None` |
| 예약어 사용 | 실행 주기를 간단히 지정 | `@daily`(매일), `@hourly`(매 시간) |
| Cron 표현식 사용 | 세부적인 실행 주기 설정 가능 | “`0 9 * * *`”(매일 오전 9시 실행) |
| Timedelta 사용 | 특정 시간 간격마다 실행 | `schedule_interval=timedelta(hours=6)` |

## 1.8 DAG 실행 흐름

### DAG 내 Task 간 의존성(Dependency)란?

- Airflow에서는 DAG 내에서 Task 간 실행 순서(의존성)을 정의해야 함.
- Task간 의존성을 설정하면 특정 Task가 완료된 후 다음 Task가 실행됨.
- 연산자(>> 또는 <<)를 활용해서 Task간 의존성을 설정

### Task 연결 원리

- Task 연결 방식은 **순차 실행(Sequential Execution)**, **병렬 실행(Parallel Execution)**으로 나뉨

| 종류 | 설명 |
| --- | --- |
| **Upstream Task** | 현재 Task **이전에 실행**되는 Task |
| **Downstream Task** | 현재 Task **이후에 실행**되는 Task |
| **Linear Dependency** | 순차적으로 Task를 실행(Task A → Task B → Task C) |
| **Branching** | 특정 조건에 따라 Task 실행 흐름을 **분기** |
| **Parallel Execution** | 여러 Task를 **병렬로 실행** |

### 순차 실행

- task_1 >> task_2
  - task_1이 완료된 후 task_2 실행한다는 뜻


![](summary/images/airflow-2.png)



![](summary/images/airflow-3.png)


### 병렬 실행(다중 Task 연결)

- task_1 >> [task_2, task_3]
  - task_1 실행 후, task_2와 task_3 병렬 실행한다는 의미


![](summary/images/airflow-4.png)



![](summary/images/airflow-5.png)


### Trigger Rule(트리거 규칙)

- Task가 실행되기 위한 **조건을 설정하는 기능**
- 기본적으로 **모든 Upstream Task가 성공해야 실행됨(`all_success`)**
- 특정 Task의 실행 결과에 따라 실행 조건을 다르게 설정할 수 있음

| Trigger Rule | 설명 |
| --- | --- |
| **`all_success`**(기본값) | 모든 Upstream Task가 성공시 실행 |
| **`all_failed`** | 모든 Upstream Task가 실패 시 실행 |
| **`all_done`** | 모든 Upstream Task가 **성공, 실패, 스킵 여부와 관계없이** 실행 |
| **`one_failed`** | 최소 1개의 Upstream Task가 실패하면 실행 |
| **`one_success`** | 최소 1개의 Upstream Task가 성공하면 실행 |
| **`none_failed`** | Upstream Task 중 **실패가 없는 경우** 실행 (성공 또는 스킵) |
| **`none_failed_or_skipped`** | Upstream Task 중 **실패와 스킵이 없는 경우** 실행 (모두 성공) |
| **`none_skipped`** | Upstream Task가 스킵되지 않았다면 실행 |

## 1.9 Cron 스케줄링 및 Task 연결에 대해서

### DAG 스케줄

- DAG 실행을 이해하기 위해서는 start_date, logical_date, schedule_date, data_interval 등의 시간 개념을 정확히 이해해야 함


![](summary/images/airflow-6.png)


### start_date

- DAG이 처리하기 시작할 **데이터의 기준 시점**
- 첫 번째 `data_interval`의 시작점을 정의함
- DAG은 `start_date` 직후에 실행되지 않고, **해당 구간이 끝난 후에 처음 실행**됨
  - ex. `@daily`, `start_date = 2026-11-16` → 첫 실행은 **2026-11-17 00:00**에 발생

#### 주의!!!

`start_date`는 **미래 시점으로 설정하지 말아야 하며**, 미래 시점으로 설정하면 DAG이 예상대로 실행되지 않을 수 있음

### logical date

- 각 DAG Run을 식별하는 **논리적 날짜**
- **`data_interval_start`와 동일**하며, 어떤 데이터를 처리하는 run인지 나타냄
- **실제 실행 시간과는 다르다.**
  - ex. `logical_date=1월1일` → 실행은 **1월 2일 00:00 이후**
- DAG가 매일 실행되는 경우(schedule=”@daily”)
| Logical Date | DAG이 실행되는 실제 시간(run_at) |
| --- | --- |
| 2026-11-16 | 2026-11-17 00:00:00 |
| 2026-11-17 | 2026-11-18 00:00:00 |
| 2026-11-18 | 2026-11-19 00:00:00 |
- Logical Date가 2026-11-16이면, DAG는 2026-11-17에 실행됨
- **항상 Logical Date보다 늦게 실행되므로 데이터 정합성 유지**하는데 중요
- 즉, 데이터가 모두 적재된 이후에 실행되기 때문에 **데이터 정합성을 보장**

### schedule(스케줄 간격)

- DAG이 실행되는 주기를 결정하는 설정값
- DAG이 얼마나 자주 실행될지를 정의하는 간격
- Cron 표현식 또는 예약어를 사용하여 주기를 정의
- DAG 실행 주기가 DAG의 Logical Date를 결정함
- schedule 설정 방법은 아래와 같다

| 설정값 | 설명 |
| --- | --- |
| None | 수동 실행(자동 실행 없음) |
| @once | DAG을 한 번만 실행 |
| @hourly | 매시간 실행 |
| @daily | 매일 자정(00:00)에 실행 |
| @weekly | 매주 일요일 00:00 실행 |
| @monthly | 매월 1일 00:00 실행 |
| @yearly | 매년 1월 1일 00:00 실행 |
| “0 12 * * *” | 매일 12시 정각 실행(cron 표현식 사용 가능) |

- Cron 표현식을 사용하여 맞춤형 실행 주기 설정 가능
- Schedule=None 설정 시 DAG는 자동 실행되지 않음

### Cron schedule 표현


![](summary/images/airflow-7.png)


- cron 식은 특정 빈도로 스케줄을 정의할 수 없다(3일에 한 번 실행 등)
- timedelta 인스턴스를 사용해 빈도 기반 스케줄을 정의

```python
dag = DAG(
    dag_id="run_every_3_days_timedelta",
    start_date=datetime(2025, 3, 1),
    schedule=timedelta(days=3),
    catchup=False
)
```

### Backfill이란?

- **특정 과거 Logical Date에 대해 DAG를 수동 실행하여 데이터 복구**하는 작업
- 과거 실행이 누락되었거나, 데이터 오류가 발생했을 때 필요
- `airflow dags backfill` 명령어를 사용하여 특정 날짜 범위의 DAG 실행 가능


![](summary/images/airflow-8.png)


### Catchup이란?

- DAG 시작 날짜(`start_date`) 이후 **누락된 실행을 보완하기 위해 과거의 Logical Date를 채우는 기능**
- **`Catchup=True`** 설정 시, 과거 미실행 DAG를 **자동으로 실행**하여 누락된 데이터를 처리
- **`Catchup=False`** 설정 시, DAG **가장 최신 실행 기간부터만** 실행됨


![](summary/images/airflow-9.png)


### 수동 실행 vs 자동 실행

- DAG Run이 생성되는 방식에 따른 구분
- **자동 실행**은 스케줄러가 주기적으로 워크플로우를 관리 → 안정적 운영 중심
- **수동 실행**은 운영자나 개발자가 직접 트리거 → 테스트, 장애 복구, 백필 등에 활용
- 수동 실행 시에도 `Logical_date`는 존재하나, 스케줄 기반 계산이 아니므로 **데이터 기준 구간과 어긋날 수 있음**


![](summary/images/airflow-10.png)


## 1.10 Sensor

- Operator의 한 종류로, **특정 조건이 만족될 때까지 대기하는 Task**
  - ex. 파일 도착, 외부 시스템 완료, 다른 DAG 종료 등
- 조건이 만족되면 센서 Task가 성공(success)으로 종료됨
  - 내부적으로는 **`poke()`** (조건이 만족되었는지 확인하는 함수)가 **True를 반환하면 성공**으로 판단
- 모든 Sensor는 **`BaseSensorOperator`를 상속**해서 구현
  - `BaseSensorOperator`는 `BaseOperator` 상속
- 커스텀 Sensor를 만들 때 핵심 구현
  - `__init__()` : 파라미터/설정 정의
  - **`poke(context)`**: 조건을 확인하는 센싱 로직 작성 (True/False 반환)

## 1.11 ExternalTaskSensor

- **다른 DAG의 특정 Task가 완료될 때까지 기다리는 센서 오퍼레이터**
- **DAG 간 의존성을 설정**하여 한 DAG가 실행되기 전에 외부 DAG(Task)의 실행 완료를 감지
- 데이터 의존성이 있는 DAG를 연결할 때 사용
  - DAG A(데이터 적재) → DAG B(데이터 분석)


![DAG B는 DAG A의 task_a가 완료될 때까지 기다렸다가 수행](summary/images/airflow-11.png)


## 1.12 XCom이란?

- **Cross-Communication**의 약자로, Airflow에서 **Task 간 데이터를 주고 받기 위한 기능**
- 각 Task가 독립적으로 실행되기 때문에, Task 간 데이터 공유를 위해 XCom을 활용
- **DAG Run 내에서만 존재**하며, 다른 DAG Run과는 공유되지 않음
- DataFrame과 같은 **대용량 데이터는 지원하지 않으며**, 주로 문자열, 숫자 등 **작은 크기의 데이터**를 공유
- `PythonOperator`를 사용할 경우, 해당 함수의 **`return` 값이 자동으로 XCom에 등록**됨

#### XCom 데이터 저장(xcom_push)

- Taks 실행 중 데이터를 저장할 때 사용
- task_instance.xcom_push(key,value)를 사용하여 특정 키로 값 저장

```python
def push_xcom_value(**kwargs):
    kwargs['ti'].xcom_push(key='message', value='Hello from push_task')
```

- Key-Value 형식으로 저장
- 해당 DAG의 실행 내에서만 사용 가능

#### XCom 데이터 조회(xcom_pull)

- Task 실행 시 이전 Task에서 저장한 데이터를 가져올 때 사용
- task_instance.xcom_pull(task_ids, key)를 사용하여 특정 Task의 데이터를 가져옴

```python
def pull_xcom_value(**kwargs):
    message = kwargs['ti'].xcom_pull(task_ids='push_task', key='message')
    print("XCom에서 받은 값:", message)
```

- Task 실행 시, 특정 task_id에서 저장한 데이터를 가져옴

## 1.13. Airflow Decorators

- Python 함수 데코레이터로 태스크 정의
  - **`@task` 데코레이터**를 사용해서 Python 함수를 간단하게 Airflow 태스크로 변환
  - 코드의 가독성 향상 : 태스크 정의가 간결하고 직관적
  - DAG 정의 간소화 : DAG과 태스트 간의 관계를 쉽게 정의할 수 있음
- 주요 구성
  - `@task`: 함수 데코레이터, Python 함수가 Airflow 태스크로 변환
  - DAG 정의: dag 매개변수로 태스크가 속할 DAG을 정의
  - 태스크 간 의존성: 데코레이터를 사용하여 태스크 간 의존성 간단히 설정 가능

## 1.14 전역 공유 변수(Variable)란?

- Airflow에서 **여러 DAG 및 Task간에 데이터를 공유**하기 위한 변수
- **모든 DAG가 공유**할 수 있음
  - 협업 환경에서 표준화된 dag를 만들기 위해 사용되며, 상수로 지정해서 사용할 변수를 세팅
- Variable에 등록한 key, value는 **메타 데이터베이스에 저장**
- 변수 값은 Airflow UI, CLI, API를 통해 관리 가능

## 1.15 전역 공유 변수(Variable) vs XCom?

- **XCom은 Task 간 데이터 전달용**, **Variable은 DAG 실행 간 설정값 저장용**으로 사용됨
- **DAG 실행 단위**로 데이터를 유지하고 싶으면 **XCom**, **여러 DAG에서 공통**으로 사용할 데이터는 **Variable** 사용

## 1.16 분기 처리에 대해서

### BranchOperator란?

- Airflow에서 DAG 실행 흐름을 **조건에 따라 분기**할 수 있도록 하는 오퍼레이터
- 특정 조건을 평가하여 어떤 Task를 실행할지 동적으로 결정
- **선택되지 않은 Task는 자동으로 `Skipped` 상태**가 됨.
- DAG 실행을 최적화하고 불필요한 작업을 줄이는데 유용
- **BranchPythonOperator**
  - Python 함수를 사용해서 실행 Task 결정

### TaskGroup이란?

- DAG 내에서 **여러 Task를 그룹화하여 논리적으로 관리**하는 기능
- DAG의 복잡성을 줄이고, 비슷한 작업을 하나의 그룹으로 묶어서 가독성 및 유지보수성 향상
- UI에서 그룹별로 Task를 시각적으로 확인 가능

## 1.17 Airflow Connections 및 Hook에 대해서

### Connection

- Airflow가 **외부 시스템(DB, API, 클라우드 서비스 등)과 연결** 할 수 있도록 **설정**
- Web UI 또는 환경 변수를 통해 관리 가능

### Hook

- **Connection을 사용해서 실제 데이터를 전송**하거나, **외부 시스템과 상호작용**하는 역할
- Operator에서 Hook을 활용해서 작업 수행

## 1.18 배치 처리 워크플로우에 대해서

### 배치 처리(Batch Processing)란?

- **일정량의 데이터를 모아서 한꺼번에 처리**하는 방식
- 대량 데이터를 처리하는데 적합, 주로 ETL 파이프라인, 데이터 웨어하우스 적재 등에 활용
- 여러 데이터 소스를 수집해서 일정 시간 단위로 처리한 후 결과를 목적지에 저장

### 배치 워크플로우에서 DAG의 중요성

- **자동화**: 사람이 직접 실행할 필요 없이 정해진 스케줄에 따라 실행
- **유지보수 용이**: 실행 로그 및 실패 이력을 기록하여 문제 해결 가능
- **확장성**: 여러 작업을 DAG 내에서 관리하고, 병렬 실행 가능
- **재시도 및 오류 감지**: Task 실패 시 자동으로 재시도하여 안정적인 운영 가능

## 1.19 SparkSubmitOperator

- Apache Airflow에서 **Spark 애플리케이션을 실행하기 위한 전용 연산자**
- Spark 클러스터(Standalone, YARN, Kubernetes 등)에 `.py`, `.jar`, `.scala` 파일 등을 제출
- 복잡한 Spark 작업을 Airflow DAG 내에 통합해서 자동화된 데이터 파이프라인 구성 가능
- DAG 태스크로서 Spark 작업 실행을 스케줄링 및 추적 가능함
- `spark-submit` 명령어를 Python 코드로 대체하여 운영 효율성 확보

# 2. Elasticsearch에 대해서

---

## 2.1 정보 검색의 핵심적인 기술들

### 데이터 수집

- **웹 크롤링(Crawling)**: 웹 문서를 자동으로 수집하여 색인하는 방식
- **스크래핑(Scraping)**: 특정 웹사이트에서 데이터를 추출하여 가공하는 방식

### 데이터 저장(Data Storage) - 역색인(Inverted Index)

- **키워드와 해당 키워드가 포함된 문서 정보를 저장**하는 구조
- 문서 검색 시 키워드를 기반으로 관련 문서를 빠르게 찾아줌

### 검색 알고리즘

- **TF-IDF**(Term Frequency-Inverse Document Frequency): 특정 키워드가 문서 내에서 가지는 **상대적 중요도를 평가**하는 기법
- **BM25**: **TF-IDF를 개선한 가중치 기반 검색 알고리즘**으로, 검색 정확도를 높임

## 2.2 Elasticsearch가 뭐임?

### 기존 RDB 검색의 문제점

- 예를 들어서, "삼성 블루투스 이어폰"이라는 타이틀을 가진 상품을 검색한다고 가정.

```sql
SELECT title FROM product WHERE title LIKE '%삼성 블루투스 이어폰%'
```

- 문제점이 있음
  - 쿼리가 복잡
  - **성능(Performance)에 문제 발생**(대량 데이터에서 `LIKE` 연산은 비효율임)
  - **스펠링 오류, 유사 검색 불가**

### 그래서 등장하게 된 것이 Elasticsearch

- Elasticsearch는 강력한 **오픈소스 검색 및 분석 엔진**
- **수평적 확장성**, 안정성, 쉬운 관리를 설계
- **Apache Lucene 기반**이고, **Elastic Stack**의 일부로 Elastic Stack은 **Logstash, Beats, Kibana**를 포함

### Elasticsearch의 특징은?

- **분산 구조(Distributed Nature)**
  - Elasticsearch는 클러스터 내 사용 가능한 모든 노드에 데이터를 자동으로 분산하여 **준실시간으로 대량의 데이터를 처리** 가능하도록 함
- **전문 검색(Full-Text Search)**
  - 고급 전문 검색 기능을 지원하며, **HTTP API를 통해 JSON 문서를 저장하고 검색**
  - 필드의 데이터 타입과 분석 방식은 **Mapping**으로 관리
- **확장성(Scalability)**
  - 수백 대에서 수천 대의 서버로 확장 가능, 구조화된 데이터 및 비정형 데이터 수 페타바이트 규모까지 처리 가능
- **유연성(Flexibility)**
  - 다양한 소스로부터의 이질적인 데이터 유형을 색인할 수 있으며, 복잡한 검색 기능 제공

### Elasticsearch 기본 요소

- **문서(Document)**
  - Elasticsearch에서 **색인될 수 있는 기본 정보 단위**
  - 각 문서는 **JSON 형식**으로 표현되며, 가벼운 데이터 교환 방식
- **필드(Field)**
  - Elasticsearch에서 **가장 작은 데이터 단위**이고, **키-값(key-value pair)**을 의미

| Elasticsearch | RDBMS |
| --- | --- |
| **Index** | Table |
| **Document** | Row |
| **Field** | Column |
| **Mapping** | Schema |

### Elasticsearch 데이터 저장 및 관리

- **인덱싱(Indexing)**
  - Elasticsearch에서는 데이터를 **Index 단위**로 관리
  - 각 인덱스는 문서의 필드 구조와 데이터 타입을 **Mapping**으로 관리
  - 문서는 검색과 집계에 적합한 내부 자료구조로 색인
- **샤딩(Sharding)**
  - Index는 **여러 개의 샤드로 나눌 수 있음**
  - 데이터를 여러 노드에 **분산 저장하여 성능을 향상**시키고, 대용량 데이터와 높은 검색 요청을 효과적으로 처리
- **레플리카(Replica)**
  - Replica Shard는 **기본 샤드의 사본**으로, **장애 발생 시 데이터 손실을 방지하고 검색 성능을 향상**시키는 역할
  - 여러 복제본이 존재하면 **검색 요청을 분산 처리**할 수 있어 시스템의 안정성과 확장성이 높아짐

### Elasticsearch 검색 동작 원리

- **질의 처리(Query Processing)**
  - 사용자가 질의를 입력하면, 해당 질의는 구문 분석(Parsing) 및 변환(Transforming) 과정을 거쳐 Lucene 인덱스에서 검색이 가능하도록 최적화된 형식으로 변환
  - 변환된 질의는 모든 관련 샤드의 **Primary 또는 Replica 중 하나의 사본에서 병렬로 검색 수행**
- **연관성 점수 계산(Relevance Scoring)**
  - Elasticsearch는 검색 결과의 연관성을 평가하기 위해 다양한 알고리즘을 활용
  - **TF-IDF** 및 **BM25** 등의 알고리즘을 사용하여 각 문서가 사용자의 질의와 부합하는지 계산
  - 해당 점수는 검색 결과의 순위를 결정하는 데 활용
- **준실시간 검색(Near Real-Time, NRT)**
  - Elasticsearch는 데이터를 **검색하면서 동시에 색인**할 수 있는 준실시간(NRT) 검색 기능을 제공
  - **메모리 버퍼**를 활용해 새로운 문서를 저장
  - 일정 주기로 버퍼를 비워 색인 세그먼트를 생성하여 빠르게 검색 가능
- **준실시간 검색이 가능한 이유**
  - **메모리 기반 버퍼링**으로 색인 속도 향상
  - **비동기 색인 처리**로 검색과 색인을 동시에 수행
  - **Lucene 엔진 최적화**를 통해 빠른 색인 적용

### 그 외에 Elasticsearch 특징

- 유연한 JSON 데이터 관리
  - 필드를 미리 정의하지 않아도 Dynamic Mapping을 통해 데이터 타입을 자동으로 설정
  - 자동 생성된 Mapping에도 데이터 타입과 색인 규칙이 적용
- 정밀한 검색 및 필터링
  - 다양한 검색 옵션과 필터 기능 제공
- 다양한 검색 쿼리 지원
  - 복잡한 검색, 정렬, 그룹화 기능 제공
- 다양한 클라이언트 지원
  - Java, .NET, PHP, Python 등 SDK 제공
- 확장성과 안정성
  - 오토스케일링, 데이터 백업 및 복원 기능 제공
- Kibana 데이터 시각화
  - 리포팅 및 대시보드 활용 가능

## 2.3 Lucene은 뭐임?

- 검색용 서비스의 핵심은 **Lucene(루씬)**이라는 것이다.
  - Elasticsearch에서의 검색 관련 API의 대부분은 Lucene 기반의 검색 API에서 출발
  - 분산 처리, 캐싱, 샤드 기반 검색 등의 추가 기능을 제공하여 대규모 데이터 검색을 최적화

### Lucene의 세그먼트(Segment)

- Lucene에서 **색인된 문서들을 저장하는 최소 단위**
- 하나의 샤드(Shard)는 여러 개의 세그먼트로 구성
- 세그먼트는 **한 번 생성되면 수정되지 않음(Immutable)**
  - 문서가 업데이트되면 기존 문서를 **삭제 처리(플래그)**하고 변경된 문서를 **다시 색인**

### 세그먼트의 장점은?

- **동시성 확보**: 여러 세그먼트에서 동시에 검색 가능
- **빠른 색인 처리**: 기존 세그먼트를 수정하지 않고 새로운 세그먼트 추가
- **안정적인 검색**: 검색 시 기존 세그먼트는 그대로 유지되므로, **검색 중단 없이 색인 가능**

## 2.4 Elasticsearch REST API & CRUD

### Elasticsearch의 데이터 교환

- 어떤 방식으로 교환하지?
  - 분산 검색 및 분석 엔진으로, 대량의 데이터를 빠르게 검색하고 분석하는 데 사용
  - **RESTful API**를 통해 클라이언트와 통신
- REST API 특징은?
  - HTTP 기반 동작
  - 자원을 URL로 표현
  - HTTP 메서드를 활용해서 CRUD 작업 수행(`GET`, `POST`, `PUT`, `DELETE`)
  - **JSON 데이터 형식**을 주로 사용

### Elasticsearch 문서 업데이트

- Elasticsearch 문서는 **불변(Immutable)**하므로 직접 수정되지는 않으며, 업데이트 시 **새로운 문서로 저장**됨
- 업데이트 과정
  1. **기존 문서 조회** → 업데이트 요청 시 현재 색인된 문서를 가져옴
  2. **변경 사항 적용** → 기존 문서에 수정된 내용을 반영
  3. **새 문서 색인** → 변경된 문서를 새로운 버전으로 다시 저장
  4. **이전 문서 삭제 처리** → 기존 문서는 **논리적 삭제(Logical Deletion)**로 표시되어 검색에서 제외됨
  5. **세그먼트 병합** → **Segment Merging**을 수행하여 삭제된 문서를 **물리적으로 제거**하고 저장 공간 확보

### DOCUMENT CRUD

- **`DELETE`를 통한 삭제**
  - `DELETE` 요청 시 문서는 즉시 물리적으로 제거되지 않고 **삭제 표시**
  - 삭제된 문서의 실제 저장 공간은 이후 **Segment Merge** 과정에서 회수
- **Upsert**
  - **업데이트(Update)와 삽입(Insert)을 결합**한 연산
  - 해당 ID의 문서가 **존재 → 업데이트** 수행
  - 해당 ID의 문서 **없음 → 새 문서 생성**

### Elasticsearch에서 세그먼트와 Flush의 관계

1. **Update / Upsert**: 변경된 문서를 다시 색인하며, Upsert는 문서가 없으면 새로 생성
   - Elasticsearch는 Lucene을 사용하며, 세그먼트는 수정될 수 없는 **Immutable 구조**
   - 기존 문서는 더 이상 사용하지 않는 상태로 표시되고, 변경된 내용은 새로운 문서처럼 다시 색인
   - update와 upsert 자체는 기존 세그먼트 내부 값을 직접 바꾸는 작업이 아님
2. **Refresh**: 새로 색인된 데이터를 **검색 가능하게 만드는 과정**
   - 문서가 추가되거나 수정되어도 즉시 검색 결과에 반영되는 것은 아님
   - Refresh가 발생하면 새로 색인된 데이터가 세그먼트 형태로 만들어지고 검색 대상에 포함됨
3. **Flush**: 새로운 세그먼트를 **디스크에 저장(확정)하는 과정**
   - Flush는 현재까지의 변경 내용을 디스크 기준으로 안정적인 상태로 확정하는 과정
   - Flush가 수행되면 **장애 발생 시 복구해야 할 작업량이 줄어들게 됨**
4. **Segment Merge(병합)**: 세그먼트가 증가하면 **자동으로 병합 수행** (디스크 정리 및 성능 최적화)
   - Refresh가 반복되면 작은 세그먼트가 여러 개 생성될 수 있음
   - 세그먼트가 많아지면 검색 시 확인해야 할 대상이 늘어나 성능에 부담이 될 수 있음
   - Elasticsearch는 백그라운드에서 여러 세그먼트를 하나의 큰 세그먼트로 병합하여 검색 성능을 최적화함

## 2.5 Elasticsearch의 아키텍처와 분산처리

### 클러스터(Cluster)

- Elasticsearch의 클러스터는 **하나 이상의 노드(Node)로 구성된 그룹**
- 클러스터는 고유한 이름을 가지며, 데이터를 분산 저장하고 관리하는 역할을 수행

#### 분산된 데이터 처리

- 여러 개의 노드(Node)로 구성되며, 데이터 저장, 검색, 분석 작업을 함께 수행

#### 노드의 역할과 관리

- 각 노드는 고유한 이름과 IP로 클러스터에 참여하며, 특정 역할(마스터, 데이터, 인제스트 등)을 담당

#### 안정성과 가용성 확보

- 장애 대비 및 데이터 보호를 위해 여러 지역에 노드를 분산 배치하고, 복제(replica) 기능을 활용

#### 유연한 확장성과 성능 최적화

- 대량의 데이터도 빠르게 처리할 수 있으며, 필요에 따라 노드를 추가하여 확장 가능

### 노드(Node)

- **마스터 노드(Master Node)**
  - **클러스터 전체의 작업을 관리**하고, **인덱스 생성/삭제 및 노드 상태 관리, 샤드 할당** 수행
  - 클러스터에는 **active master가 하나 존재**하며, 장애 시 다른 `master-eligible` node가 선출될 수 있음
  - 고가용성을 위해 운영 환경에서는 **3개 이상의 `master-eligible` node 구성 권장**
  - 선출된 master가 클러스터 상태를 갱신하고 각 노드에 전파
- **데이터 노드(Data Node)**
  - **실제 데이터를 저장**하며, **CRUD, 색인(Indexing), 검색(Query) 및 집계 작업** 처리
  - CPU, I/O, 메모리 등 하드웨어 리소스를 많이 소모
  - 클러스터 안정성을 위해 적절한 개수의 데이터 노드를 유지하며, 데이터 특성과 접근 패턴에 따라 유연하게 구성 가능
- **인제스트 노드(Ingest Node)**
  - **색인(Indexing) 전에 필터링, 변환 및 데이터 정제 작업** 수행 (필드 추가/삭제, 날짜 변환, 텍스트 정규화)
  - 변환된 데이터를 색인하여 데이터 노드의 부하 감소
  - CPU, 메모리 사용량이 높아 **데이터 노드와 분리 운영 권장**
- **코디네이팅 노드(Coordinating Node)**
  - **클라이언트 요청을 라우팅**하며, 여러 노드에 분산된 검색 로드를 균형 있게 처리
  - 대규모 클러스터에서는 별도로 분리 운영하여 부하를 줄이는 것이 효과적

### 샤드(Shard)

- 데이터를 나누어 저장하는 작은 단위로, 노드 간 분산 저장을 통해 성능과 확장성을 보장
- **Primary Shard**: 색인 생성 및 CRUD 작업 수행
- **Replica Shard**: 기본 샤드의 복사본으로 장애 복구 및 검색 성능 향상 역할

> **Primary Shard**는 기본적으로 **처음 인덱스 생성 시점**에서 설정한 이후에는 **변경이 불가능**하다. 하지만 **Replica의 개수는 언제든지 변경**할 수 있다.

### Replication

- 데이터를 복제하여 중복성을 확보하고, **고가용성 및 장애 대응**을 보장
- 동작 방식
  - Primary-Replica 관계: Primary Shard는 0개 이상의 Replica Shard를 가질 수 있음
  - **쓰기 연산**: Primary Shard에서 발생한 변경 사항이 **모든 Replica Shard에 복제**됨
  - **읽기 연산**: Primary와 Replica Shard가 함께 **검색 부하를 분산**하여 성능 향상
- 장점
  - **고가용성**: Primary Shard가 포함된 노드가 다운되면 **Replica Shard가 Primary로 승격**되어 데이터 접근 가능
  - **부하분산**: 검색 요청을 Primary 또는 Replica Shard로 분산 처리하여 성능 향상
  - **데이터 중복 저장**: 여러 노드에 데이터를 복사하여 장애 발생 시 데이터 손실 방지
- 고려 사항
  - **노드 개수**: **동일한 샤드의 Primary와 Replica를 같은 노드에 저장할 수 없으므로** 충분한 노드 필요
  - **네트워크 및 저장소 부담**: 복제본 유지로 인해 네트워크 트래픽 증가 및 저장 공간 추가 소모
  - **트레이드오프**: 복제본 수가 많을수록 데이터 안정성은 증가하지만, 디스크 및 네트워크 자원 소모도 커짐

### 클러스터 내부 핵심 구성요소

- **Routing Table (라우팅 테이블)**
  - 어떤 노드가 어떤 샤드를 가지고 있는지 관리
  - Coordinating Node가 클라이언트 요청을 적절한 샤드로 전달할 때 사용
- **Gateway (게이트웨이)**
  - 클러스터 상태와 데이터를 지속적으로 저장하여 노드 장애 발생 시 복구할 수 있도록 지원
- **Discovery Module (디스커버리 모듈)**
  - 새로운 노드가 기존 클러스터에 원활하게 합류하도록 관리하고, 노드 상태 변경을 추적

## 2.6 Elasticsearch 클러스터 운영

### 정적 제어(Static) vs 동적 제어(Dynamic)

| 구분 | 설정 방식 및 범위 | 반영 시점 | 주 용도 |
| --- | --- | --- | --- |
| **정적 제어 (Static)** | 설정 파일(`elasticsearch.yml`) 등 노드 단위 설정 | **Elasticsearch 재시작 후 반영** | 클러스터/노드 이름, 노드 역할(`node.roles`), 초기 마스터 선출, 보안 활성화 등 |
| **동적 제어 (Dynamic)** | 실행 중 **REST API**로 변경 (클러스터/인덱스 레벨) | **실시간 즉시 반영** | 운영 중 성능 튜닝, 장애 대응, 샤드 할당 제어 등 |

- **동적 샤드 할당 제어 (`cluster.routing.allocation.enable`)**
  - 마스터 노드가 각 샤드를 어떤 노드에 할당할지 결정하는 동적 설정
  - `all` (기본값): 모든 샤드 할당 허용
  - `primaries`: 프라이머리 샤드만 할당
  - `new_primaries`: 새로 생성된 프라이머리 샤드만 허용
  - `none`: 샤드 할당 비활성화

### 마스터 후보 노드(Master-eligible Node)와 Quorum 기반 선출

- **Master-eligible Node (마스터 후보 노드)**
  - 마스터 노드를 선출하는 투표에 참여하며, 자기 자신도 active master로 선출될 수 있는 노드
  - 기존 active master 장애 시 `master-eligible` 노드들의 투표(voting)를 통해 새 마스터 자동 선출
- **Voting-only Master-eligible Node**
  - 투표와 정족수(quorum)에는 참여하지만, **active master로 선출되지는 않는 노드**
- **Quorum (정족수) 기반 의사결정**
  - 분산 시스템에서 중요한 의사결정(마스터 선출, 클러스터 상태 확정)이 이루어지기 위해 필요한 최소 노드 수 (**투표 구성 노드의 과반수**)
  - 예: 3노드 구성에서 2대 이상 정상 → 과반 충족(클러스터 정상 동작) / 1대만 정상 → 과반 실패(클러스터 중단)

> **주의**: 운영 환경에서는 장애 허용을 위해 **3개 이상의 `master-eligible` 노드(홀수 구성)**를 권장한다(3개 기준 1개 노드 장애 허용). 짝수 개 구성 시 Elasticsearch가 하나를 투표 구성에서 자동 제외할 수 있으며, 투표 구성 노드의 절반 이상을 동시에 중단하지 않도록 주의해야 한다. `cluster.initial_master_nodes`는 클러스터 최초 부트스트랩 시에만 사용하고 정상 구성 후에는 제거한다.

### 데이터 티어링 (Data Tiering)

- **개념**: 데이터를 접근 빈도와 중요도에 따라 **Hot(핫) → Warm(웜) → Cold(콜드)** 등의 계층(Tier)으로 나누어 저장·관리하는 배포 전략
- **활용 이유**
  - **비용 절감**: 자주 쓰는 데이터는 고성능 SSD, 오래된 데이터는 HDD 또는 원격 저장소(S3 등)에서 관리
  - **성능 최적화**: 핫 데이터는 고성능 노드에서 빠르게 처리
  - **수명주기 자동화**: ILM 정책을 통해 오래된 데이터가 자동으로 적절한 티어로 이동
- **`_tier_preference` 동작 흐름**
  - 예: `index.routing.allocation.include._tier_preference: "data_cold,data_warm,data_hot"`
  - 왼쪽부터 순서대로 클러스터에 해당 티어 노드가 최소 1개 이상 존재하는지 확인하여 할당 (`data_cold` → `data_warm` → `data_hot`, 모두 없으면 할당 불가)

### 인덱스 별칭 (Index Alias)과 무중단 인덱스 교체

- **Index Alias (인덱스 엘리아스)**
  - 실제 인덱스 이름을 대신하는 가상의 이름 (`_alias` / `_aliases` API)
  - 여러 인덱스를 하나의 인덱스처럼 논리적으로 연결하여 사용 가능
  - 신규 인덱스에 데이터를 색인한 뒤 Alias를 전환하여 **다운타임 없이(무중단) 인덱스 교체** 가능
- **무중단 인덱스 교체 절차 (5단계)**
  1. 기존 서비스 Alias를 연결하지 않은 상태로 새 인덱스 생성 (예: `products_v2`)
  2. 기존 데이터를 새 인덱스로 이관하고 검색 결과 검증
  3. 이관 중 발생한 추가·변경 데이터를 반영하여 정합성 확보
  4. **하나의 `POST _aliases` 요청(원자적 처리)**으로 기존 인덱스 연결 제거(`remove`)와 새 인덱스 연결 추가(`add`)를 동시에 수행
  5. 애플리케이션은 동일한 Alias로 새 인덱스에 무중단 접근
- **통합 조회 및 쓰기 대상 지정 (`is_write_index`)**
  - 하나의 Alias에 기존 인덱스와 신규 인덱스를 함께 연결한 경우
  - **검색 요청**: 연결된 모든 인덱스를 대상으로 수행
  - **쓰기 요청**: `is_write_index: true`로 지정된 인덱스에서만 처리 (읽기 전용은 `is_write_index: false`)

### ILM (Index Lifecycle Management, 인덱스 생명주기 관리)

- **개념**: 로그처럼 인덱스가 계속 쌓이는 환경에서 인덱스의 **생성·보관·이동·삭제**를 자동화된 정책으로 관리하는 서비스
- **필요한 이유**: 운영 자동화, 오래된 데이터의 저비용 저장소 이동/삭제로 비용 절감, 최신/과거 데이터 분리로 성능 개선, 데이터 보관 기간 규제 대응
- **핵심 구성요소 3가지**
  1. **Alias (엘리아스)**: 다수의 인덱스를 대표하는 고정된 논리적 이름 (인덱스 이름이 바뀌어도 애플리케이션은 항상 Alias만 사용)
  2. **Rollover (롤오버)**: 인덱스 크기, 문서 수(`max_docs`), 경과 시간 등의 조건 충족 시 **새로운 쓰기 인덱스를 자동 생성**하고 Alias의 쓰기 대상(`is_write_index`)을 새 인덱스로 전환 (기존 인덱스는 읽기/검색 대상으로 유지). 대상은 Index Alias 또는 Data Stream
  3. **Index Template (인덱스 템플릿)**: 특정 이름 패턴(예: `demo-ilm-*`)으로 생성되는 인덱스에 `settings`, `mappings`, `alias`, ILM 정책을 자동 적용

## 2.7 Mapping (매핑)

### Mapping 기본 개념

- **Mapping**: RDBMS의 **스키마(Schema)**와 유사한 개념으로, 문서(Document)의 **필드 데이터 타입과 색인 속성**을 정의
- **Dynamic Mapping (동적 매핑)**
  - 매핑을 명시하지 않아도 문서 색인 시 Elasticsearch가 필드명과 데이터 타입을 자동으로 추론하여 생성
  - 편리하지만 잘못된 데이터 타입이 할당되어 검색 오류가 발생할 가능성 존재
- **Explicit Mapping (정적/명시적 매핑)**
  - 인덱스 생성 시점에 필드 타입을 사전에 명확하게 정의
  - 검색 성능 최적화 및 불필요한 리소스 낭비 방지

> **주의 (Explicit Mapping)**: 한 번 설정된 매핑의 기존 필드 타입은 변경이 제한된다. 필드 타입을 변경하려면 새 인덱스를 생성하고 데이터를 다시 색인(Reindexing)해야 한다.

### `dynamic` 파라미터 옵션

| 옵션값 | 동작 설명 |
| --- | --- |
| **`true`** (기본값) | 새로운 필드가 자동으로 매핑에 추가됨 |
| **`runtime`** | 새로운 필드는 색인되지 않고 **쿼리 시 로드**(런타임 필드) |
| **`false`** | 새로운 필드는 무시됨 (매핑/색인에 추가되지 않음) |
| **`strict`** | 새로운 필드 추가 시 **오류(예외) 발생** |

### Elasticsearch 필드 데이터 타입

- **전체 분류**
  - **지형 데이터 타입 (Geo)**: `geo_point`, `geo_shape`
  - **계층 구조 데이터 타입 (Hierarchical)**: `object`, `nested`
  - **일반 데이터 타입**: 문자열(`keyword`, `text`), `date`, `long`, `double`, `integer`, `boolean` 등

| 구분 | `text` | `keyword` |
| --- | --- | --- |
| **분석기(Analyzer) 적용** | **적용함** (토큰으로 분리) | **적용 안 함** (데이터 변형 없이 그대로 저장) |
| **검색 방식** | 전문 검색(Full-Text Search), 토큰 단위 부분 검색, 연관성 점수 기반 | **정확한 일치(Exact Match)** 검색 (공백·대소문자 구분) |
| **주 용도** | 본문, 설명, 제목 등 자연어 검색 | **정렬(Sorting), 집계(Aggregation), 필터링(Filtering)** (태그, 카테고리, 브랜드, ID, 상태 코드 등) |

- **Keyword 계열 세부 타입**
  - `keyword`: 변형 없이 저장, 정확 일치·집계·정렬·필터링 최적화
  - `constant_keyword`: 모든 문서가 동일한 고정 상수 값을 가질 때 사용. 색인 크기를 줄이고 쿼리 속도 향상 (수정 불가)
  - `wildcard`: 와일드카드(`*`, `?`) 및 정규식(`regexp`) 패턴 검색에 최적화. 로그 메시지처럼 구조화되지 않은 긴 문자열 패턴 검색에 유용
- **Text 계열 세부 타입**
  - `text`: 분석기로 토큰화하여 전문 검색 및 연관성 기반 검색 수행
  - `match_only_text`: `keyword`와 `text`의 중간 단계. 주로 **로그 분석**에 사용하며 전체 텍스트 쿼리는 가능하지만 **연관성 점수(`_score`)를 매기지 않아 저장 공간 절약** (정렬/집계가 불필요할 때 적합)
  - `search_as_you_type`: **자동 완성(Autocomplete)** 검색 지원 타입. 내부적으로 shingle 및 prefix용 subfield를 활용해 점진적 prefix 검색을 쉽게 구성 (임의 중간 문자열 검색에는 `n-gram` 등 별도 설계 필요)

## 2.8 Index 구조와 정렬·집계 원리

### Forward Index vs Inverted Index

| 구분 | Forward Index (정방향 인덱스) | Inverted Index (역방향 인덱스) |
| --- | --- | --- |
| **구축 기준** | **문서 중심**으로 구축 | **단어(Term) 중심**으로 구축 |
| **저장 방식** | 각 문서가 포함하는 단어 목록 저장 (`문서 1 -> [단어A, 단어B]`) | 각 단어가 포함된 문서 목록 저장 (`단어A -> [문서 1, 문서 2]`) |
| **특징** | 구축이 단순하지만 검색 시 모든 문서를 순회해야 해 **검색 속도 느림** | **Elasticsearch 기본 방식**. 특정 단어가 포함된 문서를 매우 빠르게 검색 가능 |

### `fielddata` vs `doc_values` & Multi-fields

- **`fielddata`**
  - `text` 필드를 정렬이나 집계(Aggregation)에 사용할 때 데이터를 **메모리(힙)에 로드**하는 방식 (`"fielddata": true`)
  - 메모리 사용량이 급증할 수 있어 정렬/집계에는 **`keyword` 타입 사용을 권장**
- **`doc_values`**
  - 역색인 환경에서 정렬·집계 시 Forward Index 역할을 수행하기 위한 **디스크 기반 컬럼 저장 구조**
  - 메모리 사용량을 줄이며, 기본적으로 **비텍스트(non-text) 필드(`keyword`, 숫자, 날짜 등)에서 자동 활성화**됨
- **Multi-fields 패턴**
  - 하나의 필드에 `text` 타입과 하위 `fields.keyword` 타입을 함께 정의
  - 전문 검색은 `text` 필드로, 정렬·집계·정확 일치 검색은 `.keyword`(`doc_values` 활용)로 동시에 처리

## 2.9 Analyzer (분석기)

### Analyzer 기본 개념

- **정의**: 문서를 색인하고 검색할 때 텍스트를 **토큰(Token)**으로 변환하여 처리하는 구성요소. **Analyzer를 거친 토큰들만 검색 가능**
- **주의사항**: 어떤 Analyzer를 어떤 순서로 구성하는지에 따라 검색 결과가 달라지며, 분석 과정이 너무 복잡하면 **색인 성능 저하**
- **색인 시 `analyzer` vs 검색 시 `search_analyzer`**
  - 일반적으로는 색인과 검색 시 **동일한 `tokenizer`**를 사용하는 것이 권장됨
  - 검색어 불용어 필터링이나 동의어/맞춤법 교정이 필요한 경우 색인 시와 검색 시 분석기를 다르게 설정 가능

### Analyzer 파이프라인 3단계

- 처리 순서: **`Character Filter` → `Tokenizer` → `Token Filter`**

| 단계 | 개수 제한 | 역할 | 주요 예시 |
| --- | --- | --- | --- |
| **1. Character Filter (문자 필터)** | **0개 이상** (복수 가능) | 원본 텍스트를 **전처리** (특정 문자/패턴 변환·제거) | `html_strip`(HTML 태그 제거), `mapping`(문자열 치환), `pattern_replace`(정규식 치환) |
| **2. Tokenizer (토크나이저)** | **반드시 1개만** 사용 | 정제된 텍스트를 규칙에 따라 **토큰(단어)으로 분리** | `whitespace`(공백 기준), `standard`(일반 텍스트), `ngram`(부분 문자열 분리) |
| **3. Token Filter (토큰 필터)** | **0개 이상** (복수 가능) | 분리된 토큰을 **추가·수정·삭제** | `lowercase`(소문자화), `stop`(불용어 제거), `synonym`(동의어 처리) |

- **`_analyze` API**: 텍스트를 지정한 Analyzer로 테스트하는 API
  - 주요 출력 필드: `token`(분리된 단어), `start_offset`/`end_offset`(원본 내 위치), `type`(토큰 유형), `position`(토큰 순서, 0부터 시작)
- **Custom Analyzer**: `char_filter`, `tokenizer`(1개), `filter`를 원하는 대로 조합하여 사용자 정의 분석기 생성 (`"type": "custom"`)

### 한국어 형태소 분석기 — Nori Analyzer

- **특징**: 한국어의 복잡한 문장 구조와 복합명사 분석을 위한 **형태소 기반 분석기**. 기본 패키지가 아니므로 별도 플러그인(`analysis-nori`) 설치 필요
- **Nori 구성요소**
  - **Tokenizer**: `nori_tokenizer` — 형태소 분석을 수행하여 토큰 분리
  - **Token Filters**
    - `nori_part_of_speech`: 품사(POS) 기반 필터링 (`stoptags`로 조사·어미·기호 등 불필요한 품사 제거)
    - `nori_readingform`: 한자를 한글 발음으로 변환
    - `nori_number`: 한글 숫자를 표준화 (예: `"일"` → `"1"`)
- **`nori_tokenizer` 주요 옵션**
  - `decompound_mode`: 복합명사 분해 방식 (`mixed`: 원형 + 분해 단어 모두 유지 / `discard`: 분해된 형태만 유지 / `none`: 분해 안 함)
  - `discard_punctuation`: 구두점 제거 여부 (기본 `true`)
  - `user_dictionary`: 사용자 정의 사전 경로 지정 (복합명사/고유명사 분리 형태를 강제 지정)

### 동의어(Synonym) 및 불용어(Stopword) 처리

| 구분 | 색인 시 동의어 (`analyzer`) | 검색 시 동의어 (`search_analyzer`) |
| --- | --- | --- |
| **방식** | 색인 시점에 동의어를 확장하여 저장 | 검색 시점에 동의어를 확장하여 질의 |
| **장점** | 검색 시 추가 처리가 없어 검색 속도 빠름 | **재색인 없이** 동의어 규칙 변경 가능 |
| **단점 / 주의** | 색인 크기 증가, 동의어 추가 시 **전체 데이터 재색인(Reindexing) 필요** | 검색 시 추가 비용 발생, 파일 기반 사전 변경 시 **`_reload_search_analyzers` 실행 및 요청 캐시 정리(`_cache/clear?request=true`) 필요** |

- **동의어 사전 문법**
  - **동등 관계 (`A, B`)**: A와 B를 같은 의미로 양방향 확장 (예: `notebook, laptop`)
  - **치환 관계 (`A => B`)**: A를 대표 표현 B로 단방향 치환 (예: `notebook => laptop`)
- **불용어(Stopword) 처리**: `stop` 타입 토큰 필터와 `stopwords_path`를 통해 의미 없는 단어(예: `"the"`, `"is"`)를 색인 또는 검색 과정에서 제외

## 2.10 Elasticsearch 검색 (Search)

### 검색 동작 원리 (분산 검색 흐름)

1. 클라이언트가 클러스터 내 아무 노드에 검색 요청(`GET`) 전송
2. 요청을 받은 노드가 **Coordinating Node**로 동작
3. 쿼리를 모든 관련 **Shard (Primary 또는 Replica 중 하나)**에 병렬 전달
4. 각 샤드별로 검색 실행 후 결과를 Coordinating Node에 반환
5. Coordinating Node가 결과를 취합(Merge)·정렬(Sort)하고 실제 문서를 Fetch하여 클라이언트에 최종 응답

### URI 검색 (URI Query String Search)

- URL에 `key=value` 형식으로 검색 조건을 전달하는 단순한 검색 방식 (복잡한 쿼리 수행에 한계)
- **주요 검색 파라미터**: `q`(쿼리 문자열), `df`(기본 검색 필드), `analyzer`(적용할 분석기), `analyze_wildcard`(와일드카드 분석 여부, 기본 `false`), `default_operator`(기본 논리 연산자, 기본 `OR`)
- **결과 조정 파라미터**: `_source`(본문 표시 여부, 기본 `true`), `sort`(정렬 기준), `from`(시작 위치, 기본 `0`), `size`(반환 문서 수, 기본 `10`)

### Query DSL 개요 및 Query Context vs Filter Context

- **Query DSL**: HTTP Request Body에 **JSON 기반**으로 작성하는 Elasticsearch의 질의 언어

| 구분 | Query Context | Filter Context |
| --- | --- | --- |
| **역할** | 검색어와 문서 간 유사도 점수(`_score`)로 관련도 평가 | 조건 일치 여부(True/False)만 판단 |
| **`_score` 계산** | **계산함** (기본 BM25 알고리즘) | **계산하지 않음** |
| **캐싱 / 성능** | 캐싱되지 않음 | **캐싱 가능하여 성능 최적화에 유리** |

- **Query DSL 주요 최상위 필드**: `size`(반환 수, 기본 10), `from`(시작점, 기본 0), `timeout`(제한 시간), `_source`(반환 필드 지정), `query`(검색 조건), `aggs`(집계), `sort`(정렬 기준)
- **응답 결과 구조**: `took`(소요 시간 ms), `_shards`(`total`/`successful`/`failed`), `hits`(`total`, `max_score`, `hits` 문서 목록)
- **정렬 / 페이징 / 다중 인덱스**
  - **정렬**: 기본은 `_score`(BM25) 내림차순. 특정 필드(`price`, `date` 등)로 정렬하면 `_score`와 `max_score`는 `null`로 반환됨
  - **페이징**: `from`(오프셋) + `size`(가져올 개수) 조합
  - **다중 인덱스 검색**: 쉼표로 여러 인덱스 동시 검색 (예: `GET products,services/_search`). 날짜별 로그 인덱스 분리 시 검색 범위 최소화 및 샤드 관리에 유용

### Term-level Query (구조화 데이터 · 정확 일치 검색)

- 분석기(Analyzer)를 거치지 않은 **정확한 term 값** 검색 (`keyword`, `numeric`, `date`, `boolean` 필드에 적합)
- 정확한 조건 필터링은 **`bool.filter` (Filter Context)**에서 사용하는 것이 일반적

| 쿼리 | 설명 | SQL 비유 |
| --- | --- | --- |
| **`term`** | 단일 값 정확 일치 검색 (`text` 필드보다 `keyword`에 적합) | `=` |
| **`terms`** | 배열 내 여러 값 중 하나와 정확히 일치하는 문서 검색 | `IN` |
| **`range`** | 숫자·날짜 등의 범위 검색 (`gt`: `>`, `gte`: `>=`, `lt`: `<`, `lte`: `<=`) | `>`, `>=`, `<`, `<=` |

### Full-text Query (전문 검색) 및 기타 쿼리

- **`match`**: 가장 기본적인 전문 검색. 검색어에 **Analyzer를 적용**해 토큰 단위로 검색 (`operator`: `"AND"` 또는 `"OR"` 지정 가능). 임의의 substring 검색이 아닌 **토큰 기반 검색**임에 주의
- **`match_phrase`**: **단어 순서**를 유지한 구문(phrase) 검색
- **`match_phrase_prefix`**: 단어 순서를 유지하되 **마지막 term을 접두어(prefix)**로 처리 (자동완성 형태에 활용, 넓은 prefix 확장은 성능 비용 주의)
- **`multi_match`**: 여러 필드를 동시에 검색 (`type` 옵션으로 점수 계산 방식 제어)

| `multi_match` `type` | 동작 방식 | 특징 / 활용 |
| --- | --- | --- |
| **`best_fields`** | 여러 필드 중 하나라도 일치하면 반환, **`_score`가 가장 높은 필드** 기준 점수 결정 | 기본적인 다중 필드 검색 |
| **`most_fields`** | 여러 필드에서 일치하는 **모든 항목의 점수를 합산** | 여러 필드에서 발견될수록 점수 증가 |
| **`cross_fields`** | 여러 필드를 **하나의 가상 필드**처럼 보고 검색 | 검색어의 각 토큰이 서로 다른 필드에 나뉘어 있어도 매칭 가능 (이름, 주소 등) |

- **`query_string`**: Lucene Query Syntax로 `AND`/`OR`/범위/와일드카드/정규식 복합 쿼리 지원. 사용자 입력을 그대로 넣으면 구문 오류 위험이 있어 사용자 검색창에는 **`simple_query_string`** 고려
- **`exists`**: 특정 필드가 존재하는 문서만 검색

### Compound Query — Boolean Query (`bool`)

- `must`, `must_not`, `should`, `filter`를 조합해 복합 검색 조건 구성

| 절 (Clause) | 논리 의미 | 설명 | `_score` 영향 |
| --- | --- | --- | --- |
| **`must`** | AND | 모든 조건을 만족해야 함 | **참여 (계산함)** |
| **`must_not`** | NOT | 해당 조건을 포함하지 않아야 함 | 미참여 (`0`) |
| **`should`** | OR | 하나라도 만족하면 매칭 (점수 가산) | **참여 (가산)** |
| **`filter`** | AND (필터) | 조건 일치 여부만 빠르게 판단 (캐싱 활용) | **미참여 (미계산)** |

### Nested Query vs Object Query

- **평탄화(Flattening) 문제**: Elasticsearch는 기본적으로 JSON 객체 배열을 **평탄화**하여 저장하므로, 일반 Object Query로 조회하면 **서로 다른 배열 요소의 값이 교차 결합되어 의도치 않게 매칭**될 수 있음
- **Nested Query**: 같은 배열 요소(객체) 내부의 필드 간 관계를 정확히 유지하려면 매핑 시 `"type": "nested"`로 선언하고 **`nested` 쿼리(`path` + 내부 `query`)**를 사용해야 함 (참고: `nested`로 매핑된 필드에 일반 Object Query를 보내면 결과 `0`건 반환)

## 2.11 Aggregation (집계)

- **개념**: 검색 조건에 맞는 분산 문서들을 모아 통계·분석을 수행하는 기능 (SQL의 `GROUP BY`, `COUNT`, `SUM`, `AVG` 역할)
- **팁**: `"size": 0`을 설정하면 개별 문서(`hits`)는 반환하지 않고 **집계 결과(`aggregations`)만** 효율적으로 조회 가능
- **집계와 필터 결합**: `query`와 `aggs`를 함께 작성하면 특정 검색/필터 조건에 해당하는 문서만 대상으로 집계 수행

### Metric Aggregations (메트릭 집계)

- 개별 필드의 **통계 값** 계산
- 주요 연산: `sum`, `avg`, `min`, `max`, **`stats`** (`count`, `min`, `max`, `avg`, `sum`을 한 번에 모두 반환)

### Bucket Aggregations (버킷 집계)

- 특정 조건에 따라 데이터를 **그룹화** (SQL의 `GROUP BY`와 유사)
- 주의: `aggs` 아래 지정하는 이름(예: `"by_brand"`)은 집계 결과를 식별하는 **사용자 지정 이름**이며 인덱스 필드명이 아님

| Bucket Aggregation 유형 | 설명 |
| --- | --- |
| **`terms`** | 특정 필드 값별로 그룹화 (`GROUP BY` 역할) |
| **`range`** | 지정한 숫자 범위 구간별로 그룹화 |
| **`histogram`** | 고정된 숫자 간격(예: 100 단위)으로 그룹화 |
| **`date_histogram`** | 날짜/시간 단위(예: 월별, 일별)로 그룹화 |



