export interface Video {
    id: string;
    title: string;
    duration: string; // e.g. "12:30"
    thumbnailUrl: string;
    videoUrl: string;
    isFree?: boolean;
}

export interface Month {
    id: string; // format: "YYYY-MM"
    name: string; // e.g. "February"
    year: number;
    videos: Video[];
}

export interface UserState {
    purchasedMonthIds: string[];
}
