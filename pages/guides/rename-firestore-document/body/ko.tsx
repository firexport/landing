import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { INSTALL_URL, guide, renameScript } from '../shared';

// Korean. Console controls are named in Korean with the English name in parentheses (the console's language follows the
// account and may be English).
export default function Body() {
  return (
    <>
      <h1>Firestore 문서의 이름을 바꾸는 방법(ID 변경)</h1>

      <p className="lead">
        Firestore는 문서의 이름을 바꿀 수 없습니다. 문서 ID는 경로의 일부이고, Firebase 콘솔에도 SDK에도 이를 바꾸는
        방법이 없습니다. 이름을 바꾸려면 새 ID로 문서를 다시 만들고 옛 문서를 삭제해야 하며, 하위 컬렉션 안의 모든
        것도 함께 옮겨야 합니다. 문서를 삭제해도 하위 컬렉션은 건드리지 않기 때문입니다. 방법은 세 가지이며, 어느 것이
        맞는지는 문서 아래에 얼마나 많은 것이 있는지에 달려 있습니다.
      </p>

      <Updated date={guide.updated}>방법 1의 확장 프로그램 Firexport는 저희가 만든 것입니다. 방법 2와 3에는 필요 없습니다.</Updated>

      <ShortAnswer
        items={[
          {
            when: '지금 당장 문서 하나를 하위 컬렉션과 함께',
            what: '콘솔의 패널 뷰(Panel view)에서 브라우저 확장 프로그램으로 ID를 바꿉니다.',
            anchor: 'firebase-console',
            method: '방법 1',
          },
          {
            when: '아래에 문서가 250개 넘게 있거나, 이름을 바꿀 문서가 많을 때',
            what: '짧은 Admin SDK 스크립트.',
            anchor: 'admin-sdk-script',
            method: '방법 2',
          },
          {
            when: '하위 컬렉션이 없는 작은 문서를, 아무것도 설치하지 않고',
            what: '콘솔에서 수동으로 복사합니다.',
            anchor: 'by-hand',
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
              <th>3. 콘솔에서 수동으로</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">준비</th>
              <td>Chrome 확장 프로그램 설치, Google 계정 연결</td>
              <td>Node.js와 Google Cloud 사용자 인증 정보</td>
              <td>없음</td>
            </tr>
            <tr>
              <th scope="row">하위 컬렉션</th>
              <td>모든 깊이까지 옮김</td>
              <td>모든 깊이까지 옮김</td>
              <td>옛 경로에 남음</td>
            </tr>
            <tr>
              <th scope="row">필드 값</th>
              <td>정확히 그대로</td>
              <td>그대로, 단 2.0 같은 double은 정수가 됨</td>
              <td>다시 입력</td>
            </tr>
            <tr>
              <th scope="row">전부 되거나 하나도 안 됨</th>
              <td>예, 쓰기 한 번으로</td>
              <td>예, 배치 하나로(최대 10 MiB)</td>
              <td>아니요</td>
            </tr>
            <tr>
              <th scope="row">규모</th>
              <td>문서 250개까지</td>
              <td>제한 없음</td>
              <td>필드 몇 개</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Firexport로 Firebase 콘솔에서 ID 바꾸기</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a>는 Firestore 패널 뷰에서 각 문서의 ⋮ 메뉴에{' '}
        <strong>문서 ID 변경</strong>을 추가하는 무료 Chrome 확장 프로그램입니다. 문서와 그 하위 컬렉션 안의 모든 것을
        쓰기 한 번으로 새 ID에 옮기므로, 전부 되거나 하나도 되지 않습니다. 연결한 Google 계정으로 쓰므로 준비할 서비스
        계정 키도, 코드도 없습니다.
      </p>

      <ol>
        <li>
          <a href={INSTALL_URL} target="_blank" rel="noreferrer">Chrome 웹 스토어에서 Firexport</a>를 설치합니다.
        </li>
        <li>
          Firebase 콘솔에서 <strong>Firestore Database</strong> &gt; <strong>데이터(Data)</strong>를{' '}
          <strong>패널 뷰(Panel view)</strong>로 열고 문서가 있는 컬렉션을 클릭합니다.
        </li>
        <li>
          목록에서 문서 위에 마우스를 올리고 ID 왼쪽에 나타나는 ⋮를 클릭한 뒤 <strong>문서 ID 변경</strong>을
          클릭합니다.
        </li>
        <li>
          처음에는 창이 <strong>Google 계정 연결</strong>을 요청합니다. 콘솔에 로그인한 계정을 고르고 Google 창에서
          액세스를 허용합니다.
        </li>
        <li>
          <strong>새 문서 ID</strong>를 입력하고 <strong>ID 변경</strong>을 클릭합니다. 하위 컬렉션이 없는 문서는 바로
          옮겨집니다.
        </li>
        <li>
          하위 컬렉션이 있으면 Firexport가 먼저 그것을 읽고, 옮길 문서 수와 그에 드는 쓰기 횟수, 확인하는 데 쓴 읽기
          횟수를 보여 줍니다. <strong>옮기기</strong>를 클릭합니다. 그러면 콘솔이 새 ID의 문서를 엽니다.
        </li>
      </ol>

      <h3 id="what-firexport-checks">옮기기가 멈추는 경우</h3>

      <ul>
        <li>
          새 ID(또는 그 아래)에 이미 문서가 있을 때. Firexport는 절대 덮어쓰지 않습니다. 쓰기가 거부되고 아무것도 바뀌지
          않습니다.
        </li>
        <li>
          Firexport가 읽은 뒤에 문서 중 하나라도 바뀌었을 때. 그대로 쓰면 옛 내용이 새 ID에 들어가고 새 내용은 삭제되므로,
          아무것도 쓰지 않습니다. 다시 시도할 수 있습니다.
        </li>
        <li>
          문서가 250개를 넘거나, 쓰기 한 번에 담을 수 있는 크기(10 MiB)를 넘을 때. Firexport는 아무것도 쓰기 전에
          멈춥니다. 방법 2를 쓰세요.
        </li>
        <li>
          Firestore가 허용하지 않는 ID일 때: <code>/</code>가 들어 있거나, 정확히 <code>.</code> 또는{' '}
          <code>..</code>이거나, <code>__</code>로 시작하고 끝나거나, 1,500바이트를 넘는 ID. 양 끝의 공백도 ID의
          일부이므로 입력란은 공백을 지우지 않습니다.
        </li>
      </ul>

      <p>
        모든 필드는 값과 유형이 정확히 그대로 유지됩니다. Firexport는 콘솔에 표시된 것이 아니라 Firestore에서 읽은 것을
        쓰기 때문입니다. 쓰기는 연결된 계정의 권한을 쓰므로 보안 규칙이 적용되지 않습니다. 문서는 브라우저에서 Google로
        바로 가며, 저희에게는 오지 않습니다. 문서 ID 변경은 활성 프로젝트 1개에서
        무료이고, Pro면 모든 프로젝트에서 쓸 수 있습니다.
      </p>

      <InstallCta slug={guide.slug}>
        콘솔에서 바로, 하위 컬렉션까지 쓰기 한 번으로 Firestore 문서의 ID를 바꿔 보세요.
      </InstallCta>

      <h2 id="admin-sdk-script">2. Admin SDK 스크립트로 옮기기</h2>

      <p>
        아래에 문서가 250개 넘게 있는 문서나, 이름을 바꿀 문서가 많을 때는 Firebase Admin SDK를 쓰는 Node.js 스크립트로
        같은 이동을 할 수 있습니다. 아래 스크립트는 문서와 그 아래의 모든 하위 컬렉션을 읽은 뒤, 각 문서를 새 경로에
        만들고 옛 문서를 삭제합니다. 새 경로가 다른 컬렉션에 있어도 되므로, 같은 스크립트로 문서를 옮길 수도 있습니다.
        Firestore에 쓸 수 있는 계정이 필요합니다. 프로젝트 소유자나 편집자, 또는 Cloud Datastore 사용자 역할입니다.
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
          아래 스크립트를 <code>rename-document.mjs</code>로 저장하고 <code>your-project-id</code>를 바꾼 뒤{' '}
          <code>node rename-document.mjs users/alice users/alice-smith</code>를 실행합니다.
        </li>
      </ol>

      <pre><code>{renameScript.trimEnd()}</code></pre>

      <ul>
        <li>
          <code>listDocuments()</code>는 자기 필드 없이 하위 컬렉션만 있는 자리(콘솔에서 ID가 기울임꼴로 보이는 것)도
          돌려주므로, 스크립트가 그 아래의 문서까지 닿습니다. 그 자리 자체는 복사되지 않습니다. 하위 컬렉션이 새 경로에
          생기면 그 자리도 함께 나타납니다.
        </li>
        <li>
          <code>ONE_BATCH</code>를 켜 두면 모든 생성과 삭제가 배치 하나에 들어갑니다. 새 경로에 이미 문서가 있거나
          스크립트가 읽은 뒤에 문서가 바뀌었으면, Firestore가 배치를 거부하고 아무것도 쓰이지 않습니다.
        </li>
        <li>
          배치 하나에는 최대 10 MiB까지 담을 수 있습니다. 그보다 큰 트리라면 <code>ONE_BATCH</code>를{' '}
          <code>false</code>로 바꿉니다. 스크립트가 <code>BulkWriter</code>로 모두 복사하고, 모든 복사본이 쓰였을 때만
          옛 문서를 삭제합니다. 이 방식은 전부 되거나 하나도 안 되는 방식이 아니므로, 실행하는 동안 그 문서들에 쓰지
          마세요.
        </li>
        <li>
          방법 1처럼 보안 규칙을 거치지 않습니다. 타임스탬프, 참조, 지리적 위치, 바이트는 유형을 그대로 유지하고,{' '}
          <code>useBigInt</code>는 2<sup>53</sup>을 넘는 정수도 정확히 유지합니다. 다만 Admin SDK가 지키지 못하는 것이
          하나 있습니다. <code>2.0</code>처럼 소수부가 없는 double은 일반 숫자로 읽혀 정수{' '}
          <code>2</code>로 다시 쓰입니다.
        </li>
      </ul>

      <h2 id="by-hand">3. 콘솔에서 수동으로 복사하기</h2>

      <p>
        필드가 몇 개뿐이고 하위 컬렉션이 없는 문서라면 콘솔만으로 충분합니다. 서로 묶이지 않은 쓰기 두 번이 필요하고,
        모든 값을 다시 입력해야 합니다.
      </p>

      <ol>
        <li>문서를 열고 각 필드의 이름, 유형, 값을 적어 둡니다.</li>
        <li>
          같은 컬렉션에서 <strong>문서 추가(Add document)</strong>를 클릭하고 <strong>문서 ID(Document ID)</strong>에
          새 ID를 입력한 뒤, 같은 필드를 같은 유형으로 추가합니다. <strong>저장(Save)</strong>을 클릭합니다.
        </li>
        <li>
          새 문서를 확인한 다음 옛 문서의 ⋮ 메뉴를 열고 <strong>문서 삭제(Delete document)</strong>를 클릭합니다.
        </li>
      </ol>

      <p>
        입력하면서 유형을 확인하세요. 문자열 필드에 입력한 숫자는 문자열로 남고, 타임스탬프는 타임스탬프 유형으로 다시
        입력해야 합니다. 하위 컬렉션은 따라오지 않습니다. 하위 컬렉션마다 같은 방식으로 문서를 하나씩 복사해야 합니다.
      </p>

      <h2 id="what-changes">새 ID로 달라지는 것</h2>

      <p>어떤 방법으로 옮기든 새 ID의 문서는 새 문서입니다. 그래서 몇 가지가 달라집니다.</p>

      <ul>
        <li>
          <strong>생성 시각.</strong> 옮긴 문서마다 생성 시각과 업데이트 시각이 새로 정해집니다.
        </li>
        <li>
          <strong>참조.</strong> 다른 문서의 참조 필드는 여전히 옛 경로를 가리키고, <code>ownerId</code>처럼 문자열로
          저장한 ID도 마찬가지입니다. 직접 고쳐야 합니다.
        </li>
        <li>
          <strong>Cloud Functions와 리스너.</strong> 옮긴 문서마다 생성 트리거와 삭제 트리거가 실행되고, 컬렉션에
          리스너를 단 앱에는 문서 하나가 삭제되고 다른 하나가 추가된 것으로 보입니다.
        </li>
        <li>
          <strong>비용.</strong> 옮긴 문서마다 쓰기 1회와 삭제 1회가 과금되고, 문서를 찾고 읽는 데 드는 읽기가 더해집니다.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Firestore에서 문서 이름을 바꿀 수 있나요?',
    answer:
      '바로는 안 됩니다. Firestore에는 이름 바꾸기 작업이 없고, 문서 ID는 한 번 만들어지면 바꿀 수 없습니다. 이름을 바꾸려면 새 ID로 같은 데이터를 담은 문서를 만든 뒤 옛 문서를 삭제합니다. Firexport의 문서 ID 변경과 위의 Admin SDK 스크립트는 이 둘을 쓰기 한 번으로 처리합니다.',
  },
  {
    question: '문서 이름을 바꾸면 하위 컬렉션도 옮겨지나요?',
    answer:
      '하위 컬렉션도 함께 옮길 때만 그렇습니다. 하위 컬렉션은 문서의 데이터가 아니라 경로에 속하므로, 필드를 복사하면 하위 컬렉션은 옛 자리에 남고, 옛 문서를 삭제해도 하위 컬렉션은 삭제되지 않습니다. Firexport와 위의 스크립트는 모든 깊이의 하위 컬렉션을 문서와 함께 옮깁니다.',
  },
  {
    question: 'Firestore에서 컬렉션 이름을 바꿀 수 있나요?',
    answer:
      '아니요. 컬렉션은 그 안의 문서를 통해서만 존재하므로, 컬렉션 이름을 바꾸려면 모든 문서를 새 컬렉션 이름으로 옮겨야 합니다. 콘솔도 Firexport도 이를 한 번에 하지는 못합니다. 문서마다 위의 이동을 실행하는 스크립트라면 할 수 있습니다.',
  },
  {
    question: '옛 문서를 가리키던 참조는 어떻게 되나요?',
    answer:
      '이동한 뒤에는 더 이상 존재하지 않는 옛 경로를 계속 가리킵니다. Firestore는 다른 문서에 저장된 참조 필드나 ID를 고쳐 주지 않으므로, 이름을 바꾼 뒤 직접 찾아서 고쳐야 합니다.',
  },
  {
    question: 'Firestore 문서 이름을 바꾸는 데 비용이 얼마나 드나요?',
    answer:
      '옮기는 문서 하나가 쓰기 1회와 삭제 1회이고, 여기에 그 문서와 하위 컬렉션을 찾는 읽기가 더해집니다. Firexport는 옮기기를 누르기 전에 그 수를 보여 줍니다. 무료 Spark 요금제에서는 하루 쓰기 20,000회와 삭제 20,000회에서 차감됩니다.',
  },
];
