import React from 'react';

import { InstallCta, Updated } from '@/components/guides/GuideParts';
import ChooseMethod from '../ChooseMethod';
import Ext from '../Ext';
import { SRC, guide } from '../shared';

// Korean, the original of this guide. The other body/<locale>.tsx say the same, with the same sections and anchors:
// change all nine together. Console controls are named in Korean with the English name in parentheses (the console's
// language follows the account and may be English). Written to keep readers from getting confused rather than to tell
// them more. Sources: the comment at the top of ../shared.ts.
export default function Body() {
  return (
    <>
      <h1>공식 방법보다 훨씬 쉬운 firestore export</h1>

      <p className="lead">
        백업하고 복원하려면 공식 방법(관리형 내보내기)을 쓰세요. CSV나 JSON 파일이 필요하면 Firexport가 훨씬
        간단합니다. 문서 5만 건까지는 Firexport로 충분하고, 그보다 많으면 공식 방법이 낫습니다.
      </p>

      <Updated date={guide.updated}>Firexport는 저희가 만든 Chrome 확장 프로그램입니다.</Updated>

      <h2 id="choose">목적별로 고르기</h2>

      <ChooseMethod
        labels={{
          question: '무엇이 필요한가요?',
          file: 'CSV·JSON 파일',
          backup: '백업·복원',
          analysis: 'BigQuery 분석',
          small: '5만 건 이하',
          large: '5만 건 초과',
          firexport: 'Firexport',
          firexportLines: ['콘솔에서 바로', 'CSV·JSON·YAML 파일'],
          official: '공식 방법',
          officialLines: ['관리형 내보내기, 예약 백업', 'BigQuery로 불러오기'],
        }}
      />

      <p>
        5만 건 이하 파일은 Firexport로 받고, 백업·분석·5만 건이 넘는 파일은 공식 방법을 씁니다. 실제로 Firexport로
        내보낸 1년치 중 97.6%가 1만 건 이하였습니다.
      </p>

      <h2 id="compare">공식 방법과 Firexport</h2>

      <div className="overflow-x-auto">
        <table className="[&_th]:[overflow-wrap:normal]">
          <thead>
            <tr>
              <th />
              <th>공식 방법 (관리형 내보내기)</th>
              <th>Firexport</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">필요한 것</th>
              <td>Blaze 요금제, IAM 권한, Cloud Storage 버킷, gcloud CLI</td>
              <td>Chrome, 콘솔 로그인</td>
            </tr>
            <tr>
              <th scope="row">결과물</th>
              <td>바로 열 수 없는 형식(LevelDB)</td>
              <td>CSV, JSON, JSON Lines, YAML</td>
            </tr>
            <tr>
              <th scope="row">범위</th>
              <td>데이터베이스 전체 또는 컬렉션 그룹. 전체 내보내기는 하위 컬렉션까지</td>
              <td>쿼리 하나의 결과. 하위 컬렉션은 빠집니다</td>
            </tr>
            <tr>
              <th scope="row">값</th>
              <td>원본 타입 그대로</td>
              <td>원본 값</td>
            </tr>
            <tr>
              <th scope="row">비용</th>
              <td>문서당 읽기 1회 + Cloud Storage 요금</td>
              <td>
                문서당 읽기 1회(콘솔이 쿼리할 때). Firexport가 더하는 읽기는 없습니다. 다만 Enterprise 쿼리 편집기가
                잘라 보낸 긴 값을 원본으로 채우기로 하면, 잘린 값이 있는 문서마다 1회씩 더 읽습니다
              </td>
            </tr>
            <tr>
              <th scope="row">되돌리기</th>
              <td>
                <code>gcloud firestore import</code>
              </td>
              <td>백업용이 아닙니다</td>
            </tr>
            <tr>
              <th scope="row">돌아가는 곳</th>
              <td>서버</td>
              <td>브라우저 탭. 5만 건까지 확인</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        공식 방법은 <code>gcloud firestore export gs://버킷이름</code> 한 줄로 내보내고{' '}
        <code>gcloud firestore import</code>로 되돌립니다. 가져올 때 같은 ID의 문서는 덮어씁니다.
      </p>

      <h2 id="firexport">Firexport로 파일 받기</h2>

      <ol>
        <li>
          <strong>Firestore Database</strong>에서 <strong>패널 뷰(Panel view)</strong>를{' '}
          <strong>쿼리 빌더(Query builder)</strong>로 바꿉니다.
        </li>
        <li>컬렉션을 고르고 실행합니다. 컬렉션 전체가 필요하면 limit 없이 실행합니다.</li>
        <li>
          <strong>내보내기를 누르고 형식을 고릅니다.</strong>
        </li>
      </ol>

      <p>
        <strong>하위 컬렉션이 필요하면 컬렉션 그룹 쿼리를 실행</strong>하고 설정에서 ‘문서 경로 포함’을 켭니다.
      </p>

      <InstallCta slug={guide.slug}>Firestore 쿼리 결과를 Firebase 콘솔에서 바로 파일로 받아 보세요.</InstallCta>

      <h2 id="size">몇 건까지 되나</h2>

      <p>
        Firexport로 충분한 건 파일 크기 약 25MB까지입니다. 문서가 평범한 크기라면 약 5만 건이고, 문서가 크면 그보다
        적은 건수에서 25MB가 됩니다.
      </p>

      <div className="overflow-x-auto">
        <table className="[&_th]:[overflow-wrap:normal]">
          <thead>
            <tr>
              <th>파일 크기</th>
              <th>Firexport의 동작</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>25MB 이하</td>
              <td>누르면 바로 내려받습니다</td>
            </tr>
            <tr>
              <td>25MB 초과</td>
              <td>저장할 위치를 먼저 묻고 페이지마다 파일로 흘려 씁니다. 내보내기 전체가 탭 메모리에 올라가지 않습니다</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        흘려 쓰기는 건수가 아니라 내보낼 파일의 크기를 어림해서 켜집니다. 그래서 문서가 큰 컬렉션도 메모리 걱정 없이
        끝까지 내보냅니다. 다만 건수에 비례해 시간이 걸려서(5만 건에 156초), 25MB를 자주 넘는 데이터라면 서버에서 도는
        공식 방법이 낫습니다.
      </p>

      <p>쿼리 빌더의 limit은 최대 1만이라, 그보다 많이 받으려면 limit 없이 실행합니다.</p>

      <h2 id="sources">출처</h2>

      <ul>
        <li>
          <Ext href={SRC.exportImport}>Export and import data</Ext>: Blaze 요금제, 권한, LevelDB 형식, 문서당 읽기 요금,
          가져올 때 덮어쓰기
        </li>
        <li>
          <Ext href={SRC.backups}>Back up and restore data</Ext>: 예약 백업, 새 데이터베이스로 복원
        </li>
        <li>
          <Ext href={SRC.bigquery}>Loading data from Firestore exports</Ext>: BigQuery로 불러오려면 내보낼 때{' '}
          <code>--collection-ids</code>가 필요
        </li>
      </ul>
    </>
  );
}
