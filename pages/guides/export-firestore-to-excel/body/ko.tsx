import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Link from '@/components/shared/Link';
import { guidePath } from '@/data/config/guides';
import { INSTALL_URL, exportScript, firexportInUse, guide } from '../shared';

// Korean. The console's and Excel's controls are named in Korean with the English name in parentheses (both follow a
// language setting and may be English).
const CSV_PROBLEMS: Array<{ symptom: React.ReactNode; cause: React.ReactNode; fix: React.ReactNode }> = [
  {
    symptom: <>악센트 문자나 비라틴 문자가 깨짐: “José Müller”가 “JosÃ© MÃ¼ller”로 보임</>,
    cause: <>CSV가 바이트 순서 표시(BOM) 없는 UTF-8이라 Excel이 시스템의 기본 인코딩으로 읽음</>,
    fix: <>BOM으로 시작하는 CSV를 쓰거나(Firexport의 CSV가 그렇습니다) <strong>파일 원본(File Origin)</strong>을 65001: 유니코드(UTF-8)로 설정</>,
  },
  {
    symptom: <>모든 행이 A열 하나에 들어감</>,
    cause: <>사용 지역의 목록 구분 기호가 세미콜론인데(유럽에서 흔함) 파일은 쉼표를 씀</>,
    fix: <><strong>구분 기호(Delimiter)</strong>를 쉼표로 설정</>,
  },
  {
    symptom: <>“00123”이 123이 되고, 20자리 ID가 1.23457E+19가 됨</>,
    cause: <>Excel은 숫자처럼 보이는 것을 전부 숫자로 바꾸고, 숫자는 15자리까지만 유지함</>,
    fix: <>데이터 형식 검색을 <strong>데이터 형식을 검색하지 않음(Do not detect data types)</strong>으로 설정해 모든 열이 텍스트로 들어오게 함</>,
  },
  {
    symptom: <>타임스탬프가 날짜가 아니라 텍스트로 정렬됨</>,
    cause: <>바로 열면 Excel은 2026-08-24T04:16:09Z 같은 ISO 8601 텍스트를 텍스트로 둠. 형식 검색을 끄면 모든 열이 텍스트임</>,
    fix: <><strong>데이터 변환(Transform Data)</strong>에서 그 열의 형식을 날짜/시간/표준 시간대로 바꿈</>,
  },
];

