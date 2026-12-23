import React from 'react';

import { SERVER_CLIENT_ID, SHA1_COMMANDS } from '../code';
import { Ext, SRC } from '../sources';

// Korean, the original of this post. The other body/<locale>.tsx say the same, with the same sections, anchors, tables
// and code blocks (the code is the one in ../code.ts): change all nine together. Checked on 2026-11-09 against the
// official docs (../sources.tsx). 28444 is in none of Google's docs and is reported only in the Flutter repository's
// issues. So the post doesn't state what 28444 means: it explains the error by its message and by the configuration
// mistakes the docs name (the signing SHA, the package name, serverClientId). Console controls are named in Korean with
// the English name in parentheses (the console's language follows the account and may be English).

export default function Body() {
  return (
    <>
      <p className="lead">
        옛 Google 로그인 SDK의 <code>ApiException: 10</code>과 Credential Manager의{' '}
        <code>[28444] Developer console is not set up correctly</code>는 같은 설정 문제입니다. 로그인을 요청한 앱(패키지
        이름과 이 빌드에 서명한 인증서의 SHA-1)이나 앱이 넘긴 웹 클라이언트 ID가 프로젝트에 등록된 값과 맞지 않는다는
        뜻입니다. 코드가 아니라 등록값을 고치면 됩니다. 먼저 지금 실행 중인 빌드에 서명한 키의 SHA-1이 Firebase에 있는지
        확인하세요.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">요약</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>이름만 다른 같은 오류입니다.</strong> 10은 옛 SDK의 <code>DEVELOPER_ERROR</code>이고, 28444는
            Credential Manager가 돌려주는 같은 뜻의 메시지입니다. 원인은 패키지 이름, 서명 SHA-1, 웹 클라이언트 ID 중
            하나입니다. <a className="underline underline-offset-2" href="#same-error">오류 구별</a>
          </li>
          <li>
            <strong>실행 중인 빌드에 서명한 키의 SHA-1을 등록합니다.</strong> 디버그 키, 업로드 키, Google Play의 앱 서명
            키는 모두 다릅니다. <a className="underline underline-offset-2" href="#sha1">빌드별 SHA-1</a>
          </li>
          <li>
            <strong>
              <code>serverClientId</code>에는 웹 클라이언트 ID를 넣습니다.
            </strong>{' '}
            Android 클라이언트 ID가 아닙니다. <a className="underline underline-offset-2" href="#client-id">넣을 값</a>
          </li>
          <li>
            <strong>옛 SDK는 2026년 8월에 제거됐습니다.</strong> Credential Manager에서는 같은 설정 오류가 사용자의
            취소처럼 보이기도 합니다. <a className="underline underline-offset-2" href="#credential-manager">옮길 때</a>
          </li>
        </ul>
      </div>

      <h2 id="same-error">오류 구별</h2>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>오류</th>
              <th>나오는 곳</th>
              <th>뜻</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>ApiException: 10</code>
              </td>
              <td>옛 Google Sign-In for Android</td>
              <td>
                <code>DEVELOPER_ERROR</code>. 앱 설정이 잘못됐습니다.
              </td>
            </tr>
            <tr>
              <td>
                <code>[28444] Developer console is not set up correctly.</code>
              </td>
              <td>
                Credential Manager. Flutter <code>google_sign_in</code> 7에서는{' '}
                <code>GoogleSignInExceptionCode.unknownError</code>
              </td>
              <td>문서에 없는 코드입니다. 메시지대로 OAuth 설정이 앱과 맞지 않습니다.</td>
            </tr>
            <tr>
              <td>누르지 않았는데 취소됨</td>
              <td>
                Credential Manager(<code>GetCredentialCancellationException</code>, Flutter <code>canceled</code>)
              </td>
              <td>설정 오류가 취소로 보고되기도 합니다.</td>
            </tr>
            <tr>
              <td>
                <code>ApiException: 12500</code>
              </td>
              <td>옛 Google Sign-In for Android</td>
              <td>Firebase 문서에 따르면 지원 이메일을 넣지 않았거나 SHA 키가 빠졌습니다.</td>
            </tr>
            <tr>
              <td>
                <code>NoCredentialException</code>
              </td>
              <td>Credential Manager</td>
              <td>
                설정 문제가 아닙니다. 기기에 Google 계정이 없거나, 이 앱에 로그인한 적 있는 계정만 보여 주는 설정입니다(
                <a href="#credential-manager">아래</a>).
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        앞의 세 가지는 원인이 같습니다. Flutter 플러그인 문서(<Ext href={SRC.flutterAndroid}>google_sign_in_android</Ext>
        )는 설정 오류의 흔한 원인으로 빌드의 서명 SHA 누락이나 오류, 서버 쪽에 등록한 패키지 이름 오류,{' '}
        <code>serverClientId</code> 누락이나 오류를 꼽습니다. 이 순서대로 확인하세요.
      </p>

      <h2 id="sha1">이 빌드에 서명한 키의 SHA-1</h2>

      <p>
        Google은 로그인을 요청한 앱을 패키지 이름과 APK에 서명한 인증서의 SHA-1로 알아봅니다. 패키지 이름은{' '}
        <code>build.gradle</code>의 <code>applicationId</code>(빌드 타입에 붙인 접미사 포함)이고, Firebase에 등록한
        Android 앱의 것과 같아야 합니다. 서명은 앱을 어떻게 설치했느냐에 따라 다릅니다.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>설치한 빌드</th>
              <th>서명한 키</th>
              <th>SHA-1 확인</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Android Studio에서 실행한 디버그 빌드</th>
              <td>이 컴퓨터의 디버그 키스토어(컴퓨터마다 다름)</td>
              <td>
                <code>signingReport</code>의 debug 항목
              </td>
            </tr>
            <tr>
              <th scope="row">직접 서명해 설치한 릴리스 빌드</th>
              <td>내 업로드(릴리스) 키</td>
              <td>
                <code>signingReport</code>의 release 항목
              </td>
            </tr>
            <tr>
              <th scope="row">Google Play에서 받은 앱(모든 트랙)</th>
              <td>Google이 가진 앱 서명 키</td>
              <td>Play Console의 Play 앱 서명 관리(Manage Play app signing) 페이지</td>
            </tr>
            <tr>
              <th scope="row">내부 앱 공유(Internal app sharing)로 받은 앱</th>
              <td>Play의 내부 테스트 인증서</td>
              <td>Play Console의 내부 앱 공유 페이지, 내부 테스트 인증서(Internal test certificate)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <pre>
        <code>{SHA1_COMMANDS}</code>
      </pre>

      <p>
        찾은 SHA-1을 Firebase 콘솔의 프로젝트 설정(Project settings) &gt; 일반(General) &gt; 내 앱(Your apps)에서 Android
        앱의 SHA 인증서
        지문(SHA certificate fingerprints)에 추가하고, <code>google-services.json</code>을 다시 받아 교체합니다. Firebase가
        그 지문의 Android OAuth 클라이언트를 만들어 줍니다. 쓰는 키를 모두 등록해 두면 어떤 경로로 설치해도 로그인됩니다.
      </p>

      <ul>
        <li>
          <strong>직접 설치하면 되는데 Play에서 받으면 실패한다면</strong> 앱 서명 키가 빠진 것입니다. Play는 업로드 키가
          아니라 Google이 가진 앱 서명 키로 다시 서명합니다.
        </li>
        <li>
          <strong>새로 만든 앱은</strong> 기본적으로 Play가 키 세 개로 서명합니다(quantum-ready 서명). 이때 Play Console
          도움말은 지문 셋을 모두 API 제공자에 등록하라고 안내합니다.
        </li>
        <li>
          <strong>같은 패키지 이름과 SHA-1 쌍은</strong> 모든 Firebase·Google Cloud 프로젝트를 통틀어 한 곳에만 등록할 수
          있습니다. 개발용과 운영용 프로젝트를 나눠 쓴다면 빌드마다 패키지 이름을 다르게 두세요.
        </li>
      </ul>

      <h2 id="client-id">serverClientId에는 웹 클라이언트 ID</h2>

      <p>
        <code>serverClientId</code>에는 Google Cloud 프로젝트의 웹 애플리케이션 OAuth 클라이언트 ID를 넣습니다. Google ID
        토큰의 수신자(audience)로 쓰이는 값이라 Android 클라이언트 ID를 넣으면 안 됩니다. Firebase 프로젝트라면{' '}
        <code>google-services.json</code>에서 <code>client_type</code>이 3인 항목이고, google-services 플러그인이{' '}
        <code>R.string.default_web_client_id</code>로 만들어 줍니다.
      </p>

      <pre>
        <code>{SERVER_CLIENT_ID}</code>
      </pre>

      <ul>
        <li>
          <strong>
            Flutter <code>google_sign_in</code> 7은
          </strong>{' '}
          <code>google-services.json</code>에 웹 클라이언트 항목이 있으면 <code>serverClientId</code> 없이도 그 값을
          읽습니다. 항목이 없다면 Firebase 프로젝트에 웹 앱을 추가하고 파일을 다시 받으세요. Android에서는{' '}
          <code>clientId</code>를 쓰지 않습니다.
        </li>
        <li>
          <strong>6.x에서 7로 올린 뒤 28444가 처음 나왔다면</strong> <code>serverClientId</code>를 의심하세요. Flutter
          팀은 6.x가 쓰던 옛 SDK가 이 값을 늘 검사하지는 않아서, 잘못된 값으로도 동작했을 수 있다고 설명합니다(
          <Ext href={SRC.flutterIssue}>flutter/flutter #174319</Ext>).
        </li>
      </ul>

      <h2 id="credential-manager">옛 SDK에서 Credential Manager로 옮길 때</h2>

      <p>
        옛 Google Sign-In for Android의 API는 <code>play-services-auth</code> 22.0.0(2026년 8월 26일)에서 제거됐습니다.
        이 버전 이상을 쓰면 <code>GoogleSignInClient</code>로 짠 로그인 코드는 컴파일되지 않으니 Credential Manager로
        옮기세요.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>옛 SDK</th>
              <th>Credential Manager</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>GoogleSignInClient</code>의 로그인 화면
              </td>
              <td>
                <code>GetSignInWithGoogleOption</code>(버튼) 또는 <code>GetGoogleIdOption</code>(하단 시트)
              </td>
            </tr>
            <tr>
              <td>
                <code>silentSignIn()</code>
              </td>
              <td>
                <code>GetGoogleIdOption</code>에 <code>setFilterByAuthorizedAccounts(true)</code>,{' '}
                <code>setAutoSelectEnabled(true)</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>requestIdToken(webClientId)</code>
              </td>
              <td>
                <code>serverClientId</code>에 같은 웹 클라이언트 ID
              </td>
            </tr>
            <tr>
              <td>
                <code>signOut()</code>
              </td>
              <td>
                <code>clearCredentialState()</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>ApiException: 10</code>
              </td>
              <td>
                <code>[28444] Developer console is not set up correctly</code> 또는 취소
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul>
        <li>
          <strong>
            <code>setFilterByAuthorizedAccounts</code>의 기본값은 <code>true</code>입니다.
          </strong>{' '}
          이 앱에 로그인한 적 없는 사용자에게는 <code>NoCredentialException</code>이 나니, 가입과 첫 로그인에는{' '}
          <code>false</code>로 두거나 버튼 흐름을 쓰세요.
        </li>
        <li>
          <strong>에뮬레이터에서는 Google 계정에 로그인해 둡니다.</strong> Google APIs가 들어간 시스템 이미지를 쓰세요.
          기기에 계정이 없으면 <code>NoCredentialException</code>이 납니다.
        </li>
      </ul>

      <h2 id="sources">출처</h2>

      <ul>
        <li>
          <Ext href={SRC.statusCodes}>CommonStatusCodes.DEVELOPER_ERROR</Ext>,{' '}
          <Ext href={SRC.releases}>Play 서비스 출시 노트</Ext>: 10의 뜻, Google Sign-In API 제거
        </li>
        <li>
          <Ext href={SRC.migration}>옛 Google Sign-In에서 옮기기</Ext>,{' '}
          <Ext href={SRC.implementation}>Credential Manager로 Sign in with Google 구현</Ext>,{' '}
          <Ext href={SRC.troubleshooting}>Credential Manager 문제 해결</Ext>
        </li>
        <li>
          <Ext href={SRC.firebaseGoogle}>Android에서 Google로 인증(Firebase)</Ext>,{' '}
          <Ext href={SRC.firebaseFaq}>Firebase Android 문제 해결 FAQ</Ext>,{' '}
          <Ext href={SRC.servicesPlugin}>google-services 플러그인</Ext>,{' '}
          <Ext href={SRC.firebaseFingerprints}>SHA 지문과 OAuth 클라이언트(Firebase 도움말)</Ext>
        </li>
        <li>
          <Ext href={SRC.oauthClients}>OAuth 클라이언트(Google Cloud 도움말)</Ext>,{' '}
          <Ext href={SRC.clientAuth}>SHA-1 확인</Ext>, <Ext href={SRC.playSigning}>Play 앱 서명</Ext>,{' '}
          <Ext href={SRC.internalSharing}>내부 앱 공유</Ext>
        </li>
        <li>
          <Ext href={SRC.flutterAndroid}>google_sign_in_android</Ext>,{' '}
          <Ext href={SRC.flutterIssue}>flutter/flutter #174319</Ext>(28444 보고),{' '}
          <Ext href={SRC.codelab}>Sign in with Google Codelab</Ext>
        </li>
      </ul>
    </>
  );
}
