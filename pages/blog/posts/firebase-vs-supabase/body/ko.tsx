import React from 'react';

import { Ext, PostLink, SRC } from '../sources';

// Korean, the original of this post. The other body/<locale>.tsx say the same, with the same sections, anchors and
// tables (the translations leave out the sentence on the Seoul region): change all nine together. The numbers were
// checked on 2026-11-11; their sources are in ../sources.tsx.
//
// The popularity table: the 2026 Stack Overflow survey, as a share of all respondents. It holds one question per
// column, databases (n=12,061) and cloud development (n=10,889). npm is the monthly total from api.npmjs.org.
// supabase-js is used in clients and on servers alike, so Firebase adds up firebase and firebase-admin: 15.80M + 12.44M
// = 28.24M in 2025-11, 47.51M + 44.89M = 92.40M in 2026-10. supabase-js went from 25.79M to 162.42M, in 2026-10 1.76
// times the Firebase total (the "1.8 times" in the summary). Over the same time react went from 214.02M to 848.68M
// (about 4 times).
//
// The price tables: Firestore Standard in us-central1 (reads $0.03 and writes $0.09 per 100,000, storage $0.15/GiB,
// egress $0.12/GiB after 10 GiB free) and Supabase Pro ($25, $10 of compute credit, disk $0.125/GB past the 8 GB
// included, egress $0.09/GB past the 250 GB included). A month is 30 days.
// - Growing: Firebase 585×0.03 + 144×0.09 + 19×0.15 + 190×0.12 = $56.16. On Supabase, 20 GB of data grows the disk to
//   27 GB (by 50% each time it is 90% full): 19 GB×0.125 = $2.38. Small $25+$15−$10+$2.38 = $32.38, Medium
//   $25+$60−$10+$2.38 = $77.38.
// - Read-heavy: Firebase 2,985×0.03 + 144×0.09 + 19×0.15 + 990×0.12 = $224.16. Supabase egress 750 GB×0.09 = $67.50,
//   Medium $144.88, Large $25+$110−$10+$2.38+$67.50 = $194.88.
// - Sign-in only, 500,000 MAU: Supabase (500,000−100,000)×0.00325 = $1,300. Identity Platform 50,000 to 100,000 at
//   0.0055 + 100,000 to 500,000 at 0.0046 = $2,115 (Tier 1 sign-in only; SAML and OIDC users are priced apart).