export default function Body() {
  return (
    <>
      <h1>Firestore 데이터를 Excel로 내보내는 방법</h1>

      <p className="lead">
        Excel은 Firestore를 직접 읽을 수 없으므로 어떤 길이든 파일을 거칩니다. Excel에서 여는 CSV이거나, 스크립트가
        대신 써 주는 .xlsx입니다. 파일을 얻는 것은 쉬운 부분입니다. Excel이 글자를 깨뜨리거나, 앞자리 0을 떼거나, 모든 것을
        한 열에 욱여넣지 않게 여는 것이 대부분의 사람이 막히는 지점이고, 이 가이드는 그것도 다룹니다.
      </p>

      <Updated date={guide.updated}>방법 1의 확장 프로그램 Firexport는 저희가 만든 것입니다. 방법 2에는 필요 없습니다.</Updated>

      <ShortAnswer
        items={[
          {
            when: '지금 당장 쿼리 하나의 결과만',
            what: '콘솔의 쿼리 빌더(Query builder)에서 브라우저 확장 프로그램으로 CSV를 내보낸 뒤, 데이터 > 텍스트/CSV에서(Data > From Text/CSV)로 가져옵니다.',
            anchor: 'firebase-console',
            method: '방법 1',
          },
          {
            when: '컬렉션 전체를, 숫자와 날짜의 형식까지 잡힌 채로',
            what: '.xlsx 파일을 쓰는 Admin SDK 스크립트.',
            anchor: 'admin-sdk-script',
            method: '방법 2',
          },
          {
            when: 'Excel 대신 Google Sheets',
            what: '어느 파일이든 파일 > 가져오기(File > Import)로 가져옵니다.',
            anchor: 'google-sheets',
            method: 'Google Sheets',
          },
        ]}
      />

      <h2 id="firebase-console">1. Firebase 콘솔에서 CSV를 내보낸 뒤 Excel에서 열기</h2>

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
          내려받습니다.
        </li>
        <li>
          Excel에서 <strong>데이터 &gt; 텍스트/CSV에서(Data &gt; From Text/CSV)</strong>(데이터 가져오기 및 변환 그룹)로
          가서 파일을 고르고, 미리 보기를 확인한 뒤 <strong>로드(Load)</strong>를 클릭합니다. 미리 보기가 이상하면 아래
          표가 어느 설정을 바꿀지 알려 줍니다.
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

      <p>
        Firexport의 CSV는 UTF-8 바이트 순서 표시로 시작하므로 파일을 그냥 더블클릭해도 Excel이 영어가 아닌 글자를 제대로
        읽습니다. 다만 더블클릭하면 Excel이 구분 기호와 형식을 추측하므로, 가져오기 대화상자가 더 안전한 길입니다.
        Firexport는 Excel이 날짜로 바꿀 수 있는 ISO 8601 타임스탬프를 쓰고, 콘솔이 “…”로 잘라 버린 긴 맵과 배열을
        복원합니다. 활성 프로젝트 1개에서 무료이고, Pro면 모든 프로젝트에서 쓸 수 있습니다.
      </p>

      <InstallCta slug={guide.slug}>
        다음 Firestore 쿼리를 콘솔에서 바로, Excel에서 깔끔하게 열리는 CSV로 내보내 보세요.
      </InstallCta>

      <h3 id="csv-problems">Excel이 CSV를 망가뜨릴 때</h3>

      <p>
        어떤 방법으로 내보냈든 모든 CSV에서 생기는 일입니다. 해결책은 전부{' '}
        <strong>텍스트/CSV에서(From Text/CSV)</strong> 미리 보기의 설정에 있습니다.
      </p>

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
            {CSV_PROBLEMS.map(({ symptom, cause, fix }, index) => (
              <tr key={index}>
                <td>{symptom}</td>
                <td>{cause}</td>
                <td>{fix}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>
        맵과 배열은 셀 하나에 텍스트로 들어옵니다. 셀 하나에는 값 하나가 들어가기 때문입니다. 그 필드를 열로 펼쳐야
        한다면 <strong>데이터 변환(Transform Data)</strong>에서 그 열을 선택하고 <strong>구문 분석 &gt; JSON(Parse &gt; JSON)</strong>을
        쓴 뒤 확장합니다. 그러려면 모든 셀이 유효한 JSON이어야 하는데, Firexport와 아래 스크립트는 늘 그렇게 씁니다.
      </p>

      <h2 id="admin-sdk-script">2. Admin SDK 스크립트로 .xlsx 파일 쓰기</h2>

      <p>
        스크립트는 CSV 단계를 건너뛰고 Excel 통합 문서를 바로 쓸 수 있습니다. 셀마다 처음부터 올바른 형식으로, 숫자는
        숫자로, 타임스탬프는 날짜로, ID는 텍스트로 들어가서 앞자리 0이 사라지지 않습니다. Node.js와 Firestore를 읽을 수
        있는 계정이 필요합니다. 프로젝트 소유자나 편집자, 또는 Cloud Datastore 뷰어 역할입니다.
      </p>

      <ol>
        <li>
          Admin SDK와 ExcelJS 설치: <code>npm install firebase-admin exceljs</code>
        </li>
        <li>
          로컬 사용자 인증 정보로 로그인: <code>gcloud auth application-default login</code>. 서버에서는 대신{' '}
          <code>GOOGLE_APPLICATION_CREDENTIALS</code>가 서비스 계정 키를 가리키게 합니다.
        </li>
        <li>
          아래 스크립트를 <code>export-to-excel.mjs</code>로 저장하고 <code>your-project-id</code>를 바꾼 뒤{' '}
          <code>node export-to-excel.mjs users</code>를 실행합니다.
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          통합 문서에는 컬렉션 이름을 딴 시트 하나가 있고, 굵은 글씨의 고정된 머리글 행이 있습니다.{' '}
          <code>documentId</code> 열, 그다음 필드마다 열 하나입니다.
        </li>
        <li>
          타임스탬프는 <code>yyyy-mm-dd hh:mm:ss</code>로 표시되는 Excel 날짜이고 UTC입니다. 맵·배열·지오포인트는 JSON
          텍스트, 참조는 문서 경로입니다.
        </li>
        <li>
          Excel 시트 하나에는 1,048,576행이 들어가고, 스크립트는 파일을 쓸 때까지 모든 행을 메모리에 둡니다. 더 큰
          컬렉션은 <Link href={guidePath('export-firestore-to-csv')}>CSV 가이드</Link>의 gcloud와 BigQuery 경로를
          쓰세요.
        </li>
      </ul>

      <h2 id="google-sheets">Google Sheets</h2>

      <p>
        Google Sheets는 두 파일을 모두 엽니다. <strong>파일 &gt; 가져오기(File &gt; Import)</strong>로 가서 CSV나 .xlsx를
        올리고, 어디에 넣을지(새 스프레드시트, 새 시트, 현재 시트) 고릅니다.
      </p>

      <ul>
        <li>CSV라면 구분자를 <strong>쉼표</strong>로 설정합니다(또는 자동 감지로 둡니다).</li>
        <li>
          데이터에 앞자리 0이 있는 ID·전화번호·코드가 있다면{' '}
          <strong>텍스트를 숫자, 날짜, 수식으로 변환(Convert text to numbers, dates, and formulas)</strong>의 체크를
          풉니다. 그러지 않으면 Sheets가 “00123”을 123으로 바꿉니다.
        </li>
        <li>스프레드시트 하나에는 모든 시트를 합쳐 총 1,000만 개의 셀이 들어갑니다.</li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Excel이 Firestore에 직접 연결할 수 있나요?',
    answer:
      '기본 커넥터로는 안 됩니다. Excel의 데이터 가져오기에는 Firestore 원본이 없습니다. 이 가이드처럼 먼저 파일을 내보냅니다. Excel이 가져오는 CSV이거나 스크립트가 쓰는 .xlsx입니다.',
  },
  {
    question: 'CSV에서 Excel이 “JosÃ©” 같은 깨진 글자를 보여 주는 이유는 무엇인가요?',
    answer:
      '파일이 UTF-8이지만 바이트 순서 표시가 없어서 Excel이 시스템의 기본 인코딩으로 읽기 때문입니다. BOM으로 시작하는 CSV를 쓰거나(Firexport의 CSV가 그렇습니다), 데이터 > 텍스트/CSV에서(Data > From Text/CSV)로 가져오면서 파일 원본(File Origin)을 65001: 유니코드(UTF-8)로 설정하세요.',
  },
  {
    question: 'Excel이나 Google Sheets에는 행이 몇 개까지 들어가나요?',
    answer:
      'Excel 워크시트 하나에는 1,048,576행이 들어가고, 셀 하나에는 최대 32,767자가 들어갑니다. Google Sheets 스프레드시트 하나에는 총 1,000만 개의 셀이 들어갑니다. 더 큰 컬렉션은 gcloud와 BigQuery로 CSV를 내보내고 거기서 데이터를 다루세요.',
  },
  {
    question: 'Firestore 데이터를 내보내면 비용이 드나요?',
    answer:
      '어떤 방법이든 내보내는 문서마다 최소 한 번은 읽고, Firestore는 그것을 문서 읽기로 과금합니다. 일일 무료 할당량 안에서는 비용이 없습니다.',
  },
];
