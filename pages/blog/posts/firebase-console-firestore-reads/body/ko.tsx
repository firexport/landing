import React from 'react';

import { blogWebStoreUrl } from '@/data/config/webStore';
import { Ext, SRC } from '../sources';

// Korean, the original of this post. The other body/<locale>.tsx say the same, with the same sections, anchors and
// tables: change all nine together. Console controls are named in Korean with the English name in parentheses (the
// console's language follows the account and may be English).
//
// The numbers were measured on firexport-test (Standard edition, Chrome, the console in Korean). The tables follow the
// billing rules; where the Usage tab differs is in #dashboard.
// - 2026-09-26: opening fx_types (23 documents) in the panel view: 23 for the ID list + 30 for Listen (5 for the
//   preview, 1 for the first document, 23 for the list, 1 for the first document, which opens by itself). Cloud
//   Monitoring's read_ops_count for that minute is 53. The first document's :listCollectionIds is 0 on the dashboard
//   (no subcollections) and 1 by the billing rules.
// - 2026-10-20: the query builder in a new tab, bigcoll LIMIT 100 (66 results): read_ops_count 170 = Listen 50 +
//   runQuery 66 + the IDs of the root list 22 + __kind__ 32. The 66 :listCollectionIds, one per row, are 0 on the
//   dashboard. By the billing rules 66 + 50 + 66 + 1 + 1 = 184.
// - 2026-12-10: the panel view's Listen receives the page's whole range (300 documents), fields included. So does the
//   next page's.
// - 2026-12-11: counted by Firexport's Console usage in a development browser. The panel view on collections of 6, 23,
//   68 and 300 documents: ID list N, Listen N + 7, subcollection check 1. The query builder with 68 and 73 results:
//   runQuery N, Listen 50, subcollection checks N, __kind__ 1.
// - 2026-10-22: the Enterprise query editor, db.pipeline().database().limit(100): 100 results, 11.63 KiB, 3 read units.
// - 2026-12-12: the query builder, measured again over CDP. Opening it costs __kind__ 1 + the root list 1 + one Listen
//   target (the collection, no where, ordered by __name__, limit 50: 50 documents, removed soon after CURRENT) + one
//   run of the query. A run is runQuery N + N :listCollectionIds, one per row, and running it again opens no Listen.
//   fx_bulk_10k (10,000 documents), n < 4, 3 results: 58 on opening, 6 on running again. n < 121, 120 results: 292 on
//   opening (120 of them row checks). Switching from the panel view to the query builder ran the last query (bigcoll
//   LIMIT 100, 68 results) at once. On 10-20 it looked as if the first 50 results were read once more, live, only
//   because that query had no filter. "Documents × 2 + 8" holds from 5 documents up (the preview shows 5).

const SLUG = 'firebase-console-firestore-reads';

