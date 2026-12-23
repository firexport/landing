import React, { useId, useState } from 'react';

import type { Locale } from '@/lib/i18n/locale';
import { FREE_FETCHES, dailyCost, numberFormats } from './pricing';

// The post's calculator: daily active users × fetches per user per day, then what that is on Blaze and on Spark.
// Each body passes its own language. The pre-rendered page shows it with the starting values below; it works once
// the page has loaded.

const START_USERS = 50_000;
const START_PER_USER = 4;

type Words = {
  title: string;
  users: string;
  perUser: string;
  hint: string;
  fetches: string;
  blaze: string;
  /** A day's cost, with `unit` wrapping the words around the amount. */
  perDay: (amount: string, unit: (words: string) => React.ReactNode) => React.ReactNode;
  month: (amount: string) => string;
  spark: string;
  over: (over: React.ReactNode, share: string) => React.ReactNode;
  under: (free: string) => string;
};

const WORDS: Record<Locale, Words> = {
  en: {
    title: 'Estimate your Remote Config bill',
    users: 'Daily active users',
    perUser: 'Fetches per user per day',
    hint: 'With the default 12-hour fetch interval and no real-time listener, a device makes at most about 2 a day.',
    fetches: 'Fetches a day',
    blaze: 'On Blaze',
    perDay: (amount, unit) => <>{amount}{unit(' a day')}</>,
    month: (amount) => `${amount} for 30 days like it`,
    spark: 'On Spark',
    over: (over, share) => (
      <>{over} over the limit. After the 30-day grace period, those fetches ({share} of the day’s) are throttled.</>
    ),
    under: (free) => `Within the free ${free}. Nothing changes.`,
  },
  es: {
    title: 'Calcula tu factura de Remote Config',
    users: 'Usuarios activos diarios',
    perUser: 'Fetches por usuario al día',
    hint: 'Con el intervalo predeterminado de 12 horas y sin listener en tiempo real, un dispositivo hace como mucho unos 2 al día.',
    fetches: 'Fetches al día',
    blaze: 'En Blaze',
    perDay: (amount, unit) => <>{amount}{unit(' al día')}</>,
    month: (amount) => `${amount} en 30 días así`,
    spark: 'En Spark',
    over: (over, share) => (
      <>
        {over} por encima del límite. Tras el periodo de gracia de 30 días, esos fetches ({share} de los del día) se
        limitan.
      </>
    ),
    under: (free) => `Dentro de los ${free} gratis. No cambia nada.`,
  },
  pt: {
    title: 'Calcule sua conta do Remote Config',
    users: 'Usuários ativos por dia',
    perUser: 'Fetches por usuário por dia',
    hint: 'Com o intervalo padrão de 12 horas e sem listener em tempo real, um dispositivo faz no máximo uns 2 por dia.',
    fetches: 'Fetches por dia',
    blaze: 'No Blaze',
    perDay: (amount, unit) => <>{amount}{unit(' por dia')}</>,
    month: (amount) => `${amount} em 30 dias assim`,
    spark: 'No Spark',
    over: (over, share) => (
      <>
        {over} acima do limite. Depois do período de carência de 30 dias, esses fetches ({share} dos do dia) são
        limitados.
      </>
    ),
    under: (free) => `Dentro dos ${free} gratuitos. Nada muda.`,
  },
  ja: {
    title: 'Remote Config の料金を見積もる',
    users: '1 日のアクティブ ユーザー数',
    perUser: 'ユーザー 1 人あたりの 1 日のフェッチ数',
    hint: 'デフォルトの 12 時間のフェッチ間隔で、リアルタイム リスナーがなければ、1 台の端末のフェッチは 1 日に多くても 2 回ほどです。',
    fetches: '1 日のフェッチ数',
    blaze: 'Blaze の場合',
    perDay: (amount, unit) => <>{unit('1 日 ')}{amount}</>,
    month: (amount) => `同じ日が 30 日続くと ${amount}`,
    spark: 'Spark の場合',
    over: (over, share) => (
      <>上限を {over} 回超えています。30 日間の猶予期間が過ぎると、その分（その日の {share}）はスロットリングされます。</>
    ),
    under: (free) => `無料の ${free} 回の範囲内です。何も変わりません。`,
  },
  ko: {
    title: 'Remote Config 비용 계산',
    users: '일일 활성 사용자',
    perUser: '사용자당 하루 fetch 수',
    hint: '기본 fetch 간격 12시간에 실시간 리스너가 없으면, 기기 한 대의 fetch는 하루 많아야 2번 정도입니다.',
    fetches: '하루 fetch 수',
    blaze: 'Blaze에서',
    perDay: (amount, unit) => <>{unit('하루 ')}{amount}</>,
    month: (amount) => `이런 날이 30일이면 ${amount}`,
    spark: 'Spark에서',
    over: (over, share) => (
      <>한도를 {over}건 넘습니다. 30일 유예 기간이 지나면 이 fetch(그날의 {share})는 스로틀링됩니다.</>
    ),
    under: (free) => `무료 ${free}건 안입니다. 달라지는 것이 없습니다.`,
  },
  fr: {
    title: 'Estimez votre facture Remote Config',
    users: 'Utilisateurs actifs par jour',
    perUser: 'Fetchs par utilisateur et par jour',
    hint: 'Avec l’intervalle par défaut de 12 heures et sans écouteur en temps réel, un appareil en fait au plus 2 environ par jour.',
    fetches: 'Fetchs par jour',
    blaze: 'Avec Blaze',
    perDay: (amount, unit) => <>{amount}{unit(' par jour')}</>,
    month: (amount) => `${amount} pour 30 jours comme celui-ci`,
    spark: 'Avec Spark',
    over: (over, share) => (
      <>
        {over} au-delà de la limite. Après la période de grâce de 30 jours, ces fetchs ({share} de ceux du jour) sont
        limités.
      </>
    ),
    under: (free) => `Dans les ${free} gratuits. Rien ne change.`,
  },
  de: {
    title: 'Remote-Config-Kosten schätzen',
    users: 'Täglich aktive Nutzer',
    perUser: 'Fetches pro Nutzer und Tag',
    hint: 'Mit dem Standardintervall von 12 Stunden und ohne Echtzeit-Listener macht ein Gerät höchstens etwa 2 pro Tag.',
    fetches: 'Fetches pro Tag',
    blaze: 'Mit Blaze',
    perDay: (amount, unit) => <>{amount}{unit(' pro Tag')}</>,
    month: (amount) => `${amount} für 30 solche Tage`,
    spark: 'Mit Spark',
    over: (over, share) => (
      <>{over} über dem Limit. Nach der 30-tägigen Kulanzfrist werden diese Fetches ({share} des Tages) gedrosselt.</>
    ),
    under: (free) => `Innerhalb der kostenlosen ${free}. Es ändert sich nichts.`,
  },
  zh: {
    title: '估算你的 Remote Config 费用',
    users: '日活跃用户数',
    perUser: '每位用户每天的 fetch 次数',
    hint: '使用默认的 12 小时获取间隔且没有实时监听器时，一台设备每天最多 fetch 约 2 次。',
    fetches: '每天 fetch 次数',
    blaze: 'Blaze 方案',
    perDay: (amount, unit) => <>{unit('每天 ')}{amount}</>,
    month: (amount) => `30 天下来是 ${amount}`,
    spark: 'Spark 方案',
    over: (over, share) => <>超出上限 {over} 次。30 天宽限期结束后，这部分 fetch（当天的 {share}）会被限流。</>,
    under: (free) => `在免费的 ${free} 次以内，不受影响。`,
  },
  'zh-TW': {
    title: '估算你的 Remote Config 費用',
    users: '每日活躍使用者',
    perUser: '每位使用者每天的 fetch 次數',
    hint: '使用預設的 12 小時擷取間隔且沒有即時監聽器時，一台裝置每天最多 fetch 約 2 次。',
    fetches: '每天 fetch 次數',
    blaze: 'Blaze 方案',
    perDay: (amount, unit) => <>{unit('每天 ')}{amount}</>,
    month: (amount) => `30 天下來是 ${amount}`,
    spark: 'Spark 方案',
    over: (over, share) => <>超出上限 {over} 次。30 天寬限期結束後，這部分 fetch（當天的 {share}）會被限流。</>,
    under: (free) => `在免費的 ${free} 次以內，不受影響。`,
  },
};

