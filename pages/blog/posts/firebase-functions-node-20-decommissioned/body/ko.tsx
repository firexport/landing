import React from 'react';

import { DEPLOY_ERROR, EXT_UPDATE, FIREBASE_JSON, PACKAGE_JSON } from '../code';
import { Ext, SRC } from '../sources';

// Korean, the original of this post. The other body/<locale>.tsx say the same, with the same sections, anchors, tables
// and code blocks (the code is the one in ../code.ts): change all nine together. The dates and the behaviour were
// checked on 2026-11-09 against the official docs and the source of firebase-tools 15.35.0 (../sources.tsx). "비활성화될 수
// 있다" is the wording of Google's policy (may be disabled), and the policy gives no date.

export default function Body() {
  return (
    <>
      <p className="lead">
        2026년 10월 30일에 Cloud Functions의 Node.js 20 런타임이 종료(decommission)됐습니다. 이제 Node.js 20으로는
        함수를 새로 배포하거나 업데이트할 수 없어서 <code>firebase deploy</code>가 아래 에러로 멈춥니다. 고칠 곳은{' '}
        <code>functions/package.json</code>의 한 줄입니다. 2세대 함수만 있다면 Node.js 24로, 1세대 함수가 있다면
        Node.js 22로 올리세요.
      </p>

      <pre>
        <code>{DEPLOY_ERROR}</code>
      </pre>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">요약</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>배포만 막힌 게 아닙니다.</strong> 이미 배포한 함수는 아직 돌지만 보안 패치가 끊겼고, 정해진 날짜
            없이 비활성화될 수 있습니다. <a className="underline underline-offset-2" href="#dates">날짜와 뜻</a>
          </li>
          <li>
            <strong>한 줄을 바꾸고 다시 배포합니다.</strong> <code>engines.node</code>를 <code>{'"24"'}</code>나{' '}
            <code>{'"22"'}</code>로 바꿉니다. <code>firebase.json</code>에 <code>runtime</code>이 있으면 그쪽이
            우선합니다. <a className="underline underline-offset-2" href="#upgrade">바꾸는 법</a>
          </li>
          <li>
            <strong>2세대는 24, 1세대는 22.</strong> 1세대 함수는 Node.js 22가 마지막이라, 22가 끝나는 2027년 10월
            31일 전에 2세대로 옮겨야 합니다. <a className="underline underline-offset-2" href="#first-gen">1세대 함수</a>
          </li>
          <li>
            <strong>SDK를 올린다면 두 가지를 봅니다.</strong> <code>firebase-functions</code> 7은{' '}
            <code>functions.config()</code>를 없앴고, <code>firebase-admin</code> 14는 Node.js 22 이상에서만
            동작합니다. <a className="underline underline-offset-2" href="#sdk">SDK 버전</a>
          </li>
        </ul>
      </div>

      <h2 id="dates">날짜와 뜻</h2>

      <p>
        Google Cloud의 <Ext href={SRC.runtimeSupport}>런타임 지원 일정</Ext>입니다. 지원 중단(deprecation) 기간에는
        아직 배포할 수 있고, 종료(decommission) 뒤에는 새로 만들 수도 업데이트할 수도 없습니다.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>런타임</th>
              <th>쓸 수 있는 함수</th>
              <th>지원 중단</th>
              <th>종료</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Node.js 18</th>
              <td>1세대, 2세대</td>
              <td className="tabular-nums">2025-04-30</td>
              <td className="tabular-nums">2025-10-30</td>
            </tr>
            <tr>
              <th scope="row">Node.js 20</th>
              <td>1세대, 2세대</td>
              <td className="tabular-nums">2026-04-30</td>
              <td className="tabular-nums">
                <strong>2026-10-30</strong>
              </td>
            </tr>
            <tr>
              <th scope="row">Node.js 22</th>
              <td>1세대, 2세대</td>
              <td className="tabular-nums">2027-04-30</td>
              <td className="tabular-nums">2027-10-31</td>
            </tr>
            <tr>
              <th scope="row">Node.js 24</th>
              <td>2세대만</td>
              <td className="tabular-nums">2028-04-30</td>
              <td className="tabular-nums">2028-10-31</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>종료되면 달라지는 것입니다.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>지원 중단 기간</th>
              <th>종료 후</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">새로 배포하거나 업데이트</th>
              <td>됨</td>
              <td>안 됨</td>
            </tr>
            <tr>
              <th scope="row">이미 배포된 함수</th>
              <td>실행됨</td>
              <td>실행되지만, 비활성화될 수 있음</td>
            </tr>
            <tr>
              <th scope="row">Node.js·OS 보안 패치</th>
              <td>받음</td>
              <td>없음</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        비활성화 날짜는 정책에 없습니다. 지금 멀쩡히 도는 함수도 버그를 고치려는 순간 배포가 막히고, 언제 멈출지 알 수
        없습니다. 우회로도 없습니다. CLI의 런타임 검사를 꺼도 서버가 따로 막습니다(
        <Ext href={SRC.cliExperiments}>CLI 소스</Ext>).
      </p>

      <h2 id="upgrade">Node.js 24나 22로 올리기</h2>

      <ol>
        <li>
          <strong>함수마다 세대와 런타임을 확인합니다.</strong> <code>firebase functions:list</code>를 실행하면 Version
          열이 <code>v1</code>이면 1세대, <code>v2</code>면 2세대이고, Runtime 열이 지금 런타임입니다.
        </li>
        <li>
          <strong>버전을 고릅니다.</strong> 런타임은 함수마다가 아니라 코드베이스(보통 <code>functions</code> 폴더)마다
          하나입니다. 1세대 함수가 하나라도 있으면 22, 모두 2세대면 24를 고르세요. 24는 2028년 10월 31일까지 쓸 수
          있지만 1세대는 지원하지 않습니다. Firebase 문서의 버전 목록에는 아직 24가 없지만, Cloud의 일정표에 2세대용으로
          올라 있고 Firebase CLI는 14.26.0부터 지원합니다.
        </li>
        <li>
          <strong>
            <code>package.json</code>의 한 줄을 바꿉니다.
          </strong>{' '}
          값은 주 버전 숫자 하나입니다. <code>{'>=22'}</code>나 <code>22.x</code> 같은 범위를 쓰면 CLI가{' '}
          <code>Detected node engine ... which is not a supported version</code> 에러를 냅니다.
          <pre>
            <code>{PACKAGE_JSON}</code>
          </pre>
          <p>
            <code>firebase.json</code>에 <code>runtime</code>이 있으면 CLI는 그 값을 먼저 씁니다. 그때는 그쪽을
            바꾸세요.
          </p>
          <pre>
            <code>{FIREBASE_JSON}</code>
          </pre>
        </li>
        <li>
          <strong>로컬과 CI의 Node.js도 같은 버전으로 맞춥니다.</strong> 에뮬레이터는 설치된 Node.js로 함수를 돌립니다.
          버전이 다르면 <code>{'Your requested "node" version "24" doesn\'t match your global version "20"'}</code> 경고만
          내고 20으로 그대로 돌리므로, 테스트가 프로덕션과 다른 버전에서 돌게 됩니다.
        </li>
        <li>
          <strong>배포합니다.</strong> <code>firebase deploy --only functions</code>를 실행한 뒤{' '}
          <code>firebase functions:list</code>의 Runtime 열이 <code>nodejs24</code>(또는 <code>nodejs22</code>)로
          바뀌었는지 확인합니다.
        </li>
      </ol>

      <h2 id="sdk">SDK 버전</h2>

      <p>Node.js를 올리면서 SDK도 올린다면 아래를 확인하세요.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>패키지</th>
              <th>확인할 것</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <code>firebase-tools</code> (CLI)
              </th>
              <td>
                <code>nodejs22</code>는 13.11.0부터, <code>nodejs24</code>는 14.26.0부터 배포할 수 있습니다.
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>firebase-functions</code>
              </th>
              <td>
                6.2.0 미만에서는 최상위 <code>await</code>가 있는 ESM 코드가 Node.js 22.12 이상에서 깨집니다. 7.0.0에서{' '}
                <code>functions.config()</code>가 없어져, 호출하면 런타임 에러가 납니다.
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>firebase-admin</code>
              </th>
              <td>
                14는 Node.js 22 이상에서만 돌고, <code>firebase-functions</code> 7.3.0 이상과 함께 써야 합니다(peer
                의존성). 13은 Node.js 18 이상에서 동작합니다.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        <code>functions.config()</code>를 아직 쓴다면 <code>firebase-functions</code>는 6.x에 두고 Node.js만 올리세요.{' '}
        <code>functions.config()</code>로 배포하는 것도 2027년 3월 이후에는 실패하니, 그 전에{' '}
        <Ext href={SRC.configEnv}>환경 변수나 Secret Manager</Ext>로 옮겨야 합니다.
      </p>

      <h2 id="first-gen">1세대 함수</h2>

      <p>
        1세대 함수가 쓸 수 있는 마지막 런타임은 Node.js 22이고, 22는 2027년 10월 31일에 종료됩니다. 그 전에 2세대로
        옮겨야 합니다. Firebase CLI 15.35.0은 경고에서 22의 종료일을 2028-10-31로 보여 주지만, 기준은 Google Cloud
        일정표의 2027-10-31입니다(<Ext href={SRC.cliRuntimeTable}>CLI 소스</Ext>). 같은 이름으로는 바로 바꿀 수 없어서,
        Firebase는 2세대 함수를 새 이름으로 배포하고 트래픽을 옮긴 뒤
        1세대 함수를 지우라고 안내합니다(<Ext href={SRC.upgrade}>업그레이드 가이드</Ext>). 옮길 때 걸리는 것들입니다.
      </p>

      <ul>
        <li>
          <strong>URL이 바뀝니다.</strong> HTTP·callable·태스크 큐 함수는 새 이름이 곧 새 URL입니다. 앱과 웹훅을 새
          URL로 옮긴 뒤 <code>firebase functions:delete</code>로 옛 함수를 지웁니다.
        </li>
        <li>
          <strong>이벤트를 두 번 처리합니다.</strong> Firestore·Storage 같은 이벤트 트리거는 두 함수가 함께 있는 동안 같은
          이벤트에 둘 다 실행됩니다. 두 번 실행돼도 결과가 같게 만드세요.
        </li>
        <li>
          <strong>없는 것이 있습니다.</strong> 2세대에는 <code>functions.config()</code>와 Analytics 이벤트 트리거가
          없고, Authentication의 사용자 생성·삭제 트리거(<code>onUserCreated</code>, <code>onUserDeleted</code>)는 아직
          Preview입니다.
        </li>
        <li>
          <strong>기본값이 다릅니다.</strong> 인스턴스 하나가 요청을 기본 80개까지 동시에 처리하고, 기본 서비스 계정이
          Compute Engine 기본 서비스 계정으로 바뀝니다. 전역 변수에 요청마다 다른 값을 담거나 IAM 권한을 App Engine 기본
          서비스 계정에 줬다면 고쳐야 합니다.
        </li>
      </ul>

      <h2 id="extensions">확장 프로그램(Extensions)</h2>

      <p>
        설치한 확장 프로그램도 Cloud Functions로 돌고, 런타임은 확장 프로그램 버전이 정합니다. Firebase는 확장 프로그램을
        최신 버전으로 업데이트하라고 안내합니다.
      </p>

      <pre>
        <code>{EXT_UPDATE}</code>
      </pre>

      <p>
        확장 프로그램 서비스는 2027년 3월 31일에 종료됩니다. 설치된 확장 프로그램은 그 뒤에도 실행되지만 업데이트 같은
        관리 기능은 쓸 수 없습니다. 대부분 1세대 함수로 만들어져 있어 런타임이 종료되면 멈추거나 비활성화될 수 있으니,
        계속 쓸 기능이라면 직접 만든 함수로 옮길 계획도 세우세요.
      </p>

      <h2 id="sources">출처</h2>

      <ul>
        <li>
          <Ext href={SRC.runtimeSupport}>런타임 지원 일정</Ext>, <Ext href={SRC.releaseNotes}>Cloud Functions 출시
          노트</Ext>: 날짜, 지원 중단과 종료의 뜻, 1세대의 Node.js 22와 2세대의 Node.js 24 지원
        </li>
        <li>
          <Ext href={SRC.manageFunctions}>함수 관리(Node.js 버전 설정)</Ext>, <Ext href={SRC.faq}>Cloud Functions
          FAQ</Ext>: <code>engines</code>와 <code>runtime</code>, 확장 프로그램의 런타임
        </li>
        <li>
          Firebase CLI 15.35.0 소스: <Ext href={SRC.cliRuntimes}>런타임 검사와 에러 문구</Ext>,{' '}
          <Ext href={SRC.cliRuntimeTable}>런타임 날짜</Ext>,{' '}
          <Ext href={SRC.cliEngines}>
            <code>engines</code> 읽기
          </Ext>
          , <Ext href={SRC.cliEmulator}>에뮬레이터의 Node.js 선택</Ext>,{' '}
          <Ext href={SRC.cliExperiments}>서버 쪽 검사</Ext>
        </li>
        <li>
          <Ext href={SRC.toolsReleases}>firebase-tools</Ext>, <Ext href={SRC.functionsReleases}>firebase-functions</Ext>,{' '}
          <Ext href={SRC.adminRelease}>firebase-admin 14.0.0</Ext> 릴리스 노트, <Ext href={SRC.configEnv}>환경 구성</Ext>
        </li>
        <li>
          <Ext href={SRC.upgrade}>1세대에서 2세대로 업그레이드</Ext>, <Ext href={SRC.comparison}>세대 비교</Ext>,{' '}
          <Ext href={SRC.authEvents}>Authentication 트리거</Ext>, <Ext href={SRC.extensionsFaq}>확장 프로그램 FAQ</Ext>,{' '}
          <Ext href={SRC.extensionYaml}>extension.yaml 레퍼런스</Ext>
        </li>
      </ul>
    </>
  );
}
