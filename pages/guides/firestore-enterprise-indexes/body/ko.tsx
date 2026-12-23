import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Ext from '../Ext';
import { SRC, guide } from '../shared';

// Korean, the original of this guide. The other body/<locale>.tsx say the same, with the same sections and anchors:
// change all nine together. Console controls are named in Korean with the English name in parentheses (the console's
// language follows the account and may be English). The guide is about Enterprise only, so it doesn't compare with
// Standard and doesn't keep saying "on Enterprise".
export default function Body() {
  return (
    <>
      <h1>Firestore Enterprise 인덱스 관리, 이것만 기억하세요</h1>

      <p className="lead">
        Firestore Enterprise는 맞는 인덱스가 없어도 쿼리를 실행합니다. 컬렉션 전체를 스캔하고, 스캔한 만큼 요금을 매길
        뿐입니다. 그래서 빠진 인덱스는 에러 없이 요금과 지연으로만 드러나고, 문서가 적은 개발 중에는 티도 나지 않습니다.{' '}
        <strong>
          쿼리에 맞춰 인덱스를 만드는 일은 AI 에이전트에게 맡기고, 사람은 AI가 놓친 것을 아래 두 가지로 찾아 다시 맡기면
          됩니다.
        </strong>
      </p>

      <p>
        읽기 요금은 읽은 데이터 4KiB마다 한 유닛이므로, 인덱스가 없으면 요금이 컬렉션 크기를 따라갑니다. 2KiB 문서 10만
        개에서 한 건을 찾는 쿼리는 인덱스가 있으면 2유닛, 없으면 5만 유닛입니다(
        <Ext href={SRC.queryPricing}>쿼리 요금 예시</Ext>).
      </p>

      <Updated date={guide.updated}>
        이 가이드에 나오는 확장 프로그램 Firexport는 저희가 만든 것입니다. 없어도 같은 일을 할 수 있습니다.
      </Updated>

      <ShortAnswer
        items={[
          {
            when: '느리거나 비싼 쿼리를 발견했을 때',
            what: '그 쿼리를 AI에게 넘기고, Query Explain으로 원인을 찾아 고치게 합니다.',
            anchor: 'query-explain',
            method: '1. Query Explain',
          },
          {
            when: '문제가 될 쿼리를 미리 찾을 때',
            what: 'Query Insights 데이터를 내보내 AI에게 넘기고 개선하게 합니다.',
            anchor: 'query-insights',
            method: '2. Query Insights',
          },
        ]}
      />

      <h2 id="query-explain">1. 느리거나 비싼 쿼리는 Query Explain으로 AI에게 고치게 합니다</h2>

      <p>
        AI 에이전트는 서버 클라이언트 라이브러리로 Query Explain을 직접 실행하므로, 느리거나 비싼 쿼리가 어떤 것인지만
        알려 주면 됩니다(<Ext href={SRC.explain}>Query Explain</Ext>, <Ext href={SRC.optimize}>쿼리 성능 최적화</Ext>).
      </p>

      <p>
        사람이 직접 보고 싶다면 콘솔 Firestore 데이터(Data) 탭의 쿼리 편집기(Query editor)로 같은 조건을 실행하고 Query
        Explain 탭을 엽니다. 실행 트리 맨 아래가 <code>TableScan</code>이면 인덱스 없이 전체를 스캔한 것입니다. 콘솔은
        쿼리를 실제로 실행하므로 쿼리 요금이 그대로 듭니다. Firexport를 쓰면 이 결과를 읽기 유닛, 지연 시간, 실행 트리
        카드로 볼 수 있습니다.
      </p>

      <h2 id="query-insights">2. 문제가 될 쿼리는 Query Insights를 내보내 AI에게 미리 찾게 합니다</h2>

      <p>
        Query Explain은 고른 쿼리만 보지만, 콘솔 Firestore의 쿼리 통계(Query Insights) 탭은 실제로 도는 쿼리를 모양별로
        묶어 실행 수, 평균 반환 수, 평균 스캔 문서 수, 평균 스캔 인덱스 항목 수를 최대 30일 치 보여 줍니다(
        <Ext href={SRC.insights}>Query Insights</Ext>). AI는 스캔이 반환보다 훨씬 많은 쿼리를 골라 필요한 인덱스를
        추가합니다.
      </p>

      <p>
        Query Insights는 문서화된 API가 없어 에이전트가 직접 읽지 못하므로, 사람이 꺼내 줘야 이 점검이 시작됩니다. 콘솔
        표를 복사해 넘겨도 됩니다.
      </p>

      <p>
        Firexport는 쿼리 통계 탭의 기간 선택 오른쪽에 내보내기 버튼을 추가해, 상위 100개 쿼리를 반올림하지 않은 값과
        쿼리 샘플까지 담아 CSV나 JSON으로 저장합니다. 데이터베이스를 읽지 않습니다. 30일이 지나기 전에 남겨 두거나,
        인덱스를 바꾸기 전후를 비교하거나, AI 에이전트에게 넘길 때 씁니다. Firexport는 활성 프로젝트 1개에서 무료이고,
        Pro면 모든 프로젝트에서 쓸 수 있습니다.
      </p>

      <InstallCta slug={guide.slug}>Query Insights를 CSV나 JSON으로 내보내 AI 에이전트에게 넘겨 보세요.</InstallCta>

      <p>
        Query Insights는 인덱스 추천도 보여 줍니다. 쿼리 행에서 추천을 열어 저장하면 인덱스가 DB에 바로 만들어집니다.
        추천은 과거 기록으로 주기적으로 만들어지고 새 복합 인덱스만 제안합니다. 있는 인덱스를 고치거나 지우라고는 하지
        않습니다.
      </p>

      <p>
        Query Insights는 열어 봐야 보입니다. 스캔이 갑자기 늘면 알림이 오도록 Cloud Monitoring 알림 정책을 하나 걸어
        둡니다. 청구되는 읽기 유닛(<code>firestore.googleapis.com/api/billable_read_units</code>)이나 쿼리당 스캔한 문서
        수(<code>firestore.googleapis.com/query_stat/per_query/scanned_documents_counts</code>)에 겁니다(
        <Ext href={SRC.metrics}>측정항목 목록</Ext>). 알림 정책도 AI에게 만들어 달라고 하면 됩니다.
      </p>

      <Faq items={FAQ} />

      <h2 id="sources">출처</h2>

      <p>2026-11-20에 확인했습니다. Enterprise 문서는 모두 2026-11-18에 갱신된 판입니다.</p>

      <ul>
        <li>
          <Ext href={SRC.indexes}>인덱스 개요</Ext>: 자동 인덱스 없음
        </li>
        <li>
          <Ext href={SRC.explain}>Query Explain</Ext>, <Ext href={SRC.optimize}>쿼리 성능 최적화</Ext>: 실행 트리,
          TableScan
        </li>
        <li>
          <Ext href={SRC.insights}>Query Insights</Ext>: 항목, 30일 보관, 인덱스 추천과 한계
        </li>
        <li>
          <Ext href={SRC.pricingExamples}>요금 예시</Ext>, <Ext href={SRC.queryPricing}>쿼리 요금 예시</Ext>,{' '}
          <Ext href={SRC.quotas}>한도</Ext>: 읽기 유닛, Explain 요금, 128MiB
        </li>
        <li>
          <Ext href={SRC.metrics}>Cloud Monitoring 측정항목</Ext>: <code>billable_read_units</code>,{' '}
          <code>scanned_documents_counts</code>
        </li>
        <li>Firexport 실측(2026-09-24): 콘솔 쿼리 편집기는 항상 analyze 모드로 실행</li>
      </ul>
    </>
  );
}

const FAQ = [
  {
    question: 'Firestore Enterprise에서 인덱스 없이 쿼리하면 어떻게 되나요?',
    answer:
      '에러 없이 실행됩니다. 컬렉션 전체를 스캔해(TableScan) 스캔한 바이트만큼 읽기 유닛이 청구되고, 정렬은 메모리에서 합니다. 쿼리당 메모리 한도는 128MiB입니다.',
  },
  {
    question: 'Firestore Enterprise는 단일 필드 인덱스를 자동으로 만드나요?',
    answer:
      '아니요. 어떤 인덱스도 자동으로 만들지 않습니다. orderBy 하나뿐인 쿼리도 스캔을 피하려면 인덱스가 따로 있어야 합니다.',
  },
  {
    question: '쿼리가 인덱스를 사용하는지 어떻게 확인하나요?',
    answer:
      'Query Explain에서 실행 트리의 맨 아래 노드를 봅니다. TableScan이면 인덱스를 사용하지 않은 것이고, 인덱스를 사용하면 그 인덱스의 ID와 필드가 보입니다.',
  },
  {
    question: 'Query Insights의 인덱스 추천은 자동으로 적용되나요?',
    answer: '아니요. 추천을 열어 직접 저장해야 만들어집니다.',
  },
];
