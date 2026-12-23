import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { GCLOUD_FLATTEN, GCLOUD_STEPS, INSTALL_URL, exportScript, firexportInUse, guide } from '../shared';

// Korean. Console controls are named in Korean with the English name in parentheses (the console's language follows the
// account and may be English).
export default function Body() {
  return (
    <>
      <h1>Firestore 데이터를 CSV로 내보내는 방법</h1>

      <p className="lead">
        Firebase 콘솔은 Firestore 데이터를 보여 주지만 CSV로 내려받는 버튼은 없습니다. Firestore에서 CSV 파일을
        뽑아내는 실용적인 방법은 세 가지입니다. 어느 것이 맞는지는 데이터 양과 감수할 준비 작업의 양에 달려 있습니다.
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
            when: '반복 실행하거나 열 구성을 직접 정하고 싶을 때',
            what: '짧은 Admin SDK 스크립트.',
            anchor: 'admin-sdk-script',
            method: '방법 2',
          },
          {
            when: '큰 컬렉션의 모든 문서, 또는 이미 BigQuery를 쓰고 있을 때',
            what: 'gcloud 관리형 내보내기 후 BigQuery에서 CSV로.',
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
              <th scope="row">내보내는 범위</th>
              <td>쿼리 빌더 쿼리 하나(필터·정렬·제한 포함)</td>
              <td>코드가 쿼리하는 것 전부</td>
              <td>컬렉션 전체</td>
            </tr>
            <tr>
              <th scope="row">타임스탬프</th>
              <td>ISO 8601</td>
              <td>ISO 8601</td>
              <td>BigQuery TIMESTAMP</td>
            </tr>
            <tr>
              <th scope="row">맵과 배열</th>
              <td>한 셀에 JSON</td>
              <td>한 셀에 JSON</td>
              <td>평탄화 쿼리 후 한 셀에 JSON</td>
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
          결과 위의 <strong>내보내기</strong>를 클릭합니다. Firexport가 결과의 모든 페이지를 훑어 CSV 파일 하나를
          내려받습니다. JSON이 필요하면 버튼 옆의 <strong>⋮</strong> 메뉴를 열어 <strong>JSON 내보내기</strong>를
          고릅니다.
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
        <figcaption>내보내기 버튼은 쿼리 빌더 결과 위에 있습니다.</figcaption>
      </figure>

      <p>파일에 들어가는 것:</p>
      <ul>
        <li>문서 ID(Document ID) 열, 그다음 콘솔 표에 보이는 순서대로 필드마다 열 하나.</li>
        <li>
          값은 콘솔에 표시되는 형태가 아니라 Firestore에 저장된 그대로입니다. 콘솔이 이미 불러온 데이터에서 ISO 8601
          타임스탬프, 전체 참조 경로, 지오포인트, 잘리지 않은 맵과 배열을 복원합니다.
        </li>
      </ul>

      <p>
        서비스 계정 키도, 결제 설정도 필요 없습니다. 이미 로그인한 콘솔 세션에서 동작하고 파일은 브라우저 안에서
        만들어집니다. 한 번에 쿼리 하나를 내보내므로, 하위 컬렉션은 컬렉션 그룹으로 쿼리할 때만 함께 나옵니다. Chrome과
        다른 Chromium 기반 브라우저에서 동작합니다. Firexport는 활성 프로젝트 1개에서 무료이고, Pro면 모든 프로젝트에서
        쓸 수 있습니다.
      </p>

      <InstallCta slug={guide.slug}>
        스크립트도 서비스 계정 키도 없이, 다음 Firestore 쿼리를 콘솔에서 바로 내보내 보세요.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Admin SDK 스크립트로 내보내기</h2>

      <p>
        확장 프로그램을 쓰고 싶지 않거나 내보내기를 일정에 따라 돌려야 한다면, Firebase Admin SDK를 쓰는 짧은
        Node.js 스크립트면 됩니다. Firestore를 읽을 수 있는 계정이 필요합니다. 프로젝트 소유자나 편집자, 또는 Cloud
        Datastore 뷰어 역할입니다.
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
          아래 스크립트를 <code>export-to-csv.mjs</code>로 저장하고 <code>your-project-id</code>를 바꾼 뒤{' '}
          <code>node export-to-csv.mjs users</code>를 실행합니다.
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          모든 상위 문서에 걸친 하위 컬렉션을 내보내려면 <code>db.collection</code>을{' '}
          <code>db.collectionGroup</code>으로 바꿉니다.
        </li>
        <li>
          이 스크립트는 파일을 쓰기 전에 모든 행을 메모리에 담습니다. 문서가 수백만 건이면 방법 3을 쓰세요.
        </li>
      </ul>

      <h2 id="gcloud-bigquery">3. gcloud와 BigQuery로 내보내기</h2>

      <p>
        Firestore의 관리형 내보내기는 CSV가 아니라 Firestore 고유 형식의 백업을 Cloud Storage에 씁니다. BigQuery가 그
        형식을 불러와 CSV로 쓸 수 있습니다. 큰 컬렉션에 맞는 길이지만, 결제 계정(Blaze 요금제)과 내보내기를 실행하고
        버킷에 쓸 권한이 필요합니다. 필요한 역할은 Google의{' '}
        <a href="https://firebase.google.com/docs/firestore/manage-data/export-import?hl=ko" target="_blank" rel="noopener noreferrer">
          내보내기 및 가져오기 문서
        </a>
        에 있습니다.
      </p>

      <pre><code>{GCLOUD_STEPS}</code></pre>

      <p>
        BigQuery는 중첩 열을 CSV로 쓸 수 없는데, Firestore 내보내기에서 불러온 표에는 늘 하나가 있습니다. 문서 ID를
        담은 <code>__key__</code>입니다. 그래서 먼저 쿼리로 맵과 배열을 JSON 텍스트로 바꾼 평탄한 복사본을 만들고
        그것을 추출합니다.
      </p>

      <pre><code>{GCLOUD_FLATTEN}</code></pre>

      <ul>
        <li>
          BigQuery는 파일 하나에 최대 1GB를 씁니다. 더 크면 <code>gs://YOUR_BUCKET/users-*.csv</code>처럼 와일드카드를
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
    question: 'Firebase 콘솔에서 Firestore 데이터를 CSV로 내보낼 수 있나요?',
    answer:
      '아니요. Firebase 콘솔의 Firestore 페이지에는 다운로드 버튼이 없습니다. 관리형 내보내기(Google Cloud 콘솔의 가져오기/내보내기 페이지 또는 gcloud firestore export)는 Firestore 고유 형식의 백업을 Cloud Storage에 씁니다. 데이터 복원용이지 스프레드시트에서 열기 위한 것이 아닙니다.',
  },
  {
    question: 'Firestore 데이터를 내보내면 비용이 드나요?',
    answer:
      '어떤 방법이든 내보내는 문서마다 최소 한 번은 읽고, Firestore는 그것을 문서 읽기로 과금합니다. 일일 무료 할당량 안에서는 비용이 없습니다. 관리형 내보내기는 추가로 프로젝트에 결제 계정이 연결돼 있어야 하고, 그 파일은 삭제하기 전까지 Cloud Storage 용량을 차지합니다.',
  },
  {
    question: '하위 컬렉션은 어떻게 내보내나요?',
    answer:
      '컬렉션 그룹으로 쿼리합니다. 콘솔에서는 쿼리 빌더의 쿼리 범위(Query scope)를 컬렉션 그룹(Collection group)으로 고릅니다. 스크립트에서는 db.collection() 대신 db.collectionGroup()을 씁니다. gcloud에서는 하위 컬렉션의 ID를 --collection-ids에 넘깁니다.',
  },
  {
    question: '대신 JSON으로 내보낼 수 있나요?',
    answer:
      '네. Firexport의 내보내기 메뉴에 JSON 내보내기가 있습니다. 스크립트는 CSV 대신 JSON.stringify(rows)를 쓰면 됩니다. BigQuery에서는 bq extract --destination_format=NEWLINE_DELIMITED_JSON이 맵과 배열을 중첩된 채로 유지합니다.',
  },
];
