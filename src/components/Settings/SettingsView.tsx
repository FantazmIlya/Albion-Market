import { useState } from 'react';
import { motion } from 'framer-motion';
import { Crown, Shield, DollarSign, Clock, Map, BarChart3, Save, RotateCcw, CheckCircle } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { CITIES, CATEGORIES, TAX_RATES } from '../../constants/items';
import { formatSilver } from '../../services/arbitrage';
import { cn } from '../../utils/cn';

export default function SettingsView() {
  const { settings, updateSettings } = useStore();
  const [saved, setSaved] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    updateSettings({
      taxRate: TAX_RATES.PREMIUM,
      isPremium: true,
      minProfit: 5000,
      minVolume: 1,
      maxDataAge: 1440,
      selectedCategories: [],
      selectedCities: CITIES.filter(c => c !== 'Black Market') as string[],
      minTier: 3,
      maxTier: 8,
    });
  };

  const toggleCategory = (id: string) => {
    const cats = settings.selectedCategories;
    updateSettings({
      selectedCategories: cats.includes(id) ? cats.filter(c => c !== id) : [...cats, id]
    });
  };

  const toggleCity = (city: string) => {
    const cities = settings.selectedCities;
    if (cities.includes(city)) {
      if (cities.length > 2) updateSettings({ selectedCities: cities.filter(c => c !== city) });
    } else {
      updateSettings({ selectedCities: [...cities, city] });
    }
  };

  return (
    <div className="max-w-2xl space-y-5">
      {/* Premium Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl p-6
          bg-gradient-to-br from-amber-500 to-orange-600 text-white"
      >
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
              <Crown className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg">AlbionTrade Premium</h3>
              <p className="text-amber-100 text-sm">История 30 дней · Автор. транспортировки · Без рекламы</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold">299₽</p>
            <p className="text-amber-100 text-xs">/месяц</p>
          </div>
        </div>
        <div className="mt-4 flex gap-3 relative z-10">
          <button
            onClick={() => setShowPayment(true)}
            className="flex-1 py-2.5 bg-white text-orange-600 rounded-xl font-bold text-sm hover:bg-amber-50 transition-colors"
          >
            Оформить подписку
          </button>
          <button className="px-4 py-2.5 bg-white/20 rounded-xl text-sm font-medium hover:bg-white/30 transition-colors">
            1999₽/год (-44%)
          </button>
        </div>

        {/* Payment Modal */}
        {showPayment && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowPayment(false)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={e => e.stopPropagation()}
              className="bg-white dark:bg-gray-800 rounded-3xl p-6 w-full max-w-sm shadow-2xl"
            >
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Оплата подписки</h3>
              <p className="text-gray-400 text-sm mb-4">ЮKassa — безопасная оплата</p>
              
              <div className="space-y-3 mb-4">
                {[
                  { plan: 'Месяц', price: '299₽', desc: 'Разовый доступ на 30 дней' },
                  { plan: 'Год', price: '1999₽', desc: 'Экономия 44% · 2988₽/год' },
                ].map(opt => (
                  <div key={opt.plan} className="p-4 rounded-xl border-2 border-gray-200 dark:border-gray-600 cursor-pointer
                    hover:border-amber-400 transition-colors">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">{opt.plan}</p>
                        <p className="text-xs text-gray-400">{opt.desc}</p>
                      </div>
                      <p className="font-bold text-amber-600">{opt.price}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="space-y-2 mb-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Способ оплаты</p>
                <div className="grid grid-cols-2 gap-2">
                  {['💳 Карта', '📱 СБП', '🅟 SberPay', '🍎 ApplePay'].map(m => (
                    <button key={m} className="py-2.5 rounded-xl text-sm border border-gray-200 dark:border-gray-600
                      hover:border-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-all">
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              
              <button className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold transition-colors">
                Перейти к оплате
              </button>
              <p className="text-[10px] text-gray-400 text-center mt-2">
                Оплата через ЮKassa · Защищено шифрованием
              </p>
            </motion.div>
          </div>
        )}
      </motion.div>

      {/* Tax Settings */}
      <SettingSection icon={<DollarSign className="w-4 h-4" />} title="Налоги рынка">
        <div className="space-y-4">
          <div className="flex gap-3">
            <button
              onClick={() => updateSettings({ isPremium: true, taxRate: TAX_RATES.PREMIUM })}
              className={cn(
                'flex-1 flex items-center gap-3 p-4 rounded-xl border-2 transition-all',
                settings.isPremium
                  ? 'border-amber-400 bg-amber-50 dark:bg-amber-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-amber-300'
              )}
            >
              <Crown className={cn('w-5 h-5', settings.isPremium ? 'text-amber-500' : 'text-gray-400')} />
              <div className="text-left">
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Premium</p>
                <p className="text-xs text-gray-400">Налог 3%</p>
              </div>
            </button>
            <button
              onClick={() => updateSettings({ isPremium: false, taxRate: TAX_RATES.NON_PREMIUM })}
              className={cn(
                'flex-1 flex items-center gap-3 p-4 rounded-xl border-2 transition-all',
                !settings.isPremium
                  ? 'border-amber-400 bg-amber-50 dark:bg-amber-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-amber-300'
              )}
            >
              <Shield className={cn('w-5 h-5', !settings.isPremium ? 'text-amber-500' : 'text-gray-400')} />
              <div className="text-left">
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Без Premium</p>
                <p className="text-xs text-gray-400">Налог 7.5%</p>
              </div>
            </button>
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 px-1">
            Текущий налог: {(settings.isPremium ? 3 : 7.5)}% — применяется ко всем расчётам прибыли
          </p>
        </div>
      </SettingSection>

      {/* Profit Filter */}
      <SettingSection icon={<BarChart3 className="w-4 h-4" />} title="Фильтры прибыли">
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600 dark:text-gray-300">Мин. прибыль за предмет</span>
              <span className="font-semibold text-amber-600">{formatSilver(settings.minProfit)}</span>
            </div>
            <input
              type="range"
              min={0} max={500000} step={5000}
              value={settings.minProfit}
              onChange={e => updateSettings({ minProfit: Number(e.target.value) })}
              className="w-full accent-amber-500"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>0</span><span>100K</span><span>250K</span><span>500K</span>
            </div>
          </div>

          {/* Tier Range */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">Мин. тир</label>
              <select
                value={settings.minTier}
                onChange={e => updateSettings({ minTier: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl text-sm bg-gray-50 dark:bg-gray-700
                  border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white
                  focus:outline-none focus:border-amber-400"
              >
                {[2,3,4,5,6,7,8].map(t => <option key={t} value={t}>T{t}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">Макс. тир</label>
              <select
                value={settings.maxTier}
                onChange={e => updateSettings({ maxTier: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl text-sm bg-gray-50 dark:bg-gray-700
                  border border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white
                  focus:outline-none focus:border-amber-400"
              >
                {[3,4,5,6,7,8].map(t => <option key={t} value={t}>T{t}</option>)}
              </select>
            </div>
          </div>
        </div>
      </SettingSection>

      {/* Data Age */}
      <SettingSection icon={<Clock className="w-4 h-4" />} title="Свежесть данных">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600 dark:text-gray-300">Макс. возраст данных</span>
            <span className="font-semibold text-amber-600">
              {settings.maxDataAge >= 1440 ? '24 часа' : settings.maxDataAge >= 60 ? `${Math.round(settings.maxDataAge / 60)}ч` : `${settings.maxDataAge}мин`}
            </span>
          </div>
          <input
            type="range"
            min={30} max={1440} step={30}
            value={settings.maxDataAge}
            onChange={e => updateSettings({ maxDataAge: Number(e.target.value) })}
            className="w-full accent-amber-500"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>30мин</span><span>2ч</span><span>6ч</span><span>24ч</span>
          </div>
        </div>
      </SettingSection>

      {/* Cities */}
      <SettingSection icon={<Map className="w-4 h-4" />} title="Активные города">
        <div className="flex flex-wrap gap-2">
          {CITIES.filter(c => c !== 'Black Market').map(city => (
            <button
              key={city}
              onClick={() => toggleCity(city)}
              className={cn(
                'px-3 py-2 rounded-xl text-xs font-medium border transition-all',
                settings.selectedCities.includes(city)
                  ? 'bg-amber-500 text-white border-amber-500'
                  : 'bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-600'
              )}
            >
              {city}
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-2">Минимум 2 города для сравнения цен</p>
      </SettingSection>

      {/* Categories */}
      <SettingSection icon={<BarChart3 className="w-4 h-4" />} title="Категории предметов">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => toggleCategory(cat.id)}
              className={cn(
                'flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition-all',
                settings.selectedCategories.includes(cat.id)
                  ? 'bg-amber-500 text-white border-amber-500'
                  : 'bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-600'
              )}
            >
              {cat.emoji} {cat.name}
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-2">
          {settings.selectedCategories.length === 0
            ? 'Все категории включены'
            : `Выбрано: ${settings.selectedCategories.length} категорий`}
        </p>
      </SettingSection>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={handleReset}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border
            border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300
            hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          Сбросить
        </button>
        <button
          onClick={handleSave}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold
            bg-amber-500 hover:bg-amber-600 text-white transition-all shadow-lg shadow-amber-500/25"
        >
          {saved ? (
            <>
              <CheckCircle className="w-4 h-4" />
              Сохранено!
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              Сохранить настройки
            </>
          )}
        </button>
      </div>
    </div>
  );
}

function SettingSection({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl bg-white dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/50 p-5"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 rounded-lg bg-amber-100 dark:bg-amber-900/30 
          flex items-center justify-center text-amber-600 dark:text-amber-400">
          {icon}
        </div>
        <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{title}</h3>
      </div>
      {children}
    </motion.div>
  );
}