export default function Body() {
  return (
    <>
      <p className="lead">
        2027년을 앞둔 2026년 11월 현재, 새로 시작하는 웹·AI 프로젝트의 기본값은 Supabase입니다. 개발자 설문의
        데이터베이스 순위, npm 다운로드, AI 앱 빌더의 기본 백엔드가 모두 Supabase를 가리킵니다. 그래도 Firebase는 꽤
        괜찮습니다. 약점으로 꼽히던 SQL과 검색도 2025~2026년에 SQL Connect와 Firestore Enterprise 에디션으로 생겼고,
        모바일 앱과 작은 프로젝트에는 여전히 더 잘 맞습니다.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">요약</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>새 프로젝트의 대세는 Supabase입니다.</strong> Stack Overflow 2026 설문의 데이터베이스 순위에서
            7.7%로 Firestore(4.8%)를 앞섰고, npm 다운로드는 1년 새 Firebase를 앞질러 1.8배가 됐습니다.{' '}
            <a className="underline underline-offset-2" href="#popular">근거</a>
          </li>
          <li>
            <strong>플랫폼 전체로는 아직 Firebase가 큽니다.</strong> 같은 설문의 클라우드 개발 항목은 11.1% 대 6.9%이고,
            Google Play 안드로이드 앱의 77%에 Firebase SDK가 들어 있습니다.{' '}
            <a className="underline underline-offset-2" href="#installed">근거</a>
          </li>
          <li>
            <strong>그래도 Firebase는 꽤 괜찮습니다.</strong> SQL(SQL Connect)과 검색·조인(Firestore Enterprise)이
            생겼고, 푸시·크래시 리포트·분석·오프라인 동기화는 Supabase에 없는 묶음입니다. 작은 프로젝트는 멈추지 않는
            무료 플랜으로 오래 갑니다. <a className="underline underline-offset-2" href="#firebase">괜찮은 이유</a>
          </li>
          <li>
            <strong>요금은 규모에 따라 갈립니다.</strong> 작은 앱은 Firebase가 거의 $0이고, 읽기가 많아지면 Supabase가
            쌉니다. <a className="underline underline-offset-2" href="#pricing">계산</a>
          </li>
          <li>
            <strong>관계형 데이터, 이식성, 요금 상한은 Supabase가 낫습니다.</strong>{' '}
            <a className="underline underline-offset-2" href="#choose">언제 무엇을</a>
          </li>
        </ul>
      </div>

      <h2 id="popular">대세는 Supabase입니다</h2>

      <p>새 프로젝트에서 무엇을 고르는지 보여 주는 지표는 대부분 Supabase 쪽입니다.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>지표</th>
              <th>Supabase</th>
              <th>Firebase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <Ext href={SRC.soDatabases}>Stack Overflow 2026</Ext>: 지난 1년 많이 쓴 데이터베이스
              </th>
              <td className="tabular-nums">7.7%</td>
              <td className="tabular-nums">Firestore 4.8%, Realtime Database 4.2%</td>
            </tr>
            <tr>
              <th scope="row">같은 문항, 경력 1~5년 개발자</th>
              <td className="tabular-nums">12.4%</td>
              <td className="tabular-nums">Firestore 6.8%</td>
            </tr>
            <tr>
              <th scope="row">같은 문항, 써 본 사람 중 계속 쓰고 싶은 비율</th>
              <td className="tabular-nums">41.3%</td>
              <td className="tabular-nums">Firestore 34.0%, Realtime Database 38.7%</td>
            </tr>
            <tr>
              <th scope="row">같은 문항, 내년에 쓰고 싶은 비율</th>
              <td className="tabular-nums">5.8%</td>
              <td className="tabular-nums">Firestore 2.8%, Realtime Database 3.0%</td>
            </tr>
            <tr>
              <th scope="row">npm 월 다운로드, 클라이언트·서버 SDK 합계(2025년 11월 → 2026년 10월)</th>
              <td className="tabular-nums">2,579만 → 1억 6,242만</td>
              <td className="tabular-nums">2,824만 → 9,240만</td>
            </tr>
            <tr>
              <th scope="row">회사가 밝힌 규모</th>
              <td>
                개발자 1,000만 명 가까이, 새 데이터베이스의 60% 이상을 AI 도구가 만듦, 투자 전 기업가치 100억
                달러(2026년 6월)
              </td>
              <td>2021년 「매달 300만 개 앱」 이후 발표 없음</td>
            </tr>
            <tr>
              <th scope="row">AI 앱 빌더</th>
              <td>Lovable과 Bolt의 기본 백엔드가 Supabase 기반, v0의 연동 목록에도 있음</td>
              <td>Google AI Studio가 Firestore와 Auth를 붙여 줌(2026년 3월). Lovable·Bolt·v0에는 데이터베이스 연동 없음</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="installed">플랫폼 전체로는 아직 Firebase가 큽니다</h3>

      <p>데이터베이스만이 아니라 인증, 푸시, 호스팅까지 묶은 플랫폼으로 물으면 Firebase를 쓰는 사람이 더 많습니다.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>지표</th>
              <th>Supabase</th>
              <th>Firebase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <Ext href={SRC.soCloud}>Stack Overflow 2026</Ext>: 지난 1년 많이 쓴 클라우드 개발 도구
              </th>
              <td className="tabular-nums">6.9%</td>
              <td className="tabular-nums">11.1%</td>
            </tr>
            <tr>
              <th scope="row">같은 문항, 써 본 사람 중 계속 쓰고 싶은 비율</th>
              <td className="tabular-nums">45.2%</td>
              <td className="tabular-nums">38.6%</td>
            </tr>
            <tr>
              <th scope="row">같은 문항, 내년에 쓰고 싶은 비율</th>
              <td className="tabular-nums">5.4%</td>
              <td className="tabular-nums">6.3%</td>
            </tr>
            <tr>
              <th scope="row">Google Play 안드로이드 앱 중 SDK가 든 비율(AppBrain)</th>
              <td>집계 없음</td>
              <td className="tabular-nums">76.7%</td>
            </tr>
            <tr>
              <th scope="row">Flutter 패키지 30일 다운로드(pub.dev)</th>
              <td className="tabular-nums">131만(supabase_flutter)</td>
              <td className="tabular-nums">590만(공통 패키지 firebase_core). Firestore만은 165만</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        숫자는 걸러서 보세요. npm은 같은 기간 react도 약 4배가 될 만큼 전체가 부풀었습니다(CI와 AI 에이전트 설치로
        보입니다). Supabase 데이터베이스 상당수는 Lovable 같은 빌더가 사용자 대신 만든 것이고, AppBrain은 Firebase SDK가
        하나라도 든 앱을 세므로 Firestore를 쓰는 비율이 아닙니다. 2026년 설문의 데이터베이스 문항 응답자(12,061명)는
        2025년의 절반이 안 됩니다. 그래도 방향은 분명합니다. 새 웹·AI 프로젝트는 Supabase를 먼저 떠올리고, 이미 돌고
        있는 앱, 특히 모바일 앱은 Firebase 위에 더 많습니다.
      </p>

      <h2 id="firebase">그래도 Firebase가 꽤 괜찮은 이유</h2>

      <h3 id="caught-up">1. 약점으로 꼽히던 것들이 메워졌습니다</h3>

      <p>비교 글에 자주 나오는 Firebase의 약점 상당수는 2026년 11월 기준으로 맞지 않습니다.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>흔히 하는 말</th>
              <th>지금</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Firebase에는 SQL이 없다</th>
              <td>
                <Ext href={SRC.sqlConnect}>SQL Connect</Ext>(옛 Data Connect)가 관리형 PostgreSQL(Cloud SQL)을 붙여
                줍니다. 2026년 4월 이름을 바꾸며 SQL 직접 작성, 실시간 갱신, 오프라인 캐시가 더해졌습니다. 카드 없이
                90일 써 볼 수 있고, 그다음은 월 $9.37부터입니다.
              </td>
            </tr>
            <tr>
              <th scope="row">Firestore는 검색과 조인이 안 된다</th>
              <td>
                Enterprise 에디션의 <Ext href={SRC.pipelines}>Pipeline 쿼리</Ext>로 서브쿼리 조인(2026년 4월),
                텍스트·지리 검색과 조건부 일괄 수정·삭제(2026년 10월)가 정식 버전이 됐습니다.
              </td>
            </tr>
            <tr>
              <th scope="row">집계가 안 된다</th>
              <td>
                <Ext href={SRC.aggregation}>count, sum, average</Ext>는 Standard에서도 되고, 그룹별 집계는 Enterprise
                Pipeline에서 됩니다.
              </td>
            </tr>
            <tr>
              <th scope="row">벡터 검색은 pgvector뿐이다</th>
              <td>
                Firestore <Ext href={SRC.vectorSearch}>벡터(KNN) 검색</Ext>은 2024년 9월부터 정식 기능입니다.
              </td>
            </tr>
            <tr>
              <th scope="row">Firestore 전용 API에 묶인다</th>
              <td>
                <Ext href={SRC.mongoCompat}>MongoDB 호환 모드</Ext>(2025년 8월 정식)로 만든 Enterprise 데이터베이스는
                MongoDB 드라이버와 도구로 다룹니다. 기존 Firestore 앱에 붙는 기능은 아닙니다.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        다만 Pipeline 쿼리는 실시간 리스너와 오프라인을 지원하지 않고, Enterprise 에디션에서만 됩니다. 에디션은 나중에
        바꿀 수 없으니 새 데이터베이스라면{' '}
        <PostLink slug="firestore-enterprise-vs-standard">Firestore Enterprise vs Standard</PostLink> 글을 먼저 보세요.
      </p>

      <h3 id="mobile">2. 모바일 앱에 필요한 것이 한 묶음입니다</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>필요한 것</th>
              <th>Firebase</th>
              <th>Supabase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">푸시 알림</th>
              <td>Cloud Messaging(FCM), 무료</td>
              <td>
                없음. <Ext href={SRC.supabasePush}>공식 가이드</Ext>도 FCM이나 Expo로 보냄
              </td>
            </tr>
            <tr>
              <th scope="row">크래시 리포트</th>
              <td>Crashlytics, 모바일은 무료</td>
              <td>없음</td>
            </tr>
            <tr>
              <th scope="row">앱 분석, A/B 테스트</th>
              <td>Analytics, A/B Testing, 무료</td>
              <td>없음</td>
            </tr>
            <tr>
              <th scope="row">원격 설정</th>
              <td>
                Remote Config, 하루 10만 fetch까지 무료(
                <PostLink slug="firebase-remote-config-pricing">요금</PostLink>)
              </td>
              <td>없음</td>
            </tr>
            <tr>
              <th scope="row">테스트 빌드 배포</th>
              <td>App Distribution, 무료</td>
              <td>없음</td>
            </tr>
            <tr>
              <th scope="row">오프라인 동기화</th>
              <td>
                Firestore SDK에 <Ext href={SRC.offline}>내장</Ext>(Android·Apple은 기본으로 켜짐)
              </td>
              <td>
                없음. <Ext href={SRC.supabaseOffline}>PowerSync</Ext> 같은 파트너 도구를 붙임
              </td>
            </tr>
            <tr>
              <th scope="row">공식 클라이언트 SDK</th>
              <td>Web, Android, Apple, Flutter, Unity, C++</td>
              <td>JavaScript, Flutter, Swift, Python(베타), C#. Kotlin은 커뮤니티 관리</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Supabase로 백엔드를 짜도 푸시는 공식 가이드대로 FCM이나 Expo를 거치고, 크래시 리포트와 앱 분석은 Firebase든
        다른 서비스든 따로 붙여야 합니다. Supabase도 <Ext href={SRC.supabaseVsFirebase}>자사 비교 페이지</Ext>에서
        Firebase의 오프라인 지원과 SDK 성숙도를 인정합니다.
      </p>

      <h3 id="free">3. 작은 프로젝트는 무료로 오래 갑니다</h3>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Firebase(Spark)</th>
              <th>Supabase(Free)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">안 쓰면 멈추나</th>
              <td>멈추지 않음</td>
              <td>
                7일 동안 활동이 적으면 <Ext href={SRC.supabasePausing}>일시 중지</Ext>
              </td>
            </tr>
            <tr>
              <th scope="row">무료 프로젝트</th>
              <td>
                계정당 <Ext href={SRC.projectQuota}>보통 5~10개</Ext>, 각자 무료 사용량
              </td>
              <td>활성 2개</td>
            </tr>
            <tr>
              <th scope="row">데이터베이스</th>
              <td>Firestore(Standard) 1GiB, 하루 읽기 5만·쓰기 2만</td>
              <td>Postgres 500MB</td>
            </tr>
            <tr>
              <th scope="row">인증</th>
              <td>
                전화 인증 외 대부분이 <Ext href={SRC.noCostProducts}>사용자 수와 관계없이 무료</Ext>. MFA·SAML은
                Identity Platform이 필요하고 Spark에서는 <Ext href={SRC.authLimits}>하루 3,000명</Ext> 한도
              </td>
              <td>
                5만 MAU, <Ext href={SRC.supabaseTotp}>TOTP MFA</Ext> 포함. 기본 메일은 팀원에게만{' '}
                <Ext href={SRC.supabaseSmtp}>시간당 2통</Ext>이라 외부 SMTP 필요
              </td>
            </tr>
            <tr>
              <th scope="row">파일 저장소</th>
              <td>
                없음(<Ext href={SRC.storageOnBlaze}>2026년 2월부터</Ext> Blaze 필요)
              </td>
              <td>1GB</td>
            </tr>
            <tr>
              <th scope="row">서버 함수</th>
              <td>없음(Blaze 필요)</td>
              <td>월 50만 회</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        파일 저장소나 함수가 필요해 Blaze로 올려도 월 기본료는 없고 무료 사용량도 그대로입니다. 다만 결제 계정을
        연결해야 하고, Firestore에는 넘으면 멈추는 상한이 없습니다. Supabase의 유료 플랜(Pro)은 월 $25부터입니다.
      </p>

      <h2 id="supabase">Supabase가 확실히 나은 곳</h2>

      <ul>
        <li>
          <strong>관계형 데이터.</strong> 진짜 Postgres라 외래 키 제약, SQL 조인과{' '}
          <Ext href={SRC.supabaseExtensions}>50개가 넘는 확장</Ext>(pgvector 포함)을 한 데이터베이스에서 씁니다.
          Firebase에서는 SQL Connect를 따로 붙여야 하고, 그러면 데이터가 Firestore와 Postgres로 나뉩니다.
        </li>
        <li>
          <strong>떠나기 쉽습니다.</strong> 플랫폼이 오픈소스(Apache-2.0)라 Docker로{' '}
          <Ext href={SRC.selfHosting}>직접 띄울 수 있고</Ext>, 데이터는 표준 Postgres 그대로 가져갑니다. Firebase는
          직접 호스팅할 수 없고(<Ext href={SRC.emulator}>에뮬레이터</Ext>는 운영용이 아닙니다), Firestore{' '}
          <Ext href={SRC.firestoreExport}>관리형 내보내기</Ext>는 Blaze에서만 되며 JSON이 아닌 LevelDB 형식으로
          나옵니다.
        </li>
        <li>
          <strong>요금에 상한을 걸 수 있습니다.</strong> Pro 플랜은{' '}
          <Ext href={SRC.supabaseSpendCap}>지출 한도(spend cap)</Ext>가 기본으로 켜져 있어 포함량을 넘는 사용을
          막습니다. 다만 디스크 사용량이 약 7GB(8GB의 90%)를 넘으면{' '}
          <Ext href={SRC.supabaseDiskSize}>이 한도를 꺼야</Ext> 디스크가 늘어납니다. Firebase의 예산 알림은 Firestore를
          멈추지 않고, 2026년에 생긴 <Ext href={SRC.firebaseSpendCaps}>지출 한도</Ext>도 Cloud Functions, App Hosting,
          AI Logic 같은 일부 서비스에만 걸립니다.
        </li>
        <li>
          <strong>AI 빌더와 Postgres 도구가 그대로 붙습니다.</strong> Lovable·Bolt의 기본값이고, PR마다 데이터베이스를
          따로 띄우는 <Ext href={SRC.branching}>브랜칭</Ext>과 Postgres용 ORM·마이그레이션 도구를 그대로 씁니다.
        </li>
      </ul>

      <h2 id="pricing">요금: 작으면 Firebase, 읽기가 많아지면 Supabase</h2>

      <p>
        계산 방식이 다릅니다. Firebase는 문서를 읽고 쓸 때마다 돈을 내고, Supabase는 월 $25(Pro)에 프로젝트마다 고르는
        컴퓨트(서버 크기) 값을 냅니다. 같은 앱을 두 방식으로 계산하면 이렇습니다.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>앱(한 달)</th>
              <th>Firebase</th>
              <th>Supabase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">사이드 프로젝트: 1천 MAU, 하루 읽기 2만, 데이터 0.8GB</th>
              <td className="tabular-nums">$0</td>
              <td className="tabular-nums">$25(500MB를 넘어 Pro). 500MB 이하에 매주 쓰면 $0</td>
            </tr>
            <tr>
              <th scope="row">성장 중: 5만 MAU, 하루 읽기 200만·쓰기 50만, 데이터 20GB, 전송 200GB</th>
              <td className="tabular-nums">약 $56</td>
              <td className="tabular-nums">약 $32(Small)~$77(Medium)</td>
            </tr>
            <tr>
              <th scope="row">읽기 많은 앱: 위와 같고 하루 읽기 1,000만, 전송 1TB</th>
              <td className="tabular-nums">약 $224</td>
              <td className="tabular-nums">약 $145(Medium)~$195(Large)</td>
            </tr>
            <tr>
              <th scope="row">인증만: 50만 MAU</th>
              <td className="tabular-nums">$0. MFA 때문에 Identity Platform으로 올리면 $2,115</td>
              <td className="tabular-nums">$1,300(Pro 포함분 10만 명 초과, TOTP MFA 포함)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="text-sm">
        Firebase는 <Ext href={SRC.firestorePricing}>Firestore Standard</Ext> us-central1 단가와{' '}
        <Ext href={SRC.identityPricing}>Identity Platform</Ext> 요금, Supabase는{' '}
        <Ext href={SRC.supabasePricing}>Pro 플랜</Ext>과 <Ext href={SRC.supabaseCompute}>컴퓨트</Ext> 요금으로
        계산했습니다. 같은 데이터가 두 곳에서 같은 용량을 차지한다고 보고 파일 저장과 함수는 뺐습니다. Firestore는
        쿼리마다 최소 1회, offset으로 건너뛴 문서, 보안 규칙의 <code>get()</code>·<code>exists()</code> 호출도 읽기로
        세므로 실제 읽기는 늘기 쉽습니다. 필요한 컴퓨트는 쿼리에 달려 있어 범위로 적었고, 데이터 20GB인 두 예시는
        Supabase 지출 한도를 끈 상태입니다. 서울(asia-northeast3)은 Firestore 작업 단가가 약 27% 높습니다.
      </p>

      <p>
        작은 앱은 Firebase가 거의 공짜이고, 읽기가 늘수록 문서마다 돈을 내는 Firebase가 먼저 비싸집니다. 사용자가
        수십만 명이 되면 MFA·SAML이 필요 없는 한 인증은 Firebase가 유리합니다. Supabase는 컴퓨트 크기가 비용을 정하니
        부하를 재 보고 고르세요.
      </p>

      <h2 id="caveats">고르기 전에 알아 둘 약점</h2>

      <h3 id="caveats-firebase">Firebase</h3>

      <ul>
        <li>
          <strong>제품 정리가 잦습니다.</strong> <Ext href={SRC.dynamicLinks}>Dynamic Links</Ext>가 2025년 8월에
          꺼졌고, <Ext href={SRC.studioSunset}>Firebase Studio</Ext>(2027년 3월 22일),{' '}
          <Ext href={SRC.extensionsSunset}>Extensions</Ext>(2027년 3월 31일), <Ext href={SRC.mlSunset}>Firebase ML</Ext>
          (2027년 6월 15일), <Ext href={SRC.testLabSunset}>Test Lab</Ext>(2027년 9월 30일)이 종료를 앞두고 있습니다.
        </li>
        <li>
          <strong>무료 범위가 줄고 있습니다.</strong> Cloud Storage는 2026년 2월부터 Blaze에서만 되고,{' '}
          <Ext href={SRC.remoteConfigPricing}>Remote Config</Ext>는 2026년 9월부터 하루 10만 fetch를 넘으면 Blaze에서는
          요금이 붙고 Spark에서는 요청이 제한됩니다(기존 프로젝트는 Spark 2026년 12월, Blaze 2027년 2월부터).
        </li>
        <li>
          <strong>Google 쪽 문제가 앱을 멈추기도 합니다.</strong> 2026년 9월 29일에는 Google 서버가 보낸 응답 하나
          때문에, 아무것도 새로 배포하지 않은 iOS 앱들이 Firebase Analytics SDK 안에서{' '}
          <Ext href={SRC.iosCrash}>크래시</Ext>를 냈습니다.
        </li>
      </ul>

      <h3 id="caveats-supabase">Supabase</h3>

      <ul>
        <li>
          <strong>유료는 프로젝트마다 컴퓨트 값을 냅니다.</strong> Pro의 $10 크레딧은 Micro(월 약 $10) 1개분이라
          프로젝트가 늘 때마다 그만큼 더 붙고, 연결 수도 컴퓨트 크기에 묶입니다(Micro는 직접 연결 60개).
        </li>
        <li>
          <strong>가용성 보장이 약합니다.</strong> 가동률 <Ext href={SRC.supabaseSla}>SLA</Ext>는 Enterprise 플랜에만
          있고(99.9%), 일반 프로젝트는 Postgres 한 대로 돌며{' '}
          <Ext href={SRC.multigres}>자동 장애 조치가 없습니다</Ext>. 2026년 2월 12일에는 자체 설정 실수로 us-east-2
          리전의 모든 서비스가 <Ext href={SRC.supabaseIncident}>3시간 42분</Ext> 멈췄습니다. Firestore의{' '}
          <Ext href={SRC.firestoreSla}>SLA</Ext>는 99.999%(멀티 리전), 99.99%(리전)입니다.
        </li>
        <li>
          <strong>RLS 실수가 곧 데이터 노출입니다.</strong> 2026년 10월 <Ext href={SRC.upguard}>UpGuard 보고서</Ext>는
          Supabase를 쓰는 흔적이 있는 도메인 약 30만 곳을 살펴, 누구나 읽을 수 있는 테이블이 있는 데이터베이스
          16,326개를 찾았습니다. 플랫폼 결함이 아니라 앱 설정 문제이고(Firebase도 보안 규칙을 잘못 쓰면 같습니다),
          Supabase는 2026년 10월 30일부터 새 테이블을 API에 <Ext href={SRC.explicitGrants}>자동으로 열지 않습니다</Ext>.
        </li>
        <li>
          <strong>바뀌는 것이 많습니다.</strong> 예전 anon·service_role 키가{' '}
          <Ext href={SRC.apiKeys}>2026년 말까지 지원 중단(deprecated)</Ext>될 예정이라 옛 튜토리얼과 AI가 짠 코드는 새
          키로 옮겨야 하고, Queues와 Vault는 알파, Cron은 베타입니다(<Ext href={SRC.supabaseFeatures}>기능 목록</Ext>).
        </li>
      </ul>

      <h2 id="choose">이럴 땐 이쪽</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>상황</th>
              <th>고를 것</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">푸시, 크래시 리포트, 분석이 필요한 모바일 앱</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">오프라인에서도 돌아가야 하는 앱</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">트래픽이 적은 채로 무료로 오래 켜 둘 사이드 프로젝트</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">MFA 없이 사용자 수십만 명 이상을 받을 앱</th>
              <td>Firebase</td>
            </tr>
            <tr>
              <th scope="row">관계형 데이터라 SQL, 조인, 외래 키가 핵심인 앱</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">읽기와 전송이 아주 많은 앱</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">Lovable·Bolt 같은 AI 빌더나 Postgres 도구로 만드는 앱</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">나중에 옮기거나 직접 호스팅해야 할 수도 있는 앱</th>
              <td>Supabase</td>
            </tr>
            <tr>
              <th scope="row">데이터가 작고 월 요금에 상한이 꼭 필요한 앱</th>
              <td>Supabase</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        섞어 써도 됩니다. Supabase는 <Ext href={SRC.firebaseAuthOnSupabase}>Firebase Auth를 외부 인증으로</Ext> 공식
        지원해서, 인증과 푸시·크래시 리포트는 Firebase에 두고 데이터만 Supabase에 둘 수도 있습니다.
      </p>

      <h2 id="sources">출처</h2>

      <ul>
        <li>
          <Ext href={SRC.soDatabases}>Stack Overflow 2026 데이터베이스</Ext>,{' '}
          <Ext href={SRC.soCloud}>클라우드 개발</Ext>, <Ext href={SRC.soMethodology}>조사 방법</Ext>,{' '}
          <Ext href={SRC.npmSupabase}>npm supabase-js</Ext>, <Ext href={SRC.npmFirebase}>firebase</Ext>,{' '}
          <Ext href={SRC.npmFirebaseAdmin}>firebase-admin</Ext>, <Ext href={SRC.pubSupabase}>pub.dev supabase_flutter</Ext>
          , <Ext href={SRC.pubFirebase}>firebase_core</Ext>, <Ext href={SRC.pubFirestore}>cloud_firestore</Ext>,{' '}
          <Ext href={SRC.appBrain}>AppBrain</Ext>: 사용량
        </li>
        <li>
          <Ext href={SRC.supabaseSeriesF}>Supabase 시리즈 F</Ext>,{' '}
          <Ext href={SRC.firebaseScale}>Firebase I/O 2021</Ext>, <Ext href={SRC.lovableCloud}>Lovable Cloud</Ext>,{' '}
          <Ext href={SRC.boltCloud}>Bolt Cloud</Ext>, <Ext href={SRC.v0Databases}>v0 데이터베이스</Ext>,{' '}
          <Ext href={SRC.aiStudio}>Google AI Studio 연동</Ext>: 규모와 AI 빌더
        </li>
        <li>
          <Ext href={SRC.sqlConnect}>SQL Connect 발표</Ext>, <Ext href={SRC.sqlConnectPricing}>SQL Connect 요금</Ext>,{' '}
          <Ext href={SRC.firestoreReleaseNotes}>Firestore 출시 노트</Ext>, <Ext href={SRC.pipelines}>Pipeline</Ext>,{' '}
          <Ext href={SRC.aggregation}>집계</Ext>, <Ext href={SRC.vectorSearch}>벡터 검색</Ext>,{' '}
          <Ext href={SRC.mongoCompat}>MongoDB 호환</Ext>
        </li>
        <li>
          <Ext href={SRC.firebasePricing}>Firebase 요금</Ext>,{' '}
          <Ext href={SRC.noCostProducts}>Firebase 무료 제품</Ext>, <Ext href={SRC.authLimits}>Authentication 한도</Ext>,{' '}
          <Ext href={SRC.offline}>Firestore 오프라인</Ext>, <Ext href={SRC.projectQuota}>프로젝트 한도</Ext>,{' '}
          <Ext href={SRC.storageOnBlaze}>Storage 요금제 변경</Ext>, <Ext href={SRC.supabasePush}>Supabase 푸시</Ext>,{' '}
          <Ext href={SRC.supabaseOffline}>PowerSync</Ext>, <Ext href={SRC.supabaseKotlin}>Supabase Kotlin</Ext>,{' '}
          <Ext href={SRC.supabasePausing}>일시 중지</Ext>, <Ext href={SRC.supabaseTotp}>Supabase TOTP MFA</Ext>,{' '}
          <Ext href={SRC.supabaseSmtp}>Supabase SMTP</Ext>, <Ext href={SRC.supabaseVsFirebase}>Supabase vs Firebase</Ext>
        </li>
        <li>
          <Ext href={SRC.firestorePricing}>Firestore 요금</Ext>,{' '}
          <Ext href={SRC.identityPricing}>Identity Platform 요금</Ext>, <Ext href={SRC.supabasePricing}>Supabase 요금</Ext>
          , <Ext href={SRC.supabaseCompute}>컴퓨트와 디스크</Ext>, <Ext href={SRC.supabaseDiskSize}>데이터베이스 크기</Ext>
          , <Ext href={SRC.supabaseSpendCap}>Supabase 지출 한도</Ext>,{' '}
          <Ext href={SRC.firebaseSpendCaps}>Firebase 지출 한도</Ext>
        </li>
        <li>
          <Ext href={SRC.supabaseExtensions}>Postgres 확장</Ext>, <Ext href={SRC.selfHosting}>셀프 호스팅</Ext>,{' '}
          <Ext href={SRC.branching}>브랜칭</Ext>, <Ext href={SRC.emulator}>Firebase 에뮬레이터</Ext>,{' '}
          <Ext href={SRC.firestoreExport}>Firestore 내보내기</Ext>,{' '}
          <Ext href={SRC.firebaseAuthOnSupabase}>Supabase의 Firebase Auth 지원</Ext>
        </li>
        <li>
          <Ext href={SRC.dynamicLinks}>Dynamic Links</Ext>, <Ext href={SRC.studioSunset}>Firebase Studio</Ext>,{' '}
          <Ext href={SRC.extensionsSunset}>Extensions</Ext>, <Ext href={SRC.mlSunset}>Firebase ML</Ext>,{' '}
          <Ext href={SRC.testLabSunset}>Test Lab</Ext>, <Ext href={SRC.remoteConfigPricing}>Remote Config 요금</Ext>,{' '}
          <Ext href={SRC.iosCrash}>iOS Analytics 크래시</Ext>: Firebase의 변화
        </li>
        <li>
          <Ext href={SRC.firestoreSla}>Firestore SLA</Ext>, <Ext href={SRC.supabaseSla}>Supabase SLA</Ext>,{' '}
          <Ext href={SRC.multigres}>Multigres</Ext>, <Ext href={SRC.supabaseIncident}>2026년 2월 장애</Ext>,{' '}
          <Ext href={SRC.upguard}>UpGuard 조사</Ext>, <Ext href={SRC.explicitGrants}>테이블 노출 변경</Ext>,{' '}
          <Ext href={SRC.apiKeys}>API 키 변경</Ext>, <Ext href={SRC.supabaseFeatures}>Supabase 기능 목록</Ext>
        </li>
      </ul>
    </>
  );
}