export default function Body() {
  return (
    <>
      <p className="lead">
        Firebase 콘솔에서 데이터를 보는 것도 Firestore 읽기입니다. 앱의 읽기와 똑같이 과금되고, 청구서는 둘을 가르지
        못합니다. 콘솔이 주고받는 요청을 직접 세고 Cloud Monitoring 지표와 맞춰 본 결과입니다.
      </p>

      <div className="not-prose my-8 rounded-2xl bg-primary-100/30 p-5 ring-1 ring-primary-500/40 md:p-6 dark:bg-primary-900/20 dark:ring-primary-700">
        <p className="font-semibold">요약</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm md:text-base">
          <li>
            <strong>패널 뷰는 문서마다 두 번 읽습니다.</strong> 큰 컬렉션은 클릭 한 번에 608입니다.{' '}
            <a className="underline underline-offset-2" href="#panel">
              패널 뷰
            </a>
          </li>
          <li>
            <strong>쿼리 빌더는 결과마다 두 번 읽습니다.</strong> 열 때는 52가 더 붙어, 결과 66건이면 184입니다.{' '}
            <a className="underline underline-offset-2" href="#query-builder">
              쿼리 빌더
            </a>
          </li>
          <li>
            <strong>열어 둔 탭은 계속 읽습니다.</strong> 패널 뷰의 문서가 바뀔 때마다 1입니다.{' '}
            <a className="underline underline-offset-2" href="#open-tabs">
              열어 둔 탭
            </a>
          </li>
          <li>
            <strong>사용량 탭은 청구와 다르게 셉니다.</strong> 기준은 청구서입니다.{' '}
            <a className="underline underline-offset-2" href="#dashboard">
              차이
            </a>
          </li>
        </ul>
      </div>

      <h2 id="cheatsheet">화면별 읽기 수</h2>

      <p>Standard 에디션, 청구 규칙 기준입니다.</p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>하는 일</th>
              <th>읽기</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">데이터(Data) 탭 열기</th>
              <td>1 (최상위 컬렉션 목록)</td>
            </tr>
            <tr>
              <th scope="row">패널 뷰에서 컬렉션 열기</th>
              <td>문서 수 × 2 + 8 (300개까지)</td>
            </tr>
            <tr>
              <th scope="row">문서 목록을 내려 다음 300개</th>
              <td className="tabular-nums">600</td>
            </tr>
            <tr>
              <th scope="row">문서 하나 열기</th>
              <td className="tabular-nums">2</td>
            </tr>
            <tr>
              <th scope="row">쿼리 빌더 열기</th>
              <td>최대 52 + 첫 실행</td>
            </tr>
            <tr>
              <th scope="row">쿼리 빌더 실행</th>
              <td>결과마다 2</td>
            </tr>
            <tr>
              <th scope="row">결과가 0건인 쿼리</th>
              <td className="tabular-nums">1</td>
            </tr>
            <tr>
              <th scope="row">COUNT 같은 집계</th>
              <td>색인 항목 1,000개마다 1</td>
            </tr>
            <tr>
              <th scope="row">패널 뷰를 열어 두기</th>
              <td>화면의 문서가 추가·변경될 때마다 1</td>
            </tr>
            <tr>
              <th scope="row">새로고침</th>
              <td>지금 화면을 처음부터 다시</td>
            </tr>
            <tr>
              <th scope="row">규칙·색인·사용량 탭</th>
              <td className="tabular-nums">0</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="panel">패널 뷰: 문서마다 두 번</h2>

      <p>패널 뷰(Panel view)에서 컬렉션을 열면 콘솔은 같은 문서를 두 번 받습니다.</p>

      <ol>
        <li>
          <strong>문서 ID 목록.</strong> 필드 없이 ID만 받지만 문서마다 1입니다. 한 번에 300개.
        </li>
        <li>
          <strong>같은 범위의 실시간 쿼리.</strong> 목록에 받은 문서를 필드까지 다시 받고, 계속 지켜봅니다. 또 문서마다
          1입니다.
        </li>
      </ol>

      <p>여기에 자동으로 열리는 첫 문서(2)와 콘솔이 잠깐 띄웠다 닫는 쿼리(6)가 붙어 +8입니다.</p>

      <ul>
        <li>
          <strong>문서 23개 컬렉션</strong>: 54.
        </li>
        <li>
          <strong>300개가 넘는 컬렉션</strong>: 클릭 한 번에 608. 목록을 내려 다음 300개를 불러올 때마다 600.
        </li>
        <li>
          <strong>1만 개를 끝까지 내리면</strong> 약 2만. 하루 무료 사용량(5만)의 40%입니다.
        </li>
        <li>
          <strong>문서 하나를 열 때마다 2</strong>: 그 문서 1, 하위 컬렉션이 있는지 확인 1.
        </li>
      </ul>

      <h2 id="query-builder">쿼리 빌더: 결과마다 두 번</h2>

      <p>쿼리 빌더(Query builder)는 쿼리를 실행할 때마다 두 가지를 읽습니다.</p>

      <ul>
        <li>
          <strong>결과 전체</strong>: 결과마다 1.
        </li>
        <li>
          <strong>결과 행마다 하위 컬렉션 확인</strong>: 행마다 1. 결과가 120건이면 120번 확인합니다.
        </li>
      </ul>

      <p>열 때는 52가 더 붙습니다.</p>

      <ul>
        <li>
          <strong>그 컬렉션의 첫 50개</strong>: 쿼리와 상관없이 문서 ID 순으로 50개를 받고 바로 닫습니다. 50.
        </li>
        <li>
          <strong>컬렉션 목록 둘</strong>: 최상위 컬렉션 목록과 컬렉션 선택기. 2.
        </li>
      </ul>

      <p>
        그리고 URL의 쿼리나 마지막으로 쓴 쿼리가 바로 실행됩니다. 패널 뷰에서 쿼리 빌더로 바꾸기만 해도 그렇습니다.
      </p>

      <p>
        새 탭에서 결과 66건짜리 쿼리를 열면 52 + 66 × 2 = 184, 다시 실행하면 132입니다. 결과가 3건뿐인 쿼리도 열 때는
        58입니다. 쿼리 설명(Query Explain) 탭에 나오는 읽기 수는 184 중 결과 전체(66)뿐입니다.
      </p>

      <p>개수만 필요하면 COUNT가 훨씬 쌉니다. 색인 항목 1,000개마다 1이라 1만 건을 세도 10입니다.</p>

      <h2 id="open-tabs">열어 둔 탭은 계속 읽습니다</h2>

      <ul>
        <li>
          Firestore 페이지가 열려 있는 동안 콘솔은 패널 뷰의 문서를 실시간으로 지켜봅니다. 쿼리 빌더의 결과는 지켜보지
          않습니다.
        </li>
        <li>지켜보는 문서가 추가·변경되면 1, 바뀌어서 결과에서 빠져도 1입니다. 삭제는 0입니다.</li>
        <li>1초에 한 번 바뀌는 문서 하나만 띄워 둬도 하루 86,400 이상. 무료 사용량을 혼자 넘깁니다.</li>
        <li>새로고침하면 지금 화면의 쿼리를 처음부터 다시 받습니다.</li>
        <li>연결이 끊겼다 다시 붙을 때(노트북 덮개, 네트워크 변경)도 새 쿼리로 과금될 수 있습니다.</li>
      </ul>

      <h2 id="dashboard">사용량 탭은 청구와 다르게 셉니다</h2>

      <p>Firestore의 사용량(Usage) 탭과 Cloud Monitoring의 읽기 수는 청구와 다르게 셉니다. 다르면 청구서가 기준입니다.</p>

      <ul>
        <li>
          <strong>컬렉션 ID 목록</strong>: 대시보드는 돌려받은 ID마다, 청구는 요청마다 1. 그래서 하위 컬렉션이 없는
          문서의 확인은 대시보드에 0, 청구는 1입니다.
        </li>
        <li>
          <strong>결과 0건 쿼리</strong>: 대시보드 0, 청구 1.
        </li>
        <li>
          <strong>예</strong>: 위의 결과 66건 쿼리가 대시보드에는 170(실측), 청구 규칙으로는 184입니다.
        </li>
      </ul>

      <h2 id="enterprise">Enterprise 에디션</h2>

      <ul>
        <li>문서 수가 아니라 읽은 데이터 크기로 셉니다(4 KiB 단위의 읽기 단위).</li>
        <li>
          쿼리 편집기(Query Editor)는 실행마다 쿼리 설명 탭에 정확한 읽기 단위를 적습니다. 문서 100개(11.63 KiB)를 읽은
          실행이 읽기 단위 3이었습니다.
        </li>
      </ul>

      <h2 id="reduce">줄이는 법</h2>

      <ol>
        <li>
          <strong>다 봤으면 탭을 닫으세요.</strong> 자주 바뀌는 컬렉션일수록 중요합니다.
        </li>
        <li>
          <strong>큰 컬렉션은 쿼리 빌더에 작은 LIMIT로 보세요.</strong> 패널 뷰는 클릭 한 번에 608, LIMIT 10 쿼리는 열 때
          72, 다시 실행하면 20이고 열어 둬도 더 읽지 않습니다.
        </li>
        <li>
          <strong>개수는 COUNT로 세세요.</strong> 목록을 끝까지 내리는 것의 수천분의 1입니다.
        </li>
        <li>
          <strong>쿼리 비용은 쿼리 설명 탭에서 확인하세요.</strong> 실행마다 결과 몫의 읽기 수가 나옵니다.
        </li>
      </ol>

      <h2 id="method">잰 방법</h2>

      <p>
        테스트 프로젝트(Standard, Chrome)에서 콘솔이 주고받는 요청을 가로채 셌습니다. 2026년 9월 26일과 10월 20일에는
        같은 분의 Cloud Monitoring <code>document/read_ops_count</code>와 맞췄고, 12월 11일과 12일에 지금 콘솔에서 다시
        확인했습니다. 세는 데는{' '}
        <a href={blogWebStoreUrl(SLUG)} target="_blank" rel="noreferrer">
          Firexport
        </a>
        를 썼습니다. 이 글의 규칙대로 콘솔 탭마다 셉니다(무료).
      </p>

      <ul>
        <li>
          브라우저 네트워크 탭의 문서 수는 읽기 수가 아닙니다. 서버가 결과를 다시 맞추며(RESET) 같은 문서를 또 보낸
          것은 과금되지 않았습니다.
        </li>
        <li>콘솔은 예고 없이 바뀝니다. 9월과 10월 사이에도 쿼리 빌더의 요청이 바뀌었습니다.</li>
      </ul>

      <h2 id="sources">출처</h2>

      <ul>
        <li>
          <Ext href={SRC.usingConsole}>콘솔로 데이터 관리</Ext>, <Ext href={SRC.billingFaq}>과금 FAQ의 콘솔 사용</Ext>:
          콘솔의 읽기도 과금되고, 청구서는 콘솔과 앱을 가르지 못하고, 페이지가 열려 있는 동안 실시간 쿼리를 씁니다.
        </li>
        <li>
          <Ext href={SRC.pricing}>Firestore 요금</Ext>: 실시간 업데이트, 연결이 끊긴 리스너, 최소 1, 집계, 무료 사용량.{' '}
          <Ext href={SRC.otherQueries}>문서 읽기가 아닌 쿼리</Ext>: 컬렉션 ID 목록은 요청마다 1.
        </li>
        <li>
          <Ext href={SRC.monitorUsage}>사용량 모니터링</Ext>: 사용량 대시보드와 청구의 차이.
        </li>
        <li>
          <Ext href={SRC.queryExplain}>Query Explain</Ext>, <Ext href={SRC.enterprisePricing}>Enterprise 요금</Ext>.
        </li>
      </ul>
    </>
  );
}
