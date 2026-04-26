import React, { useState } from 'react';
import { Crown, Check, Zap, Shield, TrendingUp, Clock, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const PLANS = [
  {
    id: 'month',
    name: 'Месяц',
    price: 199,
    period: 'мес',
    features: [
      'История цен за 30 дней',
      'Автоматический расчёт объёма',
      'Приоритетные обновления (5 мин)',
      'Расширенные фильтры',
      'Отключение рекламы',
      'API доступ (500 запр/час)',
    ],
  },
  {
    id: 'year',
    name: 'Год',
    price: 1490,
    oldPrice: 2388,
    period: 'год',
    popular: true,
    features: [
      'Всё из месячного плана',
      'Экономия 38%',
      'Расчёт рейдовых транспортировок',
      'Уведомления о выгодных маршрутах',
      'Экспорт данных (CSV/JSON)',
      'API доступ (2000 запр/час)',
      'Приоритетная поддержка',
    ],
  },
];

const FREE_FEATURES = [
  'Топ-10 маршрутов в реальном времени',
  'Базовые фильтры',
  'История за 7 дней (ограничено)',
  'Обновление каждые 15 минут',
];

const PREMIUM_FEATURES = [
  { icon: TrendingUp, title: 'Арбитраж в реальном времени', desc: 'Сотни маршрутов с детальным анализом прибыли' },
  { icon: Clock, title: 'История за 30 дней', desc: 'Полная история цен с графиками для любого предмета' },
  { icon: Zap, title: 'Быстрые обновления', desc: 'Данные обновляются каждые 5 минут' },
  { icon: Shield, title: 'Рейдовые транспортировки', desc: 'Расчёт оптимальной загрузки для крупных перевозок' },
];

export function PremiumTab() {
  const { state, dispatch } = useApp();
  const [selectedPlan, setSelectedPlan] = useState('year');
  const [showPayment, setShowPayment] = useState(false);
  const [paymentStep, setPaymentStep] = useState<'form' | 'processing' | 'success'>('form');
  const [cardNum, setCardNum] = useState('');
  const [cardExp, setCardExp] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');

  const plan = PLANS.find(p => p.id === selectedPlan);

  const formatCard = (v: string) => v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  const formatExp = (v: string) => {
    const digits = v.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentStep('processing');
    await new Promise(r => setTimeout(r, 2000));
    setPaymentStep('success');
    // Activate premium
    dispatch({ type: 'SET_FILTERS', payload: { isPremium: true, taxRate: 0.03 } });
  };

  if (state.filters.isPremium) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card p-8 text-center space-y-4">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-xl shadow-amber-500/30">
            <Crown className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white">Premium активен!</h2>
          <p className="text-gray-500 dark:text-gray-400">
            Вам доступны все расширенные функции. Налог автоматически установлен на 3% (Premium).
          </p>
          <div className="grid grid-cols-2 gap-3 mt-6">
            {PREMIUM_FEATURES.map(f => (
              <div key={f.title} className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200/60 dark:border-amber-700/30 text-left">
                <f.icon className="w-5 h-5 text-amber-500 mb-1" />
                <div className="text-sm font-semibold text-gray-700 dark:text-gray-200">{f.title}</div>
                <div className="text-xs text-gray-400 mt-0.5">{f.desc}</div>
              </div>
            ))}
          </div>
          <button
            onClick={() => dispatch({ type: 'SET_FILTERS', payload: { isPremium: false, taxRate: 0.065 } })}
            className="text-xs text-gray-400 hover:text-red-500 transition-colors mt-4"
          >
            Отменить Premium (для демо)
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Hero */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-sm font-semibold">
          <Crown className="w-4 h-4" />
          Albion Market Premium
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white">
          Зарабатывай больше<br />
          <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
            с расширенным анализом
          </span>
        </h2>
        <p className="text-gray-500 dark:text-gray-400 max-w-lg mx-auto">
          Получи доступ к полной истории цен, быстрым обновлениям и расчёту рейдовых транспортировок.
        </p>
      </div>

      {/* Feature highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {PREMIUM_FEATURES.map(f => (
          <div key={f.title} className="card p-5 flex gap-4 hover:scale-[1.01] transition-all">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center flex-shrink-0 shadow-md shadow-amber-500/20">
              <f.icon className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-semibold text-gray-800 dark:text-white">{f.title}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{f.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Pricing */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 text-center">Выберите план</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {PLANS.map(plan => (
            <button
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id)}
              className={`relative card p-6 text-left transition-all hover:scale-[1.02] ${
                selectedPlan === plan.id
                  ? 'ring-2 ring-orange-400 shadow-xl shadow-orange-500/20'
                  : ''
              } ${plan.popular ? 'border-amber-300 dark:border-amber-600' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold rounded-full shadow-md whitespace-nowrap">
                  ★ Популярный
                </div>
              )}
              <div className="font-bold text-lg text-gray-900 dark:text-white">{plan.name}</div>
              <div className="mt-2">
                {plan.oldPrice && (
                  <div className="text-sm text-gray-400 line-through">
                    {plan.oldPrice.toLocaleString('ru-RU')} ₽
                  </div>
                )}
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-gray-900 dark:text-white">
                    {plan.price.toLocaleString('ru-RU')}
                  </span>
                  <span className="text-sm text-gray-500">₽/{plan.period}</span>
                </div>
              </div>
              <ul className="mt-4 space-y-2">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
            </button>
          ))}
        </div>
      </div>

      {/* Free vs paid */}
      <div className="card p-6">
        <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-4">Бесплатная версия включает:</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {FREE_FEATURES.map(f => (
            <div key={f} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <Check className="w-4 h-4 text-gray-400 flex-shrink-0" />
              {f}
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center">
        <button
          onClick={() => setShowPayment(true)}
          className="px-10 py-4 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-lg font-black rounded-2xl shadow-xl shadow-amber-500/30 hover:shadow-amber-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          ✦ Активировать {plan?.name} — {plan?.price.toLocaleString('ru-RU')} ₽
        </button>
        <p className="text-xs text-gray-400 mt-3">
          Оплата через ЮKassa · Карты, СБП · Безопасно · Возврат в течение 7 дней
        </p>
      </div>

      {/* Payment Modal */}
      {showPayment && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowPayment(false)} />
          <div className="relative w-full sm:max-w-md bg-white dark:bg-gray-900 sm:rounded-3xl shadow-2xl overflow-hidden animate-slide-up">
            {paymentStep === 'success' ? (
              <div className="p-8 text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center">
                  <Check className="w-8 h-8 text-emerald-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Оплата прошла!</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  Premium активирован. Все функции теперь доступны.
                </p>
                <button
                  onClick={() => { setShowPayment(false); setPaymentStep('form'); }}
                  className="w-full py-3 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-bold rounded-2xl"
                >
                  Начать использовать Premium
                </button>
              </div>
            ) : paymentStep === 'processing' ? (
              <div className="p-8 text-center space-y-4">
                <div className="w-12 h-12 border-4 border-orange-500/30 border-t-orange-500 rounded-full animate-spin mx-auto" />
                <p className="text-gray-600 dark:text-gray-300">Обрабатываем платёж...</p>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-white/10">
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white">Оплата через ЮKassa</h3>
                    <p className="text-sm text-gray-500">{plan?.name} — {plan?.price.toLocaleString('ru-RU')} ₽</p>
                  </div>
                  <button onClick={() => setShowPayment(false)} className="icon-btn">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handlePay} className="p-6 space-y-4">
                  {/* Payment methods */}
                  <div className="flex gap-2">
                    {['💳 Карта', '📱 СБП', '🏦 QR'].map(m => (
                      <button
                        key={m}
                        type="button"
                        className="flex-1 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 text-sm font-medium text-gray-600 dark:text-gray-300 bg-white/50 dark:bg-white/5 hover:bg-orange-50 dark:hover:bg-white/10 transition-all first:bg-orange-50 dark:first:bg-orange-500/10 first:border-orange-200 dark:first:border-orange-500/30 first:text-orange-600 dark:first:text-orange-400"
                      >
                        {m}
                      </button>
                    ))}
                  </div>

                  {/* Card form */}
                  <div className="space-y-3">
                    <div>
                      <label className="filter-label">Номер карты</label>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={cardNum}
                        onChange={e => setCardNum(formatCard(e.target.value))}
                        placeholder="0000 0000 0000 0000"
                        maxLength={19}
                        required
                        className="filter-input mt-1"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="filter-label">Срок</label>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={cardExp}
                          onChange={e => setCardExp(formatExp(e.target.value))}
                          placeholder="MM/YY"
                          maxLength={5}
                          required
                          className="filter-input mt-1"
                        />
                      </div>
                      <div>
                        <label className="filter-label">CVV</label>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={cardCvv}
                          onChange={e => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                          placeholder="•••"
                          maxLength={3}
                          required
                          className="filter-input mt-1"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="filter-label">Имя на карте</label>
                      <input
                        type="text"
                        value={cardName}
                        onChange={e => setCardName(e.target.value.toUpperCase())}
                        placeholder="IVAN IVANOV"
                        required
                        className="filter-input mt-1"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-bold rounded-2xl shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] transition-all"
                  >
                    Оплатить {plan?.price.toLocaleString('ru-RU')} ₽
                  </button>

                  <p className="text-xs text-center text-gray-400">
                    🔒 Защищено SSL · ЮKassa · Данные не хранятся
                  </p>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
