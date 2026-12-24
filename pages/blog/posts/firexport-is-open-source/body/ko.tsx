import React from 'react';

import { Ext, RepositoryButton, SRC, SupportEmail } from '../links';

// Korean, the original of this post. The other body/<locale>.tsx say the same, with the same sections and links: change
// all nine together. The facts come from the README and SECURITY.md of firexport/firexport, checked on 2026-12-24.
export default function Body() {
  return (
    <>
      <p className="lead">
        2026년 12월 23일, Firexport의 코드를 GitHub에 공개했습니다. 익스텐션을 쓰는 방법은 그대로이고 Free와 Pro도 바뀌지 않습니다. 달라지는 것은 두 가지입니다. 이제 누구나
        코드를 볼 수 있고, 버그·아이디어·질문을 남길 공개된 자리가 생겼습니다.
      </p>

      <RepositoryButton />

      <h2 id="public">공개된 것</h2>

      <ul>
        <li>
          <Ext href={SRC.repository}>firexport/firexport</Ext>: 익스텐션입니다. Pro를 포함한 모든 기능의 코드가{' '}
          <Ext href={SRC.license}>GPL-3.0</Ext>(또는 그 이후 버전)으로 공개돼 있습니다.
        </li>
        <li><Ext href={SRC.landing}>firexport/landing</Ext>: 지금 보고 계신 이 웹사이트입니다. 코드는 GPL이고, 글과 이미지는 아닙니다.</li>
        <li>
          <Ext href={SRC.functions}>firexport/functions</Ext>: Firebase 콘솔이 바뀌어 Firexport가 읽지 못하는 곳이 생기면 그 보고를 받는 서버
          함수입니다.
        </li>
      </ul>

      <h2 id="check">직접 확인할 수 있는 것</h2>

      <p>Firexport는 Firebase 콘솔 안에서, 여러분의 데이터 바로 옆에서 동작합니다. 이제 무엇을 하는지 코드로 확인할 수 있습니다.</p>

      <ul>
        <li><Ext href={SRC.analytics}>무엇을 보내는지</Ext>: 사용 분석으로 보내는 항목 전부와, 그것을 보내는 코드의 위치입니다.</li>
        <li><Ext href={SRC.architecture}>어떻게 동작하는지</Ext>: 각 부분이 하는 일과 서로 주고받는 것입니다.</li>
        <li><Ext href={SRC.security}>보안 취약점을 찾았다면</Ext>: 공개 이슈 대신 비공개로 알려 주세요.</li>
      </ul>

      <h2 id="plans">Free와 Pro는 그대로입니다</h2>

      <p>
        두 플랜의 기능은 같습니다. Free는 활성 프로젝트 1개에서, 한 번 결제하는 Pro는 모든 프로젝트에서 씁니다. Pro를 확인하는 코드도 저장소에 그대로 있습니다. Pro 구매는
        Firexport를 계속 만드는 비용이 됩니다.
      </p>

      <p>
        <Ext href={SRC.build}>직접 빌드</Ext>할 수도 있습니다. 직접 빌드한 버전은 이름이 “Firexport (unofficial build)”이고, 분석 데이터를 보내지 않으며,
        Firexport의 서버에 연결하지 않습니다. Google 로그인도 없어서, 가져오기나 문서 기록처럼 로그인이 필요한 기능은 직접 OAuth 클라이언트를 만들어야 쓸 수 있습니다.
      </p>

      <h2 id="feedback">피드백은 이제 GitHub 이슈로</h2>

      <p>피드백 양식 대신 GitHub 이슈로 받습니다. 남긴 의견이 어떻게 됐는지 누구나 볼 수 있고, 같은 문제를 겪은 사람이 이어서 말할 수 있습니다. 한국어로 쓰셔도 됩니다.</p>

      <ul>
        <li><Ext href={SRC.bug}>버그 제보</Ext></li>
        <li><Ext href={SRC.idea}>아이디어 제안</Ext></li>
        <li><Ext href={SRC.question}>질문하기</Ext></li>
      </ul>

      <p>같은 이야기가 <Ext href={SRC.issues}>이미 올라와 있다면</Ext> 👍를 눌러 주세요.</p>

      <p>이슈는 공개됩니다. 구매나 라이선스 키 문의는 <SupportEmail />로 메일을 보내 주세요.</p>

      <h2 id="contribute">함께 만들기</h2>

      <p>
        풀 리퀘스트를 환영합니다. 어색한 번역 하나를 고치는 것도 좋습니다. <Ext href={SRC.contributing}>CONTRIBUTING.md</Ext>에 시작하는 방법이 있습니다. 저장소에
        스타를 눌러 주시면 다른 Firebase 개발자가 Firexport를 찾는 데 도움이 됩니다.
      </p>
    </>
  );
}
