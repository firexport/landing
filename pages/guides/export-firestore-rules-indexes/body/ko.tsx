import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import { CLI_STEPS, FIREBASE_JSON, INSTALL_URL, guide, indexesExport, rulesExport } from '../shared';

// Korean. Console controls are named in Korean with the English name in parentheses (the console's language follows the
// account and may be English).
export default function Body() {
  return (
    <>
      <h1>Firestore 보안 규칙과 색인을 내보내는 방법</h1>

      <p className="lead">
        Firebase 콘솔은 Firestore 보안 규칙을 편집기에, 색인을 표에 보여 주지만 둘 중 어느 것도 파일로 저장하는 버튼은
        없습니다. Firebase CLI가 배포하는 파일은 <code>firestore.rules</code>와{' '}
        <code>firestore.indexes.json</code>입니다. 이 파일을 얻는 방법은 세 가지입니다. 어느 것이 맞는지는 프로젝트
        폴더에서 배포하는지, 그리고 규칙의 어느 버전이 필요한지에 달려 있습니다.
      </p>

      <Updated date={guide.updated}>방법 1의 확장 프로그램 Firexport는 저희가 만든 것입니다. 방법 2와 3에는 필요 없습니다.</Updated>

      <ShortAnswer
        items={[
          {
            when: '규칙이나 색인을 CLI 없이 콘솔에서 파일로',
            what: '규칙(Rules) 탭과 색인(Indexes) 탭에서 브라우저 확장 프로그램으로 내보냅니다.',
            anchor: 'firebase-console',
            method: '방법 1',
          },
          {
            when: 'firebase deploy로 배포하는 프로젝트 폴더',
            what: 'firebase init firestore 또는 firebase firestore:indexes.',
            anchor: 'firebase-cli',
            method: '방법 2',
          },
          {
            when: '규칙만 한 번 받으면 될 때',
            what: '규칙(Rules) 탭에서 복사합니다.',
            anchor: 'copy-rules',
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
              <th>3. 콘솔에서 복사</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">준비</th>
              <td>Chrome 확장 프로그램 설치</td>
              <td>Node.js와 Firebase CLI</td>
              <td>없음</td>
            </tr>
            <tr>
              <th scope="row">규칙</th>
              <td>
                <code>firestore.rules</code>
              </td>
              <td>
                <code>firestore.rules</code>
              </td>
              <td>파일에 붙여 넣음</td>
            </tr>
            <tr>
              <th scope="row">이전 버전과 초안</th>
              <td>예, 편집기에 보이는 것 그대로</td>
              <td>아니요, 가장 최근에 게시된 규칙만</td>
              <td>예</td>
            </tr>
            <tr>
              <th scope="row">색인</th>
              <td>
                <code>firestore.indexes.json</code>
              </td>
              <td>
                <code>firestore.indexes.json</code>
              </td>
              <td>안 됨</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="firebase-console">1. Firexport로 Firebase 콘솔에서 내보내기</h2>

      <p>
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a>는 Firestore의 규칙(Rules) 탭과 색인(Indexes)
        탭에 <strong>내보내기</strong> 버튼을 추가하는 무료 Chrome 확장 프로그램입니다. 로그인할 것도 없고, 데이터베이스에서
        읽는 것도 없습니다. Firexport는 콘솔이 이미 보여 주는 것을 저장합니다. 활성 프로젝트 1개에서 무료이고, Pro면
        모든 프로젝트에서 쓸 수 있습니다.
      </p>

      <h3 id="rules">보안 규칙</h3>

      <ol>
        <li>
          <a href={INSTALL_URL} target="_blank" rel="noreferrer">Chrome 웹 스토어에서 Firexport</a>를 설치합니다.
        </li>
        <li>
          Firebase 콘솔에서 <strong>Firestore Database</strong> &gt; <strong>규칙(Rules)</strong>을 엽니다.
        </li>
        <li>
          이전 버전을 내보내려면 왼쪽 목록에서 그 버전을 고릅니다. 편집기에서 게시하지 않은 변경사항은 지금 상태 그대로
          내보내집니다.
        </li>
        <li>
          편집기 위 줄의 오른쪽 끝에 있는 <strong>내보내기</strong>를 클릭합니다. Firexport가 편집기의 텍스트를{' '}
          <code>firestore.rules</code>로 저장합니다.
        </li>
      </ol>

      <p>
        파일에는 주석과 빈 줄까지 편집기의 내용이 바이트 하나 다르지 않고 그대로 담깁니다.
      </p>

      <figure>
        <img
          src={rulesExport}
          alt="Firebase 콘솔의 Firestore 규칙 탭. 왼쪽에 이전 버전 목록이 있고, 규칙 편집기 위에 Firexport가 추가한 내보내기 버튼이 있다"
          width={1936}
          height={1204}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>내보내기는 편집기 위에 있으며, 왼쪽에서 고른 버전을 저장합니다.</figcaption>
      </figure>

      <h3 id="indexes">색인</h3>

      <ol>
        <li>
          <strong>Firestore Database</strong> &gt; <strong>색인(Indexes)</strong>을 엽니다.
        </li>
        <li>
          <strong>색인 추가(Add index)</strong> 옆의 <strong>내보내기</strong>를 클릭합니다.
        </li>
      </ol>

      <ul>
        <li>
          Firexport가 <code>firestore.indexes.json</code>을 저장합니다. 어느 표를 보고 있든 복합 색인과
          필드 재정의를 함께, <code>firebase firestore:indexes</code>가 출력하는 형식으로 담습니다. 이름 있는
          데이터베이스라면 파일 이름이 <code>firestore.&lt;database&gt;.indexes.json</code>입니다.
        </li>
        <li>
          CLI의 파일과 다른 점이 하나 있습니다. TTL 정책은 있고 색인 예외는 없는 필드는 들어가지 않습니다. 콘솔이 그런
          필드를 불러오지 않기 때문입니다.
        </li>
      </ul>

      <figure>
        <img
          src={indexesExport}
          alt="Firebase 콘솔의 Firestore 색인 탭. 복합 색인 목록이 있고, Firexport가 색인 추가 옆에 추가한 내보내기 버튼이 있다"
          width={1936}
          height={1124}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>내보내기는 색인 추가 옆에 있습니다. 표의 페이지를 넘겨도 데이터베이스에서 읽는 것은 없습니다.</figcaption>
      </figure>

      <InstallCta slug={guide.slug}>
        Firebase CLI를 설치하지 않고, 콘솔에서 Firestore 규칙과 색인을 내보내 보세요.
      </InstallCta>

      <h2 id="firebase-cli">2. Firebase CLI로 내려받기</h2>

      <p>
        Firebase CLI는 폴더에 Firestore를 설정할 때 두 파일을 모두 씁니다. <code>firebase init firestore</code>가
        프로젝트에 배포된 규칙과 색인을 내려받습니다. 색인만 필요하면 <code>firebase firestore:indexes</code>가{' '}
        <code>firestore.indexes.json</code>을 출력합니다. 둘 다 무료이며 Node.js가 필요합니다.
      </p>

      <pre><code>{CLI_STEPS}</code></pre>

      <ul>
        <li>
          <code>init</code>은 프로젝트와 파일 이름을 묻고, 그 파일들을 가리키는 <code>firebase.json</code>을 씁니다.
          내려받는 것은 가장 최근에 게시된 규칙이며, 이전 버전이나 게시하지 않은 초안은 받지 않습니다.
        </li>
        <li>
          <code>(default)</code>가 아닌 데이터베이스라면 <code>firestore:indexes</code>에{' '}
          <code>--database &lt;id&gt;</code>를 붙입니다. <code>init</code>은 설정할 데이터베이스를 묻지만 규칙은
          데이터베이스 이름 없이 조회하므로, <code>firestore.rules</code>가 의도한 데이터베이스에서 온 것인지
          확인하세요.
        </li>
      </ul>

      <h2 id="copy-rules">3. 콘솔에서 규칙 복사하기</h2>

      <p>
        현재 규칙을 한 번만 받으면 된다면 콘솔로 충분합니다. <strong>Firestore Database</strong> &gt;{' '}
        <strong>규칙(Rules)</strong>을 열고 편집기 안을 클릭한 뒤, Ctrl+A(Mac에서는 ⌘A)로 전체를 선택해 복사하고{' '}
        <code>firestore.rules</code>라는 파일에 붙여 넣습니다. 이전 버전을 복사하려면 먼저 왼쪽에서 그 버전을 고릅니다.
      </p>

      <p>
        색인에는 이런 지름길이 없습니다. 색인 탭은 텍스트가 아니라 표이므로, 색인을 파일로 만들려면 색인 하나하나를{' '}
        <code>firestore.indexes.json</code>에 직접 써 넣어야 합니다.
      </p>

      <h2 id="deploy">파일을 다시 배포하기</h2>

      <p>
        두 파일은 그 이름을 적어 둔 <code>firebase.json</code> 옆에 둡니다. <code>firebase init firestore</code>가 쓰는
        바로 그 파일입니다.
      </p>

      <pre><code>{FIREBASE_JSON}</code></pre>

      <p>
        그런 다음 <code>firebase deploy --only firestore</code>를 실행합니다. 둘 중 하나만 배포하려면{' '}
        <code>firestore:rules</code>나 <code>firestore:indexes</code>를 씁니다.
      </p>

      <ul>
        <li>
          파일에 없는 색인이 프로젝트에 있으면, CLI가 그 색인을 보여 주고 삭제하기 전에 묻습니다.{' '}
          <code>--force</code>는 묻지 않고 삭제합니다. 파일에 없는 TTL 정책은 삭제되지 않습니다.
        </li>
        <li>
          <code>--project</code>를 붙이면 같은 규칙과 색인을 다른 프로젝트에, 예를 들어 프로덕션에서 스테이징으로 배포할
          수 있습니다.
        </li>
        <li>배포한 규칙은 모든 클라이언트에 곧바로 적용되므로, 변경사항은 먼저 Firestore 에뮬레이터에서 시험해 보세요.</li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Firebase 콘솔에서 Firestore 보안 규칙을 내려받을 수 있나요?',
    answer:
      '버튼으로는 안 됩니다. 규칙(Rules) 탭은 규칙을 복사할 수 있는 편집기에 보여 주고, firebase init firestore는 규칙을 firestore.rules로 내려받으며, Firexport 같은 브라우저 확장 프로그램은 규칙을 firestore.rules로 저장하는 내보내기 버튼을 추가합니다.',
  },
  {
    question: 'Firestore 색인을 firestore.indexes.json으로 내보내려면 어떻게 하나요?',
    answer:
      'Firebase CLI로 firebase firestore:indexes > firestore.indexes.json을 실행하거나, Firexport로 색인(Indexes) 탭에서 그 파일을 내보냅니다. 둘 다 복합 색인과 필드 재정의를 firebase deploy가 읽는 형식으로 씁니다.',
  },
  {
    question: 'Firestore 색인을 다른 프로젝트로 복사하려면 어떻게 하나요?',
    answer:
      '원래 프로젝트에서 firestore.indexes.json을 내보낸 뒤, 다른 프로젝트의 ID를 넣어 firebase deploy --only firestore:indexes --project를 실행합니다. 새 색인은 백그라운드에서 빌드되며, 색인이 사용 설정됨(Enabled)으로 표시될 때까지 그 색인이 필요한 쿼리는 실패합니다.',
  },
  {
    question: 'Firestore 규칙의 이전 버전을 받을 수 있나요?',
    answer:
      '네, 콘솔에서 받을 수 있습니다. 규칙(Rules) 탭 왼쪽에 이전 버전이 나열됩니다. 하나를 골라 확인한 뒤 복사하거나 Firexport로 내보내면 됩니다. firebase init firestore는 가장 최근에 게시된 규칙만 내려받습니다.',
  },
  {
    question: '규칙이나 색인을 내보내면 Firestore 읽기 비용이 드나요?',
    answer:
      '아니요. 규칙과 색인 정의는 문서가 아니므로, 콘솔에서든 CLI로든 Firexport로든 저장할 때 데이터베이스에서 읽는 것이 없습니다.',
  },
];
