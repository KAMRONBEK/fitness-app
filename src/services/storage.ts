import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserState } from '../types';

const STORAGE_KEY = '@fitnessapp_purchases';

export async function loadPurchases(): Promise<string[]> {
    try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
            const state: UserState = JSON.parse(raw);
            return state.purchasedMonthIds;
        }
    } catch (e) {
        console.warn('Failed to load purchases', e);
    }
    return [];
}

export async function savePurchases(monthIds: string[]): Promise<void> {
    try {
        const state: UserState = { purchasedMonthIds: monthIds };
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
        console.warn('Failed to save purchases', e);
    }
}

export async function clearPurchases(): Promise<void> {
    try {
        await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (e) {
        console.warn('Failed to clear purchases', e);
    }
}