/** A typed number, or 0 for an empty or broken field. */
function parse(value: string): number {
  const number = Number(value.replace(/[,\s]/g, ''));

  return Number.isFinite(number) && number > 0 ? number : 0;
}

function unit(words: string): React.ReactNode {
  return <span className="text-sm font-normal text-gray-500 dark:text-gray-400">{words}</span>;
}

export default function FetchCalculator({ lang }: { lang: Locale }) {
  const id = useId();
  const [users, setUsers] = useState(String(START_USERS));
  const [perUser, setPerUser] = useState(String(START_PER_USER));
  const w = WORDS[lang];
  const { count, dollars, percent } = numberFormats(lang);

  const fetches = Math.round(parse(users) * parse(perUser));
  const perDay = dailyCost(fetches);
  const over = Math.max(0, fetches - FREE_FETCHES);
  const share = fetches > 0 ? over / fetches : 0;
  const throttledShare = share > 0 && share < 0.01 ? `< ${percent.format(0.01)}` : percent.format(share);

  const field =
    'mt-1 block w-full rounded-md border-gray-300 bg-white text-base shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:border-gray-700 dark:bg-gray-900';

  return (
    <div className="not-prose my-8 rounded-2xl bg-gray-50 p-5 ring-1 ring-gray-200 md:p-6 dark:bg-gray-900/60 dark:ring-gray-800">
      <p className="font-semibold">{w.title}</p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label htmlFor={`${id}-users`} className="block text-sm">
          {w.users}
          <input
            id={`${id}-users`}
            type="number"
            inputMode="numeric"
            min={0}
            step={1000}
            value={users}
            onChange={(event) => setUsers(event.target.value)}
            className={field}
          />
        </label>

        <label htmlFor={`${id}-per-user`} className="block text-sm">
          {w.perUser}
          <input
            id={`${id}-per-user`}
            type="number"
            inputMode="decimal"
            min={0}
            step={0.5}
            value={perUser}
            onChange={(event) => setPerUser(event.target.value)}
            className={field}
          />
        </label>
      </div>

      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">{w.hint}</p>

      <dl className="mt-5 grid gap-4 border-t border-gray-200 pt-4 sm:grid-cols-3 dark:border-gray-800" aria-live="polite">
        <div>
          <dt className="text-sm text-gray-500 dark:text-gray-400">{w.fetches}</dt>
          <dd className="mt-1 text-xl font-semibold tabular-nums">{count.format(fetches)}</dd>
        </div>

        <div>
          <dt className="text-sm text-gray-500 dark:text-gray-400">{w.blaze}</dt>
          <dd className="mt-1 text-xl font-semibold tabular-nums">{w.perDay(dollars.format(perDay), unit)}</dd>
          <dd className="text-sm tabular-nums text-gray-600 dark:text-gray-300">{w.month(dollars.format(perDay * 30))}</dd>
        </div>

        <div>
          <dt className="text-sm text-gray-500 dark:text-gray-400">{w.spark}</dt>
          <dd className="mt-1 text-sm text-gray-700 dark:text-gray-300">
            {over > 0
              ? w.over(<strong className="text-base font-semibold tabular-nums">{count.format(over)}</strong>, throttledShare)
              : w.under(count.format(FREE_FETCHES))}
          </dd>
        </div>
      </dl>
    </div>
  );
}
