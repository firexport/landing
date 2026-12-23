import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import {
  GCLOUD_STEPS,
  INSTALL_URL,
  KEEP_STEPS,
  START_EMULATOR,
  copyScript,
  firexportInUse,
  guide,
  seedScript,
} from '../shared';

// Korean. Console controls are named in Korean with the English name in parentheses (the console's language follows the
// account and may be English).
export default function Body() {
  return (
    <>
      <h1>프로덕션 Firestore 데이터를 에뮬레이터로 가져오는 방법</h1>

      <p className="lead">
        Firestore 에뮬레이터는 빈 상태로 시작하고, 멈추면 모든 것을 잊습니다. Firebase 문서는 에뮬레이터 자신의
        데이터를 저장하고 불러오는 방법만 다룰 뿐, 프로덕션 데이터를 넣는 방법은 다루지 않습니다. 방법은 세 가지입니다. 데이터를 한 번 불러와 폴더에 저장해 두면, 에뮬레이터는 매번 그 데이터로 시작합니다.
      </p>

      <Updated date={guide.updated}>방법 1의 확장 프로그램 Firexport는 저희가 만든 것입니다. 방법 2와 3에는 필요 없습니다.</Updated>

      <ShortAnswer
        items={[
          {
            when: '요금제와 상관없이 컬렉션의 샘플을',
            what: '브라우저 확장 프로그램으로 콘솔에서 JSON으로 내보내고, 짧은 스크립트로 에뮬레이터에 씁니다.',
            anchor: 'firexport-json',
            method: '방법 1',
          },
          {
            when: '하위 컬렉션까지 포함한 컬렉션을, 모든 유형 그대로',
            what: '프로덕션을 읽어 에뮬레이터에 쓰는 Admin SDK 스크립트.',
            anchor: 'admin-sdk-copy',
            method: '방법 2',
          },
          {
            when: 'Blaze 요금제에서 데이터베이스 전체를',
            what: '관리형 내보내기를 내려받아 --import로 시작.',
            anchor: 'managed-export',
            method: '방법 3',
          },
        ]}
      />

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>1. Firexport JSON + 시드 스크립트</th>
              <th>2. Admin SDK 복사</th>
              <th>3. 관리형 내보내기 + --import</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">얻는 것</th>
              <td>쿼리 하나의 결과</td>
              <td>지정한 컬렉션과 그 하위 컬렉션</td>
              <td>데이터베이스 전체</td>
            </tr>
            <tr>
              <th scope="row">필드 유형</th>
              <td>숫자, 맵, 배열은 유지. 타임스탬프, 지리적 위치, 참조는 스크립트가 변환</td>
              <td>모두 유지</td>
              <td>모두 유지</td>
            </tr>
            <tr>
              <th scope="row">결제 계정</th>
              <td>필요 없음</td>
              <td>필요 없음</td>
              <td>필요(Blaze 요금제)</td>
            </tr>
            <tr>
              <th scope="row">과금되는 읽기</th>
              <td>결과의 문서마다 약 1회</td>
              <td>문서마다 2회(문서를 읽고, 하위 컬렉션을 나열)</td>
              <td>문서마다 1회, 그리고 버킷의 저장 용량</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        세 방법 모두 Firebase CLI와 Java 21 이상이 필요합니다. firebase-tools 15는 “firebase-tools no longer supports
        Java version before 21”을 출력하고 멈춥니다. 에뮬레이터에 쓰는 것은 무료지만, 프로덕션을 읽는 것은 비용이 듭니다.
      </p>

      <h2 id="firexport-json">1. Firexport로 JSON을 내보내고 에뮬레이터에 넣기</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a>는 Firebase 콘솔의 Firestore 쿼리
        빌더(Query builder)에 내보내기 버튼을 추가하는 무료 Chrome 확장 프로그램입니다. 프로덕션의 샘플을 JSON으로
        내보낸 뒤, 짧은 Admin SDK 스크립트로 에뮬레이터에 씁니다. 결제 계정도, 서비스 계정 키도 필요 없습니다.
        Firexport는 활성 프로젝트 1개에서 무료이고, Pro면 모든 프로젝트에서 쓸 수 있습니다.
      </p>

      <ol>
        <li>
          <a href={INSTALL_URL} target="_blank" rel="noreferrer">Chrome 웹 스토어에서 Firexport</a>를 설치합니다.
        </li>
        <li>
          Firebase 콘솔에서 <strong>Firestore Database</strong>를 열고 <strong>쿼리 빌더(Query builder)</strong>로
          전환한 뒤, 컬렉션을 고르고 원하는 샘플에 맞게 제한이나 필터를 더해 <strong>실행(Run)</strong>을 클릭합니다.
        </li>
        <li>
          <strong>내보내기</strong> 옆의 <strong>⋮</strong> 메뉴를 열어 <strong>JSON 내보내기</strong>를 고릅니다.
        </li>
        <li>
          에뮬레이터 시작: <code>{START_EMULATOR}</code>
        </li>
        <li>
          <code>npm install firebase-admin</code>을 실행하고, 아래 스크립트를 <code>seed-emulator.mjs</code>로 저장한
          뒤 <code>your-project-id</code>를 에뮬레이터의 프로젝트 ID로, <code>TYPES</code>를 필드에 맞게 정하고{' '}
          <code>node seed-emulator.mjs orders.json orders</code>를 실행합니다.
        </li>
      </ol>

      <figure>
        <img
          src={firexportInUse}
          alt="Firebase 콘솔의 Firestore 쿼리 빌더와 Firexport가 쿼리 결과 위에 추가한 내보내기 버튼"
          width={2713}
          height={1799}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>JSON 내보내기는 내보내기 버튼 옆의 ⋮ 메뉴에 있습니다.</figcaption>
      </figure>

      <pre><code>{seedScript.trimEnd()}</code></pre>

      <ul>
        <li>
          스크립트는 클라이언트를 만들기 전에 <code>FIRESTORE_EMULATOR_HOST</code>를 설정하므로 에뮬레이터에만
          씁니다. 에뮬레이터에서도 Admin SDK의 쓰기는 보안 규칙을 거치지 않으며, 다시 실행하면 같은 ID를 덮어씁니다.
        </li>
        <li>
          JSON은 숫자, 부울, null, 맵, 배열을 유지합니다. 타임스탬프, 지리적 위치, 참조는 텍스트로 들어오므로 그 필드를{' '}
          <code>TYPES</code>에 적으세요(<code>settings.updatedAt</code>은 맵 안을 가리킵니다). 적지 않으면 문자열로
          남습니다.
        </li>
        <li>
          Firexport는 그 값을 온전히 씁니다. 타임스탬프는 ISO 8601, 참조는 전체 경로, 지리적 위치는 위도와
          경도입니다.
        </li>
        <li>
          하위 컬렉션은 컬렉션 그룹으로 실행하고, 메뉴의 <strong>설정</strong>에서 <strong>문서 경로 포함</strong>을
          켭니다. 그러면 행마다 <code>Document Path</code>가 생기고 스크립트가 각 문서를 그 경로에 쓰므로, 컬렉션
          인수는 빼도 됩니다.
        </li>
      </ul>

      <InstallCta slug={guide.slug}>
        프로덕션의 샘플을 콘솔에서 JSON으로 내보내고, 그 데이터로 에뮬레이터를 채워 보세요.
      </InstallCta>

      <h2 id="admin-sdk-copy">2. Admin SDK 스크립트로 프로덕션에서 복사하기</h2>

      <p>
        이 스크립트는 지정한 컬렉션을 본인의 사용자 인증 정보로 프로덕션에서 읽고, 각 문서를 하위 컬렉션까지 에뮬레이터의
        같은 경로에 씁니다. 값은 타임스탬프, 지리적 위치, 바이트, 참조까지 Firestore 유형을 그대로 유지합니다. 계정에 읽기
        권한이 필요합니다. 소유자, 편집자 또는 Cloud Datastore 뷰어 역할입니다.
      </p>

      <ol>
        <li>
          SDK 설치: <code>npm install firebase-admin</code>
        </li>
        <li>
          로컬 사용자 인증 정보로 로그인: <code>gcloud auth application-default login</code>
        </li>
        <li>
          같은 프로젝트 ID로 에뮬레이터 시작: <code>{START_EMULATOR}</code>
        </li>
        <li>
          스크립트를 <code>copy-to-emulator.mjs</code>로 저장하고 <code>PROJECT_ID</code>를 정한 뒤,{' '}
          <code>FIRESTORE_EMULATOR_HOST</code>가 없는 셸에서 <code>node copy-to-emulator.mjs users orders</code>를
          실행합니다.
        </li>
      </ol>

      <pre><code>{copyScript.trimEnd()}</code></pre>

      <ul>
        <li>
          앱이 두 개 필요한 이유는 <code>FIRESTORE_EMULATOR_HOST</code>가 프로덕션용까지 모든 Admin SDK 클라이언트를
          에뮬레이터로 보내기 때문입니다. 그래서 이 변수가 설정돼 있으면 실행을 거부하고, 두 번째 클라이언트만{' '}
          <code>127.0.0.1:8080</code>으로 향하게 합니다.
        </li>
        <li>
          <code>LIMIT</code>은 각 컬렉션의 상한이며 모든 단계에 적용됩니다. 문서 하나가 과금되는 읽기 1회이고, 그 하위
          컬렉션을 나열하는 데 1회가 더 듭니다.
        </li>
        <li>
          문서 자체는 없고 하위 컬렉션만 있는 문서(콘솔이 ID를 기울임꼴로 보여 주는 문서)는 그 아래 있는 것과 함께
          건너뜁니다.
        </li>
        <li>
          실제 사용자의 이름과 이메일을 노트북에 남기지 않으려면 쓰기 전에 바꾸세요. 예를 들면{' '}
          <code>{'{ ...doc.data(), email: `${doc.id}@example.com` }'}</code>처럼 씁니다.
        </li>
      </ul>

      <h2 id="managed-export">3. 관리형 내보내기를 --import로 불러오기</h2>

      <p>
        에뮬레이터는 데이터를 Firestore 관리형 내보내기와 같은 형식으로 저장하고, <code>--import</code>는 관리형
        내보내기도 읽습니다. 내려받아 그 폴더를 넘기면 됩니다. 결제 계정(Blaze 요금제), Cloud Storage 버킷, 그리고 소유자
        역할 또는 Cloud Datastore 가져오기 내보내기 관리자와 스토리지 관리자 역할이 필요합니다.
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>
          <code>.overall_export_metadata</code> 파일이 든 폴더를 넘기고, 둘은 같은 이름으로 둡니다(
          <code>prod-export/prod-export.overall_export_metadata</code>). CLI에는 “Detected non-emulator Firestore
          export”가 표시됩니다. 오래된 답변은 이를 위해 <code>firebase-export-metadata.json</code>을 쓰지만, 그럴 필요는
          없습니다.
        </li>
        <li>
          가져온 문서는 에뮬레이터가 실행 중인 프로젝트 ID 아래에 보이므로, 프로덕션의 ID와 같지 않아도 됩니다.
        </li>
        <li>
          내보내기는 문서마다 읽기 1회로 과금됩니다. 끝나면 저장 용량 비용이 계속 들지 않도록 버킷에서 삭제하세요.
        </li>
      </ul>

      <h2 id="keep-data">재시작 후에도 데이터 유지하기</h2>

      <p>
        데이터를 넣었으면 폴더에 저장하고, 그때부터는 그 폴더에서 시작합니다. 폴더에는 에뮬레이터 자신의 내보내기가 들어
        있으므로 <code>--import</code>가 바로 읽습니다.
      </p>

      <pre><code>{KEEP_STEPS}</code></pre>

      <ul>
        <li>
          <code>--export-on-exit</code>는 에뮬레이터가 정상적으로 종료될 때만 씁니다. 프로세스가 강제로 종료되면 시작한
          뒤의 변경 사항이 사라집니다.
        </li>
        <li>
          폴더를 커밋해 팀과 CI가 같은 데이터를 쓰게 하거나, 실제 사용자의 데이터가 들어 있다면 <code>.gitignore</code>에
          추가하세요.
        </li>
        <li>
          프로덕션이 Firestore Enterprise 에디션이라면 <code>firebase.json</code>의 <code>firestore</code> 아래에{' '}
          <code>&quot;edition&quot;: &quot;enterprise&quot;</code>를 넣으세요. 에뮬레이터 로그에 어느 에디션으로
          시작했는지 나옵니다. 15.12 같은 오래된 Firebase CLI는 이 설정을 무시합니다.
        </li>
      </ul>

      <h2 id="not-showing">Emulator UI에 데이터가 보이지 않을 때</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>보이는 증상</th>
              <th>이유</th>
              <th>해결</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>스크립트는 문서를 썼다고 하는데 UI가 비어 있음</td>
              <td>에뮬레이터는 쓰인 데이터를 프로젝트 ID별로 두는데, 스크립트가 다른 ID를 씀</td>
              <td>
                에뮬레이터가 시작된 ID를 씀(<code>firebase use</code> 또는 <code>--project</code>)
              </td>
            </tr>
            <tr>
              <td>문서가 프로덕션에 들어감</td>
              <td>
                클라이언트를 만들 때 <code>FIRESTORE_EMULATOR_HOST</code>가 설정돼 있지 않았음
              </td>
              <td>
                시드 스크립트처럼 <code>getFirestore()</code> 전에 <code>127.0.0.1:8080</code>으로 설정
              </td>
            </tr>
            <tr>
              <td>이름 있는 데이터베이스가 비어 보임</td>
              <td>UI는 기본 데이터베이스를 엶</td>
              <td>
                <code>localhost:4000/firestore/DATABASE_ID/data</code>로 이동
              </td>
            </tr>
            <tr>
              <td>재시작하면 데이터가 사라짐</td>
              <td>에뮬레이터는 데이터를 메모리에만 둠</td>
              <td>
                <code>--import=./seed --export-on-exit</code>로 시작
              </td>
            </tr>
            <tr>
              <td>앱에 여전히 예전 데이터가 보임</td>
              <td>클라이언트 SDK의 오프라인 캐시</td>
              <td>에뮬레이터를 쓰는 동안 오프라인 지속성을 끔</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'firebase emulators:start --import로 gcloud firestore export의 내보내기를 읽을 수 있나요?',
    answer:
      '네, 디스크로 내려받으면 됩니다. gcloud storage cp로 내보내기 폴더를 내려받아 --import에 넘기세요. Firebase CLI가 안에 있는 .overall_export_metadata 파일을 찾아 불러옵니다. 폴더와 그 파일은 내보내기의 이름 그대로 둡니다.',
  },
  {
    question: 'Blaze 요금제 없이 프로덕션 데이터를 에뮬레이터로 불러올 수 있나요?',
    answer:
      '네. 관리형 내보내기에는 결제 계정이 필요하지만, 다른 두 방법은 필요 없습니다. 프로덕션을 읽어 에뮬레이터에 쓰는 Admin SDK 스크립트, 또는 콘솔에서 내보낸 JSON(예를 들어 Firexport로)을 시드 스크립트가 에뮬레이터에 쓰는 방법입니다. 둘 다 프로덕션 문서를 읽으며, 이는 하루 무료 읽기 50,000회에서 차감됩니다.',
  },
  {
    question: 'Firestore 에뮬레이터 데이터를 재시작 후에도 유지하려면 어떻게 하나요?',
    answer:
      'firebase emulators:start --import=./seed --export-on-exit로 시작합니다. 시작할 때 폴더를 불러오고, Ctrl+C로 멈추면 데이터를 그 폴더에 다시 씁니다. 실행 중인 에뮬레이터는 firebase emulators:export ./seed로 언제든 저장할 수 있습니다.',
  },
  {
    question: '에뮬레이터에 넣은 데이터가 왜 Emulator UI에 보이지 않나요?',
    answer:
      '대개 프로젝트 ID 때문입니다. 에뮬레이터는 SDK로 쓴 데이터를 프로젝트 ID별로 두고, UI는 에뮬레이터가 시작된 ID의 데이터를 보여 줍니다. Admin SDK를 같은 ID로 초기화하세요. 문서가 대신 프로덕션에 들어갔다면, 클라이언트를 만들기 전에 FIRESTORE_EMULATOR_HOST가 설정되지 않은 것입니다.',
  },
  {
    question: '에뮬레이터에 데이터를 넣을 때 보안 규칙이 적용되나요?',
    answer:
      '아니요. Admin SDK는 관리자로 에뮬레이터에 연결하므로 어떤 규칙에서든 데이터를 넣을 수 있습니다. 클라이언트 SDK를 통한 앱의 요청은 여전히 firestore.rules로 검사됩니다.',
  },
];
