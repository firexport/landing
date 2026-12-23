// Korean. The terms follow the extension's translation (firexport's utils/i18n/messages/ko.ts): 쿼리 빌더, 내보내기, Firebase
// 콘솔, 변경 로그.

import type { Messages } from './en';

export const ko: Messages = {
  site: {
    tagline: 'Firebase 콘솔에 꼭 필요했던 도구들',
    logoAlt: 'Firexport 로고',
    trademark:
      'Firebase, Cloud Firestore, Gemini, Google Chrome, Chrome Web Store, Google Sheets는 Google LLC의 상표입니다. Firexport는 Google과 제휴 관계가 없으며 Google의 보증을 받은 제품이 아닙니다.',
  },

  nav: {
    product: '제품',
    features: '기능',
    pricing: '가격',
    faq: 'FAQ',
    changelog: '변경 로그',
    roadmap: 'Firexport 이야기',
    guides: '가이드',
    blog: '블로그',
    support: '지원',
    feedback: '피드백 보내기',
    privacy: '개인정보처리방침',
    language: '언어',
    menu: '메뉴 열기/닫기',
    install: 'Chrome에 추가',
  },

  guides: {
    firestoreExport: '가장 쉬운 Firestore 내보내기',
    csv: 'Firestore를 CSV로 내보내기',
    json: 'Firestore를 JSON으로 내보내기',
    excel: 'Firestore를 Excel로 내보내기',
    authUsers: 'Firebase Auth 사용자 내보내기',
    importFirestore: 'CSV·JSON을 Firestore로 가져오기',
    renameDoc: 'Firestore 문서 이름 바꾸기',
    customClaims: 'Firebase 커스텀 클레임 설정하기',
    rulesIndexes: 'Firestore 규칙·색인 내보내기',
    emulatorImport: '프로덕션 Firestore 데이터를 에뮬레이터로 가져오기',
    enterpriseIndexes: 'Firestore Enterprise 인덱스 관리',
  },

  guidePage: {
    breadcrumb: '가이드',
    updated: '{date} 업데이트.',
    shortAnswer: '짧은 답',
    faq: 'FAQ',
    more: '다른 가이드',
    all: '모든 가이드',
    addToChrome: 'Chrome에 추가 — 무료',
  },
  guidesPage: {
    title: '가이드',
    description:
      'Firestore 데이터 내보내기·가져오기·편집, 규칙과 색인 내보내기, Firebase Auth 사용자 관리 방법.',
    groups: {
      export: 'Firestore 데이터 내보내기',
      importEdit: 'Firestore 데이터 가져오기·편집',
      rulesIndexes: '규칙과 색인',
      auth: 'Authentication',
    },
  },

  blogPage: {
    title: '블로그',
    description:
      'Firestore, Authentication, 보안 규칙 등 Firebase에 관한 글.',
    empty: '아직 글이 없습니다.',
    updated: '{date} 업데이트',
    more: '다른 글',
    all: '전체 글',
    onlyIn: '이 글은 {language}로만 제공됩니다.',
  },

  home: {
    title: 'Firexport: Firestore 내보내기·가져오기·편집',
    description:
      'Firebase 콘솔에 꼭 필요했던 도구들. CSV·JSON 내보내기와 가져오기, 문서 편집과 복원, Auth 사용자 관리까지. 무료 플랜이 있어요.',
    hero: {
      builtFor: '{firebase} 전용',
      title: 'Firebase 콘솔에 꼭 필요했던 도구들',
      description: 'AI 에이전트가 Firebase를 관리해도, 콘솔은 여전히 열게 되죠. 부족한 기능은 Firexport가 채워요.',
      cta: 'Chrome에 무료로 추가하기',
    },
    reviews: {
      title: '사용자 후기',
      storeReview: 'Chrome 웹 스토어 리뷰',
      redditUser: 'Reddit 사용자',
    },
    features: {
      title: '콘솔에 없던 기능',
      places: {
        document: '문서',
        collection: '컬렉션',
        query: '쿼리 빌더',
        script: '스크립트',
        explain: '쿼리 설명 요약',
        editor: '쿼리 편집기',
        rules: '규칙',
        indexes: '색인',
        insights: '쿼리 통계',
        users: '사용자 목록',
        user: '사용자',
      },
      close: '닫기',
      items: {
        edit: { title: '문서 통째로 편집', text: '모든 필드를 폼 하나에서 고치고, 한 번에 저장해요.' },
        history: { title: '지난 판으로 되돌리기', text: '필드만 골라 되돌리고, 지운 문서도 되살려요.' },
        copy: { title: 'JSON으로 복사', text: '클릭 한 번이면 문서가 클립보드에 담겨요.' },
        renameDoc: { title: '문서 ID 변경', text: '안에 든 하위 컬렉션까지 함께 옮겨요.' },
        goTo: { title: 'ID로 바로 이동', text: '문서 ID만 붙여넣으면 바로 열려요.' },
        import: { title: 'CSV·JSON 가져오기', text: '파일을 끌어다 놓으면 문서가 돼요.' },
        renameCollection: { title: '컬렉션 ID 변경', text: '문서는 물론 하위 컬렉션까지 전부 옮겨요.' },
        quick: { title: '퀵쿼리', text: '필터를 저장해 두고 클릭 한 번으로 실행해요.' },
        words: { title: '말로 쿼리하기', text: '찾는 걸 적으면 Gemini가 쿼리로 바꿔요.' },
        listFields: { title: '목록에 필드 표시', text: '문서마다 필드 값을 세 개까지 보여 줘요.' },
        export: { title: '쿼리 결과 내보내기', text: 'CSV, JSON, JSON Lines, YAML 중에서 골라요.' },
        chart: { title: '쿼리 결과를 차트로 보기', text: '막대, 선, 도넛 등으로 그리고 PNG·SVG로 저장해요.' },
        script: { title: '스크립트 실행하기', text: '콘솔에서 Admin SDK 코드를 실행해요. 기본은 읽기 전용이에요.' },
        explain: { title: '쿼리 설명을 한눈에', text: '읽기 횟수, 실행 시간, 색인을 카드 한 장에 모았어요.' },
        explainGemini: { title: '쿼리 설명을 Gemini에게 물어보기', text: '왜 그만큼 읽었는지, 어떻게 줄일지 쉽게 알려 줘요.' },
        builder: { title: 'Enterprise용 쿼리 빌더', text: 'Pipeline이나 MongoDB 쿼리를 폼으로 짜요.' },
        rules: { title: '규칙 내보내기', text: 'firestore.rules 파일로 바로 받아요.' },
        indexes: { title: '색인 내보내기', text: 'firestore.indexes.json 파일로 바로 받아요.' },
        insights: { title: '쿼리 통계 내보내기', text: '상위 쿼리 목록을 CSV나 JSON으로 저장해요.' },
        meter: { title: '콘솔 사용량', text: '콘솔과 Firexport의 읽기·쓰기·삭제를 세어 줘요.' },
        usersExport: { title: '사용자 내보내기', text: '전체 사용자나 검색 결과를 CSV·JSON으로 받아요.' },
        usersImport: { title: '사용자 가져오기', text: 'CSV나 JSON 파일로 여러 명을 한 번에 추가해요.' },
        addUser: { title: '고급 사용자 추가', text: 'UID, 커스텀 클레임, 제공업체까지 모든 필드를 채워요.' },
        details: { title: '사용자 정보 보기', text: '커스텀 클레임, 2단계 인증, 정확한 시각까지 보여 줘요.' },
        editUser: { title: '사용자 수정', text: '커스텀 클레임을 포함해 모든 필드를 고쳐요.' },
        userColumns: { title: '표시할 열 고르기', text: '클레임, 전화번호 등을 열로 보고 표도 넓혀요.' },
      },
    },
    compare: {
      title: 'Pro에서 달라지는 점',
      included: '포함',
      notIncluded: '미포함',
      rows: {
        projects: { label: '프로젝트', free: '활성 프로젝트 1개', pro: '모든 프로젝트' },
        rest: { label: '모든 기능' },
      },
    },
    pricing: {
      title: '무료로 시작하고, 더 필요할 때 Pro로',
      subtitle: '개인은 한 번만, 팀은 매달 결제해요.',
      audienceLabel: '이용 대상',
      audience: { personal: '개인', team: '팀' },
      comingSoon: '곧 출시',
      free: {
        name: 'Free',
        priceNote: '평생 무료',
        cta: 'Chrome에 추가하기',
        features: [
          '활성 프로젝트 1개',
          'CSV·JSON을 Firestore·Auth로 가져오기',
          'Firestore·Auth를 CSV·JSON으로 내보내기',
          '규칙을 firestore.rules로 내보내기',
          '색인을 firestore.indexes.json으로 내보내기',
          '문서 ID로 이동',
          '문서를 JSON으로 복사',
          '문서 기록·ID 변경·사용자 수정',
          '퀵쿼리',
          'Enterprise 데이터베이스용 쿼리 빌더',
          'Auth 사용자 정보',
          'Firebase 콘솔 사용량',
          '콘솔과 일관된 디자인',
        ],
      },
      pro: {
        name: 'Pro',
        personalNote: '한 번 결제, 평생 사용',
        perMember: '멤버당 / 월',
        cta: 'Pro 구매하기',
        features: [
          'Free의 모든 기능',
          '모든 프로젝트',
        ],
        refundPolicy: '7일 환불 정책',
        activateUpTo: '여러 기기에서 브라우저 연결 계정 최대 {limit}개 활성화',
        teamFeatures: [
          '멤버마다 Pro의 모든 기능',
          '팀 라이선스를 한곳에서 관리',
          '멤버 수만큼 매달 결제',
        ],
        teamInterest: '팀에서 쓰고 싶다면 {email}로 메일 주세요.',
      },
    },
    faqTitle: '자주 묻는 질문',
    faq: {
      free: {
        question: 'Firexport는 무료인가요?',
        lines: [
          '네. Free 플랜은 기간 제한 없이 모든 기능을 활성 프로젝트 1개에서 쓸 수 있어요.',
          'Pro는 모든 프로젝트에서 쓸 수 있어요. 개인은 한 번만 결제하면 되고, 팀용 월 요금제는 곧 나와요.',
        ],
      },
      google: {
        question: 'Firexport는 왜 Google 계정 권한을 요청하나요?',
        lines: [
          '내보내기와 보기 기능은 콘솔 페이지만으로 동작해서 권한이 필요 없어요. 가져오기, 한 번에 저장하는 문서 편집, ID 변경, 문서 기록, 스크립트, 쿼리 설명에서 색인 만들기, 사용자 수정, 고급 사용자 추가는 Google API를 거치기 때문에, 이 기능을 쓸 때 Google 계정 권한을 요청해요. 쿼리 편집기 결과를 내보내거나 차트로 볼 때 콘솔이 잘라 보낸 긴 값을 원본으로 채우는 것도 마찬가지예요.',
          '이 기능들은 그 계정의 권한으로 동작해서 보안 규칙이 적용되지 않아요. 액세스 토큰은 브라우저에 보관되고, Google 외에는 어디로도 보내지 않아요.',
        ],
      },
      reads: {
        question: 'Firexport를 쓰면 Firestore 읽기·쓰기 비용이 드나요?',
        lines: [
          '쿼리 결과를 내보내거나 차트로 볼 때는 읽기가 추가로 발생하지 않아요. 쿼리를 실행할 때 콘솔이 이미 그 문서들을 읽었으니까요. 규칙, 색인, 쿼리 통계를 내보낼 때는 데이터베이스에서 아무것도 읽지 않아요.',
          '예외가 하나 있고, 직접 고를 때만 해당돼요. 콘솔의 쿼리 편집기는 긴 값을 끝까지 보내지 않는데, 내보내거나 차트로 볼 때 원본으로 채우면 잘린 값이 있는 문서를 한 번씩 읽어요.',
          '가져오기, 편집, ID 변경, 되돌리기는 프로젝트에 데이터를 쓰는 작업이라 일반 쓰기와 똑같이 과금돼요. 문서 기록은 판 하나당 읽기 1회이고, 퀵쿼리도 일반 쿼리와 똑같이 읽기가 발생해요. 스크립트는 코드가 하는 만큼 읽고 써요. Gemini에게 데이터베이스 구조를 알려 주려고 문서 몇 개를 읽고, 스캔하기는 읽기 2,000회에서 멈춰요.',
        ],
      },
      data: {
        question: 'Firexport는 어떤 정보를 수집하나요?',
        answer:
          'Firexport는 사용 분석 데이터를 Mixpanel로 보내요. 여기에는 Firebase 콘솔에 로그인한 이메일 주소와 콘솔 페이지 주소가 포함돼요. 내보낸 파일은 브라우저 안에서 만들어지고, 어디에도 업로드되지 않아요. 수집하는 항목은 {link}에 모두 나와 있어요.',
      },
      collection: {
        question: '컬렉션 전체나 하위 컬렉션도 내보낼 수 있나요?',
        lines: [
          '컬렉션 전체는 가능해요. 쿼리 빌더에서 한도 없이 컬렉션을 쿼리한 뒤 내보내기를 누르세요. 결과가 여러 페이지여도 Firexport가 전부 저장해요.',
          '하위 컬렉션은 포함되지 않아요. 하위 컬렉션마다 따로 쿼리하거나, 컬렉션 그룹 쿼리를 실행하고 설정에서 ‘문서 경로 포함’을 켜세요.',
        ],
      },
      excel: {
        question: '내보낸 파일을 Excel이나 Google Sheets에서 열 수 있나요?',
        lines: [
          '네. CSV 파일은 두 프로그램 모두에서 글자가 깨지지 않고 열려요. Excel에서 한 행이 한 칸에 몰려 보이면 설정에서 구분자를 세미콜론으로 바꾸세요.',
          'Excel과 Google Sheets는 CSV를 열 때 000111 같은 ID를 숫자로 바꿔 버려요. 적힌 그대로 두려면 파일을 가져오기로 불러온 뒤 그 열을 텍스트 형식으로 지정하세요.',
        ],
      },
      noButton: {
        question: '내보내기 버튼이 안 보여요. 무엇을 확인하면 되나요?',
        lines: [
          'Firexport를 설치하기 전부터 열려 있던 콘솔 탭이라면 새로고침하세요.',
          'Firestore의 기본 화면인 패널 뷰에는 내보내기 버튼이 없어요. 쿼리 빌더로, Enterprise 데이터베이스라면 쿼리 편집기로 전환하세요.',
          '쿼리 결과가 나오기 전에는 내보내기 버튼이 꺼져 있어요.',
        ],
      },
      agents: {
        question: 'AI 에이전트도 Firexport를 쓸 수 있나요?',
        lines: [
          '에이전트가 직접 호출하는 도구로는 쓸 수 없어요. Firexport에는 API도, CLI도, MCP 서버도 없어요. Firebase 콘솔을 쓰는 사람을 위해 콘솔에 버튼과 화면을 더할 뿐이에요. 에이전트는 Firebase MCP 서버, Firebase CLI, Admin SDK 스크립트 같은 도구로 작업해요.',
        ],
      },
      lifetime: {
        question: '평생 라이선스를 구매했어요. 달라지는 게 있나요?',
        lines: ['아니요. 평생 라이선스가 바로 개인 Pro예요. 앞으로 나올 기능까지 모두 포함해 평생 쓸 수 있어요.'],
      },
      browsers: {
        question: '어떤 브라우저에서 쓸 수 있나요?',
        lines: ['Chrome을 비롯한 Chromium 기반 브라우저에서 쓸 수 있어요. Safari와 Firefox는 지원하지 않아요.'],
      },
      feedback: {
        question: '피드백이나 버그 제보는 어떻게 하나요?',
        answer: '{form}으로 남기거나 {email}로 메일 주세요. 개발자에게 바로 전달돼요.',
        formLink: '피드백 양식',
        shipped: '이미 반영된 내용은 {changelog}에서 볼 수 있어요.',
        changelogLink: '변경 로그',
      },
    },
    privacyLink: '개인정보처리방침',
    ctaTitle: '콘솔에 없던 도구, 지금 더해 보세요',
    ctaDescription: '무료예요. 다음에 Firebase 콘솔을 열면 바로 쓸 수 있어요.',
  },

  englishOnly: {
    changelog: '릴리스 노트는 영어로 작성됩니다.',
    privacy: '이 개인정보처리방침은 영어로만 제공됩니다.',
    guide: '이 가이드는 영어로만 제공됩니다.',
  },

  uninstalled: {
    title: 'Firexport 삭제됨',
    heading: 'Firexport가 삭제되었습니다',
    lead: '아쉽지만 안녕히 가세요. 왜 삭제하셨는지 알려 주실 수 있나요? 답변은 개발자에게 바로 전달되며 30초면 충분합니다.',
    reinstall: '실수로 삭제하셨나요? {link}',
    reinstallLink: 'Chrome 웹 스토어에서 다시 설치',
    questions: '문의나 버그 제보는 {email}',
    cloudBackup: 'Google 계정으로 로그인했다면 Firexport를 제거해도 클라우드 저장에 저장된 것은 지워지지 않습니다. 24개월 동안 바뀌지 않으면 삭제되며, 그 전에 삭제하려면 그 Google 계정 주소로 {email} 에 메일을 보내 주세요.',
    survey: {
      reasonLegend: 'Firexport를 삭제한 이유가 무엇인가요?',
      reasons: {
        export_button_not_found: '내보내기 버튼을 찾지 못했어요',
        nothing_in_console: 'Firebase 콘솔에 아무것도 나타나지 않았어요',
        did_not_know_how: '사용법을 모르겠어요',
        needs_paid_license: '유료 라이선스가 필요해서요',
        export_not_what_needed: '필요한 데이터가 내보내지지 않았어요',
        needed_once: '한 번만 필요했어요',
        just_trying: '그냥 써 본 거예요',
        other: '기타',
      },
      otherLabel: '기타 이유',
      otherPlaceholder: '자세히 알려 주세요',
      pickOne: '하나 이상 선택해 주세요.',
      surfaceLegend: 'Firestore를 어디서 사용하시나요?',
      surfaces: {
        firebase_console: 'Firebase 콘솔 (console.firebase.google.com)',
        cloud_console: 'Google Cloud 콘솔 (console.cloud.google.com)',
        both: '둘 다',
      },
      commentLabel: '그 밖에 알려 주실 것이 있나요?',
      commentPlaceholder: '무엇을 내보내려 하셨나요? 무엇이 걸림돌이었나요?',
      emailLabel: '답장을 원하시면 이메일을 남겨 주세요',
      emailPlaceholder: 'you@example.com',
      send: '보내기',
      sending: '보내는 중…',
      failed: '답변이 전송되지 않았습니다. 다시 시도하거나 {email}로 메일을 보내 주세요.',
      thanksTitle: '감사합니다',
      thanksBody: '답변은 개발자에게 바로 전달됩니다. 이메일을 남기셨다면 답장을 받으실 수 있습니다.',
    },
  },

  feedback: {
    title: '피드백 보내기',
    description: 'Firexport의 버그를 알리거나 아이디어를 제안하거나 궁금한 점을 물어보세요. 메시지는 개발자에게 바로 전달됩니다.',
    lead: '버그, 아이디어, 궁금한 점이 있나요? 개발자에게 바로 전달됩니다.',
    kindLegend: '주제',
    kinds: { bug: '버그', idea: '아이디어', question: '질문', other: '기타' },
    messageLabel: '내용',
    messagePlaceholder: '무슨 일이 있었나요? 무엇이 있으면 좋을까요?',
    emailLabel: '답장을 원하시면 이메일을 남겨 주세요',
    emailPlaceholder: 'you@example.com',
    send: '보내기',
    sending: '보내는 중…',
    failed: '메시지가 전송되지 않았습니다. 다시 시도하거나 {email}로 메일을 보내 주세요.',
    thanksTitle: '감사합니다',
    thanksBody: '메시지가 개발자에게 전달됐습니다. 이메일을 남기셨다면 그 주소로 답장을 드립니다.',
    sendAnother: '하나 더 보내기',
    orEmail: '메일이 편하신가요? {email}',
  },

  welcome: {
    title: 'Firexport 설치됨',
    heading: 'Firexport 준비 완료!',
    lead: 'Firebase 콘솔에 새 버튼이 생겨요. 각각 무엇을 하는지 볼까요?',
    openConsole: 'Firebase 콘솔 열기',
    questions: '궁금한 점은 {email}',
  },

  error: {
    notFoundTitle: '404 페이지를 찾을 수 없습니다',
    notFoundText: '이 페이지를 찾을 수 없습니다.',
    serverErrorTitle: '500 서버 오류',
    serverErrorText: '문제가 발생했습니다.',
  },
};
