import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { CLI_EXPORT, CLI_IMPORT, INSTALL_URL, authUserDetails, authUsersExport, exportScript, guide } from '../shared';

// Korean. Console controls are named in Korean with the English name in parentheses (the console's language follows the
// account and may be English).
export default function Body() {
  return (
    <>
      <h1>Firebase Authentication 사용자를 내보내는 방법</h1>

      <p className="lead">
        Firebase Authentication의 사용자(Users) 탭은 프로젝트의 모든 계정을 보여 주지만 내려받을 수는 없습니다. 탭에
        있는 메뉴는 하나뿐이고, 그 안에는 비밀번호 해시 매개변수만 있습니다. 사용자를 파일로 꺼내는 방법은 세
        가지입니다. 어느 것이 맞는지는 파일의 용도에 달려 있습니다. 읽고 공유하거나 메일을 보낼 목록인지, 다른
        프로젝트로 옮기려는 것인지입니다.
      </p>

      <Updated date={guide.updated}>방법 1의 확장 프로그램 Firexport는 저희가 만든 것입니다. 방법 2와 3에는 필요 없습니다.</Updated>

      <ShortAnswer
        items={[
          {
            when: '지금 당장 스프레드시트에 넣을 사용자 목록',
            what: '사용자(Users) 탭에서 브라우저 확장 프로그램으로 내보냅니다.',
            anchor: 'firebase-console',
            method: '방법 1',
          },
          {
            when: '비밀번호까지 그대로 사용자를 다른 프로젝트로 옮길 때',
            what: 'firebase auth:export 후 firebase auth:import.',
            anchor: 'firebase-cli',
            method: '방법 2',
          },
          {
            when: '일정에 따라 돌릴 내보내기, 또는 열 구성을 직접 정하고 싶을 때',
            what: '짧은 Admin SDK 스크립트.',
            anchor: 'admin-sdk-script',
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
              <th>2. Firebase CLI</th>
              <th>3. Admin SDK 스크립트</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">준비</th>
              <td>Chrome 확장 프로그램 설치</td>
              <td>Node.js와 Firebase CLI</td>
              <td>Node.js와 Google Cloud 사용자 인증 정보</td>
            </tr>
            <tr>
              <th scope="row">형식</th>
              <td>머리글 행이 있는 CSV 또는 JSON</td>
              <td>머리글 행이 없는 CSV 또는 JSON</td>
              <td>머리글 행이 있는 CSV(또는 코드가 쓰는 형식)</td>
            </tr>
            <tr>
              <th scope="row">시각</th>
              <td>ISO 8601</td>
              <td>에포크 밀리초</td>
              <td>ISO 8601</td>
            </tr>
            <tr>
              <th scope="row">커스텀 클레임</th>
              <td>포함</td>
              <td>포함</td>
              <td>포함</td>
            </tr>
            <tr>
              <th scope="row">비밀번호 해시</th>
              <td>전혀 읽지 않음</td>
              <td>포함(편집자 또는 소유자 역할)</td>
              <td>제외</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Firexport로 Firebase 콘솔에서 내보내기</h2>

      <p>
        Firebase 콘솔의 <strong>Authentication</strong> &gt; <strong>사용자(Users)</strong>는 사용자를 표로 한
        페이지씩 보여 주지만, 그것을 내려받을 방법은 없습니다.{' '}
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a>는 그 표에 내보내기 버튼을 추가하는
        무료 Chrome 확장 프로그램입니다.
      </p>

      <ol>
        <li>
          <a href={INSTALL_URL} target="_blank" rel="noreferrer">Chrome 웹 스토어에서 Firexport</a>를 설치합니다.
        </li>
        <li>
          Firebase 콘솔에서 <strong>Authentication</strong>을 열고 <strong>사용자(Users)</strong> 탭으로 갑니다.
        </li>
        <li>
          <strong>사용자 추가(Add user)</strong> 오른쪽의 <strong>내보내기</strong>를 클릭합니다. Firexport가 표의
          모든 페이지를 훑어 CSV 파일 하나를 내려받습니다. JSON이 필요하면 버튼 옆의 <strong>⋮</strong> 메뉴를 열어{' '}
          <strong>JSON 내보내기</strong>를 고릅니다.
        </li>
      </ol>

      <figure>
        <img
          src={authUsersExport}
          alt="Firebase Authentication의 사용자 탭. Firexport가 사용자 추가 옆에 추가한 내보내기 버튼과 그 메뉴가 열려 있다"
          width={1936}
          height={1064}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>내보내기는 사용자 추가 오른쪽에 있습니다. 메뉴에 CSV와 JSON이 있습니다.</figcaption>
      </figure>

      <p>파일에 들어가는 것:</p>
      <ul>
        <li>
          사용자마다 전체 레코드가 Admin SDK의 이름 그대로 들어갑니다:{' '}
          <code>email</code>, <code>emailVerified</code>, <code>displayName</code>, <code>phoneNumber</code>,{' '}
          <code>photoURL</code>, <code>providerData</code>, <code>customClaims</code>,{' '}
          <code>multiFactor</code>, 그리고 ISO 8601(UTC)로 된 생성·로그인·토큰 시각.
        </li>
        <li>열 이름은 콘솔 언어와 상관없이 영어이므로, 어느 내보내기든 열이 같습니다.</li>
      </ul>

      <p>
        비밀번호 해시는 전혀 읽지 않으며, 사용자 데이터는 브라우저를 벗어나지 않습니다. 파일은 브라우저 안에서
        만들어지고 다운로드 폴더 말고는 어디로도 가지 않습니다. 이미 로그인한 콘솔 세션에서 동작하므로 준비할 서비스
        계정 키도, CLI도 없습니다. Chrome과 다른 Chromium 기반 브라우저에서 동작합니다. Firexport는 활성 프로젝트
        1개에서 무료이고, Pro면 모든 프로젝트에서 쓸 수 있습니다.
      </p>

      <h3 id="user-details">사용자 한 명씩 보기</h3>

      <p>
        사용자 한 명을 확인하려면 그 행에 마우스를 올립니다. 행의 동작 아이콘 맨 앞에 있는 사용자 정보 아이콘을 누르면
        전체 레코드를 담은 카드가 열립니다. 표시 이름, 이메일 인증, 제공업체, 로그인·토큰 시각, 커스텀 클레임, 2단계
        인증입니다. 카드의 복사 아이콘을 누르면 그 사용자가 JSON으로 클립보드에 복사됩니다.
      </p>

      <figure>
        <img
          src={authUserDetails}
          alt="사용자 표 옆에 열린 사용자 정보 카드. 제공업체, 로그인 시각, 커스텀 클레임, 2단계 인증 수단이 보인다"
          width={1936}
          height={1724}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>카드에는 사용자 표에 나오지 않는 정보가 보입니다.</figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        CLI도 서비스 계정 키도 없이, Firebase 사용자를 콘솔에서 바로 내보내 보세요.
      </InstallCta>

      <h2 id="firebase-cli">2. Firebase CLI로 내보내기</h2>

      <p>
        Firebase CLI의 <code>auth:export</code> 명령은 프로젝트의 모든 계정을 파일 하나로 내려받습니다.{' '}
        <code>auth:import</code>로 사용자를 다른 프로젝트에 옮기기 위한 명령이라 비밀번호 해시와 솔트가 들어갑니다.
        그래서 이 파일은 그 자체로 인증 정보이기도 합니다. 공유 드라이브나 이메일에 올리지 마세요. 해시와 솔트 필드를
        받으려면 프로젝트의 편집자 또는 소유자 역할이 있는 계정이 필요합니다.
      </p>

      <pre><code>{CLI_EXPORT}</code></pre>

      <ul>
        <li>
          형식은 파일 이름으로 정해집니다: <code>users.json</code> 또는 <code>users.csv</code>.
        </li>
        <li>
          CSV에는 머리글 행이 없습니다. 열은 정해진 순서로 나옵니다: UID, 이메일, 이메일 인증 여부, 비밀번호 해시,
          솔트, 이름과 사진 URL, Google·Facebook·Twitter·GitHub마다 열 네 개씩, 그다음 생성 시각, 마지막 로그인 시각,
          전화번호와 몇 가지 더. 전체 목록은 Google의{' '}
          <a href="https://firebase.google.com/docs/cli/auth?hl=ko" target="_blank" rel="noopener noreferrer">
            auth:export 참조 문서
          </a>
          에 있습니다. 시각은 에포크 밀리초입니다.
        </li>
        <li>
          JSON은 API의 이름을 그대로 씁니다: <code>localId</code>, <code>createdAt</code>,{' '}
          <code>lastSignedInAt</code>, <code>providerUserInfo</code>, 그리고 커스텀 클레임을 담은{' '}
          <code>customAttributes</code>(JSON 문자열).
        </li>
        <li>
          비밀번호는 Firebase의 scrypt로 해시된 것만 내보내집니다. 다른 알고리즘으로 가져온 뒤 한 번도 로그인하지
          않은 사용자는 해시와 솔트 필드가 비어 있습니다.
        </li>
      </ul>

      <p>
        사용자를 옮기려면 원래 프로젝트의 해시 매개변수를 넣어 파일을 다른 프로젝트로 가져옵니다(Authentication &gt;
        사용자 &gt; <strong>⋮</strong> &gt; <strong>비밀번호 해시 매개변수(Password hash parameters)</strong>).
        사용자는 UID를 그대로 유지하고 같은 비밀번호로 로그인할 수 있습니다.
      </p>

      <pre><code>{CLI_IMPORT}</code></pre>

      <h2 id="admin-sdk-script">3. Admin SDK 스크립트로 내보내기</h2>

      <p>
        열 구성을 직접 정하거나 내보내기를 일정에 따라 돌리고 싶다면, Firebase Admin SDK를 쓰는 짧은 Node.js
        스크립트면 됩니다. 모든 사용자를 나열해 머리글 행이 있는 CSV로 씁니다. 사용자를 읽을 수 있는 계정이
        필요합니다. 프로젝트 소유자나 편집자, 또는 Firebase Authentication 뷰어 역할입니다.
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
          아래 스크립트를 <code>export-users.mjs</code>로 저장하고 <code>your-project-id</code>를 바꾼 뒤{' '}
          <code>node export-users.mjs</code>를 실행합니다.
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          API가 “requires a quota project”라며 호출이 실패하면{' '}
          <code>gcloud auth application-default set-quota-project your-project-id</code>를 실행한 뒤 다시
          시도하세요.
        </li>
        <li>
          <code>listUsers</code>는 가입일 순이 아니라 UID 순으로 사용자를 돌려줍니다. 가입일 순이 필요하면 행을
          정렬하세요.
        </li>
        <li>
          SDK는{' '}
          <code>firebaseauth.configs.getHashConfig</code> 권한이 있는 계정에만 비밀번호 해시를 돌려주며, 이
          스크립트는 어느 쪽이든 해시를 넣지 않습니다. 비밀번호까지 옮기려면 방법 2를 쓰세요.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Firebase 콘솔에서 Authentication 사용자를 내보낼 수 있나요?',
    answer:
      '아니요. 사용자(Users) 탭에는 검색창, 사용자 추가(Add user), 새로고침 버튼, 그리고 비밀번호 해시 매개변수(Password hash parameters) 하나만 든 메뉴가 있을 뿐입니다. 사용자를 파일로 받으려면 Firebase CLI(firebase auth:export), Admin SDK, 또는 그 탭에 내보내기 버튼을 추가하는 브라우저 확장 프로그램이 필요합니다.',
  },
  {
    question: 'Firebase에서 모든 사용자의 이메일 목록을 얻으려면 어떻게 하나요?',
    answer:
      '사용자를 내보낸 뒤 이메일 열만 남기면 됩니다. Admin SDK 스크립트에서는 listUsers에서 user.email을 모읍니다.',
  },
  {
    question: '내보낸 파일에 사용자의 비밀번호가 들어 있나요?',
    answer:
      '평문 비밀번호는 어떤 방법으로도 얻을 수 없습니다. Firebase가 비밀번호를 저장하지 않기 때문입니다. firebase auth:export에는 비밀번호 해시와 솔트가 들어 있고, firebase auth:import는 그것으로 비밀번호가 그대로 동작하게 사용자를 옮깁니다. Firexport는 해시를 전혀 읽지 않으며, Admin SDK는 추가 권한이 있을 때만 해시를 돌려줍니다.',
  },
  {
    question: '사용자를 다른 Firebase 프로젝트로 옮기려면 어떻게 하나요?',
    answer:
      '원래 프로젝트에서 firebase auth:export users.json을 실행한 뒤, 새 프로젝트에서 --hash-algo=SCRYPT와 원래 프로젝트의 비밀번호 해시 매개변수(Password hash parameters)에 있는 해시 키, 솔트 구분자, 라운드, 메모리 비용을 넣어 firebase auth:import users.json을 실행합니다. Firexport나 스크립트로 만든, 해시가 없는 파일을 쓰면 비밀번호로 로그인하는 사용자가 모두 비밀번호를 재설정해야 합니다.',
  },
  {
    question: '내보낸 파일을 Excel이나 Google Sheets에서 열 수 있나요?',
    answer:
      '네. 여기 나온 방법은 모두 CSV를 쓰고, 두 프로그램 모두 CSV를 엽니다. Firexport의 CSV와 스크립트의 CSV는 바이트 순서 표시(BOM)로 시작하므로 Excel이 어떤 언어의 이름도 제대로 읽습니다. BOM이 없는 CSV에서 이름이 깨져 보이면 데이터 > 텍스트/CSV에서(Data > From Text/CSV)로 가져오면서 파일 원본(File Origin)을 65001: 유니코드(UTF-8)로 설정하세요.',
  },
];
