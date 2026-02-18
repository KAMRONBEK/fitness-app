import { Month, Video } from '../types';

// Sample video URLs from Expo's public test videos
const SAMPLE_VIDEO =
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

function makeVideos(monthPrefix: string, count: number): Video[] {
    const titles = [
        'Full Body HIIT Blast',
        'Core Crusher',
        'Upper Body Strength',
        'Leg Day Power',
        'Yoga Flow & Recovery',
        'Cardio Kickbox',
        'Glute Burner',
        'Stretch & Mobility',
    ];
    const durations = ['12:30', '15:00', '20:45', '18:20', '25:10', '10:00', '22:15', '14:50'];

    return Array.from({ length: count }, (_, i) => ({
        id: `${monthPrefix}-v${i + 1}`,
        title: titles[i % titles.length],
        duration: durations[i % durations.length],
        thumbnailUrl: `https://picsum.photos/seed/${monthPrefix}-${i}/400/225`,
        videoUrl: SAMPLE_VIDEO,
        isFree: i === 0, // First video of each month is free preview
    }));
}

export const MONTHS: Month[] = [
    {
        id: '2025-11',
        name: 'November',
        year: 2025,
        videos: makeVideos('2025-11', 6),
    },
    {
        id: '2025-12',
        name: 'December',
        year: 2025,
        videos: makeVideos('2025-12', 6),
    },
    {
        id: '2026-01',
        name: 'January',
        year: 2026,
        videos: makeVideos('2026-01', 8),
    },
    {
        id: '2026-02',
        name: 'February',
        year: 2026,
        videos: makeVideos('2026-02', 8),
    },
    {
        id: '2026-03',
        name: 'March',
        year: 2026,
        videos: makeVideos('2026-03', 6),
    },
];

export function getCurrentMonthId(): string {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    return `${y}-${m}`;
}

export function getMonthById(id: string): Month | undefined {
    return MONTHS.find((m) => m.id === id);
}

export function getVideoById(videoId: string): { video: Video; month: Month } | undefined {
    for (const month of MONTHS) {
        const video = month.videos.find((v) => v.id === videoId);
        if (video) return { video, month };
    }
    return undefined;
}

export const SUBSCRIPTION_PRICE = '$9.99';
