/**
 * TypeScript type definitions for redux-persist-webextension-storage
 * https://www.npmjs.com/package/redux-persist-webextension-storage
 */

export interface ReduxPersistStorage {
  /**
   * Gets an item from storage
   * @param key - The key to get
   * @returns The value or null if not found
   */
  getItem(key: string): Promise<unknown>;
  /**
   * Removes an item from storage
   * @param key - The key to remove
   */
  removeItem(key: string): Promise<void>;
  /**
   * Sets an item in storage
   * @param key - The key to set
   * @param value - The value to store
   */
  setItem(key: string, value: unknown): Promise<void>;
}

/**
 * Creates a WebExtension storage engine for redux-persist
 * @param type - The storage type: "local" or "sync"
 * @returns A storage engine compatible with redux-persist
 */
export default function createStorage(type: 'local' | 'sync'): ReduxPersistStorage;

/**
 * Local storage engine
 */
export const localStorage: ReduxPersistStorage;

/**
 * Sync storage engine
 */
export const syncStorage: ReduxPersistStorage;
