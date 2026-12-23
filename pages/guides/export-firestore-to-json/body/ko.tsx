import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_STEPS, INSTALL_URL, SAMPLE, exportScript, firexportInUse, guide } from '../shared';

// Korean. Console controls are named in Korean with the English name in parentheses (the console's language follows the
// account and may be English).
export default function Body() {
  return (
    <>
      <h1>Firestore 데이터를 JSON으로 내보내는 방법</h1>

      <p className="lead">
        Realtime Database에는 Firebase 콘솔에 JSON 내보내기 버튼이 있지만 Firestore에는 없습니다. Firestore 문서를
        JSON으로 꺼내는 실용적인 방법은 세 가지로, 쿼리 하나의 결과부터 하위 컬렉션까지 포함한 컬렉션 전체까지
        다룹니다.
      </p>

      <Updated date={guide.updated}>방법 1의 확장 프로그램 Firexport는 저희가 만든 것입니다. 방법 2와 3에는 필요 없습니다.</Updated>

      <ShortAnswer
        items={[
          {
            when: '지금 당장 쿼리 하나의 결과만',
            what: '콘솔의 쿼리 빌더(Query builder)에서 실행하고 브라우저 확장 프로그램으로 내보냅니다.',
            anchor: 'firebase-console',
            method: '방법 1',
          },
          {
            when: '하위 컬렉션까지 포함한 컬렉션, 또는 반복 실행할 내보내기',
            what: '짧은 Admin SDK 스크립트.',
            anchor: 'admin-sdk-script',
            method: '방법 2',
          },
          {
            when: '큰 컬렉션의 모든 문서, 또는 이미 BigQuery를 쓰고 있을 때',
            what: 'gcloud 관리형 내보내기 후 BigQuery에서 JSON으로.',
            anchor: 'gcloud-bigquery',
            method: '방법 3',
          },
        ]}
      />

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>1. 콘솔 + 확장 프로그램</th>
              <th>2. Admin SDK 스크립트</th>
              <th>3. gcloud + BigQuery</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">준비</th>
              <td>Chrome 확장 프로그램 설치</td>
              <td>Node.js와 Google Cloud 사용자 인증 정보</td>
              <td>Cloud Storage 버킷과 BigQuery 데이터 세트</td>
            </tr>
            <tr>
              <th scope="row">결제 계정</th>
              <td>필요 없음</td>
              <td>필요 없음</td>
              <td>필요(Blaze 요금제)</td>
            </tr>
            <tr>
              <th scope="row">파일</th>
              <td>JSON 배열 하나</td>
              <td>JSON 배열 하나</td>
              <td>줄바꿈으로 구분된 JSON, 한 줄에 문서 하나</td>
            </tr>
            <tr>
              <th scope="row">하위 컬렉션</th>
              <td>따로, 컬렉션 그룹 쿼리로</td>
              <td>각 문서 아래에 중첩(선택)</td>
              <td>따로, 컬렉션 ID마다 표 하나</td>
            </tr>
            <tr>
              <th scope="row">타임스탬프</th>
              <td>ISO 8601</td>
              <td>ISO 8601</td>
              <td>BigQuery 타임스탬프 텍스트</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Firexport로 Firebase 콘솔에서 내보내기</h2>

      <p>
        Firebase 콘솔의 Firestore 페이지에는 쿼리를 실행해 결과를 표로 보여 주는{' '}
        <strong>쿼리 빌더(Query builder)</strong>가 있지만, 그 결과를 내려받을 방법은 없습니다.{' '}
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a>는 그 결과 옆에 내보내기 버튼을
        추가하는 무료 Chrome 확장 프로그램입니다.
      </p>

      <ol>
        <li>
          <a href={INSTALL_URL} target="_blank" rel="noreferrer">Chrome 웹 스토어에서 Firexport</a>를 설치합니다.
        </li>
        <li>
          Firebase 콘솔에서 <strong>Firestore Database</strong>를 열고 <strong>패널 뷰(Panel view)</strong>에서{' '}
          <strong>쿼리 빌더(Query builder)</strong>로 전환합니다(데이터 탭의 오른쪽 위).
        </li>
        <li>
          <strong>쿼리 범위(Query scope)</strong>와 <strong>경로(Path)</strong>에서 컬렉션을 고르고, 필요하면 필터나
          제한을 더한 뒤 <strong>실행(Run)</strong>을 클릭합니다.
        </li>
        <li>
          <strong>내보내기</strong> 버튼 옆의 <strong>⋮</strong> 메뉴를 열어 <strong>JSON 내보내기</strong>를 고릅니다.
          Firexport가 결과의 모든 페이지를 훑어 JSON 파일 하나를 내려받습니다. (내보내기 버튼 자체는 CSV를 저장합니다.)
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
        <figcaption>내보내기 버튼과 ⋮ 메뉴는 쿼리 빌더 결과 위에 있습니다.</figcaption>
      </figure>

      <p>
        파일은 문서마다 객체 하나가 든 JSON 배열 하나입니다. <code>Document ID</code> 키 다음에 문서의 필드가
        옵니다. 숫자·불리언·null은 JSON 타입을 그대로 유지하고, 맵과 배열은 중첩된 채로, 콘솔이 “…”로 잘라 버린
        것까지 온전히 나옵니다. 콘솔이 텍스트로만 보여 주는 타임스탬프·지오포인트·참조는 콘솔이 이미 불러온 데이터에서
        복원합니다:
      </p>
      <pre><code>{SAMPLE}</code></pre>

      <p>
        서비스 계정 키도, 결제 설정도 필요 없습니다. 이미 로그인한 콘솔 세션에서 동작하고 파일은 브라우저 안에서
        만들어집니다. Chrome과 다른 Chromium 기반 브라우저에서 동작합니다. Firexport는 활성 프로젝트 1개에서 무료이고,
        Pro면 모든 프로젝트에서 쓸 수 있습니다.
      </p>

      <InstallCta slug={guide.slug}>
        스크립트도 서비스 계정 키도 없이, 다음 Firestore 쿼리를 콘솔에서 JSON으로 바로 내보내 보세요.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Admin SDK 스크립트로 내보내기</h2>

      <p>
        Firebase Admin SDK를 쓰는 짧은 Node.js 스크립트는 컬렉션 전체를 내보낼 수 있고, 다른 두 방법이 못 하는 하위
        컬렉션까지 내려갈 수 있습니다. Firestore를 읽을 수 있는 계정이 필요합니다. 프로젝트 소유자나 편집자, 또는
        Cloud Datastore 뷰어 역할입니다.
      </p>

      <ol>
        <li>
          SDK 설치: <code>npm install firebase-admin</code>
        </li>
        <li>
          로컬 사용자 인증 정보로 로그인: <code>gcloud auth application-default login</code>. 서버에서는 대신{' '}
          <code>GOOGLE_APPLICATION_CREDENTIALS</code>가 서비스 계정 키를 가리키게 합니다.
        </li>
        <li>
          아래 스크립트를 <code>export-to-json.mjs</code>로 저장하고 <code>your-project-id</code>를 바꾼 뒤{' '}
          <code>node export-to-json.mjs users</code>를 실행합니다. 각 문서의 하위 컬렉션까지 포함하려면{' '}
          <code>--subcollections</code>를 더합니다.
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          <code>--subcollections</code>를 주면 하위 컬렉션이 있는 문서마다 그것을 담은 <code>__collections__</code>{' '}
          키가 생기고, 깊이만큼 중첩됩니다. 하위 컬렉션을 찾는 데 문서마다 요청이 하나 더 들어가므로 큰 컬렉션은 더
          오래 걸립니다.
        </li>
        <li>
          존재하지 않는 문서(콘솔이 ID를 기울임꼴로 보여 주는 문서) 아래의 하위 컬렉션에는 상위 컬렉션에서 닿지
          못합니다. 그런 것은 컬렉션 그룹으로 내보내세요.
        </li>
        <li>
          이 스크립트는 파일을 쓰기 전에 모든 것을 메모리에 담습니다. 문서가 수백만 건이면 방법 3을 쓰세요.
        </li>
      </ul>

      <h2 id="gcloud-bigquery">3. gcloud와 BigQuery로 내보내기</h2>

      <p>
        Firestore의 관리형 내보내기는 JSON이 아니라 Firestore 고유 형식의 백업을 Cloud Storage에 씁니다. BigQuery가 그
        형식을 불러와 다시 JSON으로 써 줄 수 있습니다. 큰 컬렉션에 맞는 길이지만, 결제 계정(Blaze 요금제)과 내보내기를
        실행하고 버킷에 쓸 권한이 필요합니다. 필요한 역할은 Google의{' '}
        <a href="https://firebase.google.com/docs/firestore/manage-data/export-import?hl=ko" target="_blank" rel="noopener noreferrer">
          내보내기 및 가져오기 문서
        </a>
        에 있습니다.
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <ul>
        <li>
          파일은 줄바꿈으로 구분된 JSON입니다. 배열 하나가 아니라 한 줄에 문서 하나입니다. 배열로 바꾸려면{' '}
          <code>jq -s . users.json &gt; users-array.json</code>을 실행합니다.
        </li>
        <li>
          맵과 배열은 중첩된 채로 남습니다. 각 줄에는 내보내기에서 온 <code>__key__</code> 객체도 있는데, 문서 ID가
          거기 들어 있습니다.
        </li>
        <li>
          BigQuery는 파일 하나에 최대 1GB를 씁니다. 더 크면 <code>gs://YOUR_BUCKET/users-*.json</code>처럼 와일드카드를
          씁니다.
        </li>
        <li>
          내보내기는 문서마다 문서 읽기 1회로 과금됩니다. 끝나면 Cloud Storage 용량을 계속 쓰지 않도록 내보내기 폴더를
          삭제하세요.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Firebase 콘솔에서 Firestore 데이터를 JSON으로 내보낼 수 있나요?',
    answer:
      '아니요. Realtime Database는 데이터 뷰어 메뉴에 JSON 내보내기가 있지만, Firestore의 데이터 탭에는 다운로드가 없습니다. 관리형 내보내기(Google Cloud 콘솔의 가져오기/내보내기 페이지 또는 gcloud firestore export)는 JSON이 아니라 Firestore 고유 형식의 백업을 Cloud Storage에 씁니다.',
  },
  {
    question: 'Firestore REST API는 왜 {"stringValue": "..."} 같은 값을 돌려주나요?',
    answer:
      'REST API는 모든 필드를 stringValue, integerValue, timestampValue, mapValue 같은 타입으로 감쌉니다. JSON이긴 하지만 문서의 모양은 아닙니다. Admin SDK(방법 2)가 그 타입을 풀어 줍니다.',
  },
  {
    question: 'JSON을 다시 Firestore로 가져올 수 있나요?',
    answer:
      '바로는 안 됩니다. gcloud firestore import는 관리형 내보내기만 읽는데, 이 JSON 파일들은 그것이 아닙니다. JSON 파일을 올리려면 스크립트로 다시 쓰세요(큰 배치는 Admin SDK의 BulkWriter가 처리합니다). 데이터 복원이 목적이라면 JSON 대신 관리형 내보내기와 가져오기를 쓰세요.',
  },
  {
    question: 'Firestore 데이터를 내보내면 비용이 드나요?',
    answer:
      '어떤 방법이든 내보내는 문서마다 최소 한 번은 읽고, Firestore는 그것을 문서 읽기로 과금합니다. 일일 무료 할당량 안에서는 비용이 없습니다. 관리형 내보내기는 추가로 프로젝트에 결제 계정이 연결돼 있어야 하고, 그 파일은 삭제하기 전까지 Cloud Storage 용량을 차지합니다.',
  },
];
