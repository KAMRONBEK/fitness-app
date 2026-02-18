import React, { createContext, useCallback, useContext, useState } from 'react';

export type Locale = 'uz' | 'ru';

const translations = {
  uz: {
    // Tabs
    home: 'Asosiy',
    profile: 'Profil',

    // Home screen
    heroTitle: 'Sizning Fitness\nSayohatingiz',
    heroSubtitle: 'Premium mashq videolari — har oyni oching va to\'liq kutubxonaga kiring.',
    thisMonth: 'Shu oy',
    comingUp: 'Kelgusi oylar',
    previousMonths: 'Oldingi oylar',
    current: 'JORIY',
    locked: 'Yopiq',
    unlocked: 'Ochiq',
    workouts: 'mashqlar',

    // Month detail
    workoutsAvailable: 'mashq mavjud',
    unlockFor: 'Ochish',
    tapToPlay: 'Bosib ko\'ring',
    subscribeToUnlock: 'Obuna bo\'ling',
    free: 'BEPUL',
    monthNotFound: 'Oy topilmadi',

    // Video player
    premiumContent: 'Premium kontent',
    subscribeToWatch: 'quyidagi obunga a\'zo bo\'ling',
    videoNotFound: 'Video topilmadi',

    // Subscribe modal
    unlock: 'Ochish',
    perMonth: '/ oy',
    premiumWorkouts: 'premium mashq videolari',
    fullMonthAccess: 'Butun oy davomida kirish',
    unlimitedRewatch: 'Cheksiz qayta ko\'rish',
    allDevices: 'Barcha qurilmalaringizda',
    purchaseFor: 'Sotib olish',
    processing: 'Jarayonda...',
    demoDisclaimer: 'Bu demo. Haqiqiy to\'lov olinmaydi.',
    purchaseComplete: '🎉 Xarid yakunlandi!',
    purchaseCompleteMsg: 'mashqlarga kirish huquqiga ega bo\'ldingiz',
    startTraining: 'Mashqni boshlash',
    alreadyUnlocked: 'Allaqachon ochilgan!',
    fullAccess: 'Siz to\'liq kirishga egasiz',
    goBack: 'Orqaga',
    close: '✕ Yopish',

    // Profile
    fitnessMember: 'Fitness a\'zo',
    monthsUnlocked: 'Ochilgan\noylar',
    videosAvailable: 'Mavjud\nvideolar',
    yourPurchases: 'Xaridlaringiz',
    noPurchases: 'Hali xarid yo\'q',
    subscribeToStart: 'Boshlash uchun oyga obuna bo\'ling',
    developerTools: 'Dasturchi vositalari',
    resetDescription: 'Test maqsadida barcha xarid ma\'lumotlarini tozalash.',
    resetAllData: 'Barcha ma\'lumotlarni tozalash',
    resetTitle: 'Barcha xaridlarni tozalash',
    resetMessage: 'Bu barcha sotib olingan oylarni o\'chiradi. Bu amalni bekor qilib bo\'lmaydi.',
    cancel: 'Bekor qilish',
    reset: 'Tozalash',

    // Language
    language: 'Til',
    switchLang: 'Русский',

    // Month names
    months: {
      January: 'Yanvar',
      February: 'Fevral',
      March: 'Mart',
      April: 'Aprel',
      May: 'May',
      June: 'Iyun',
      July: 'Iyul',
      August: 'Avgust',
      September: 'Sentabr',
      October: 'Oktabr',
      November: 'Noyabr',
      December: 'Dekabr',
    } as Record<string, string>,
  },
  ru: {
    // Tabs
    home: 'Главная',
    profile: 'Профиль',

    // Home screen
    heroTitle: 'Ваш Фитнес\nПуть',
    heroSubtitle: 'Премиум тренировки — разблокируйте каждый месяц для полного доступа.',
    thisMonth: 'Этот месяц',
    comingUp: 'Скоро',
    previousMonths: 'Прошлые месяцы',
    current: 'ТЕКУЩИЙ',
    locked: 'Закрыт',
    unlocked: 'Открыт',
    workouts: 'тренировок',

    // Month detail
    workoutsAvailable: 'тренировок доступно',
    unlockFor: 'Открыть за',
    tapToPlay: 'Нажмите для просмотра',
    subscribeToUnlock: 'Подпишитесь',
    free: 'БЕСПЛАТНО',
    monthNotFound: 'Месяц не найден',

    // Video player
    premiumContent: 'Премиум контент',
    subscribeToWatch: 'Подпишитесь, чтобы смотреть',
    videoNotFound: 'Видео не найдено',

    // Subscribe modal
    unlock: 'Открыть',
    perMonth: '/ мес',
    premiumWorkouts: 'премиум тренировок',
    fullMonthAccess: 'Доступ на весь месяц',
    unlimitedRewatch: 'Неограниченный повторный просмотр',
    allDevices: 'На всех ваших устройствах',
    purchaseFor: 'Купить за',
    processing: 'Обработка...',
    demoDisclaimer: 'Это демо. Реальная оплата не взимается.',
    purchaseComplete: '🎉 Покупка завершена!',
    purchaseCompleteMsg: 'тренировок теперь доступны',
    startTraining: 'Начать тренировку',
    alreadyUnlocked: 'Уже разблокировано!',
    fullAccess: 'У вас полный доступ к',
    goBack: 'Назад',
    close: '✕ Закрыть',

    // Profile
    fitnessMember: 'Участник',
    monthsUnlocked: 'Открыто\nмесяцев',
    videosAvailable: 'Доступно\nвидео',
    yourPurchases: 'Ваши покупки',
    noPurchases: 'Покупок пока нет',
    subscribeToStart: 'Подпишитесь на месяц для начала',
    developerTools: 'Инструменты разработчика',
    resetDescription: 'Сброс всех данных покупок для тестирования.',
    resetAllData: 'Сбросить все данные',
    resetTitle: 'Сбросить все покупки',
    resetMessage: 'Это удалит все купленные месяцы. Действие нельзя отменить.',
    cancel: 'Отмена',
    reset: 'Сбросить',

    // Language
    language: 'Язык',
    switchLang: 'O\'zbek',

    // Month names
    months: {
      January: 'Январь',
      February: 'Февраль',
      March: 'Март',
      April: 'Апрель',
      May: 'Май',
      June: 'Июнь',
      July: 'Июль',
      August: 'Август',
      September: 'Сентябрь',
      October: 'Октябрь',
      November: 'Ноябрь',
      December: 'Декабрь',
    } as Record<string, string>,
  },
} as const;

export type TranslationKey = keyof Omit<(typeof translations)['uz'], 'months'>;

interface I18nContextValue {
  locale: Locale;
  t: (key: TranslationKey) => string;
  monthName: (englishName: string) => string;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>('uz');

  const t = useCallback(
    (key: TranslationKey) => translations[locale][key] as string,
    [locale]
  );

  const monthName = useCallback(
    (englishName: string) => translations[locale].months[englishName] ?? englishName,
    [locale]
  );

  const toggleLocale = useCallback(() => {
    setLocale((prev) => (prev === 'uz' ? 'ru' : 'uz'));
  }, []);

  return (
    <I18nContext.Provider value={{ locale, t, monthName, setLocale, toggleLocale }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
