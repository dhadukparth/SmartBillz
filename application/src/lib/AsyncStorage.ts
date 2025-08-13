import AsyncStorage from "@react-native-async-storage/async-storage";

class AsyncStorageService {
  /**
   * Store data in AsyncStorage
   */
  static async setItem<T>(key: string, value: T): Promise<void> {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, jsonValue);
    } catch (error) {
      console.error(`Error storing data for key ${key}:`, error);
      throw error;
    }
  }

  /**
   * Retrieve data from AsyncStorage
   */
  static async getItem<T>(key: string): Promise<T | null> {
    try {
      const jsonValue = await AsyncStorage.getItem(key);
      
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error(`Error retrieving data for key ${key}:`, error);
      return null;
    }
  }

  /**
   * Remove specific item from AsyncStorage
   */
  static async removeItem(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing data for key ${key}:`, error);
      throw error;
    }
  }

  /**
   * Clear all data from AsyncStorage
   */
  static async clear(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error("Error clearing AsyncStorage:", error);
      throw error;
    }
  }

  /**
   * Remove multiple items from AsyncStorage
   */
  static async removeMultipleItems(keys: string[]): Promise<void> {
    try {
      await AsyncStorage.multiRemove(keys);
    } catch (error) {
      console.error("Error removing multiple items:", error);
      throw error;
    }
  }

  /**
   * Get multiple items from AsyncStorage
   */
  static async getMultipleItems<T>(
    keys: string[]
  ): Promise<Record<string, T | null>> {
    try {
      const results = await AsyncStorage.multiGet(keys);
      const data: Record<string, T | null> = {};

      results.forEach(([key, value]: any) => {
        data[key] = value ? JSON.parse(value) : null;
      });

      return data;
    } catch (error) {
      console.error("Error getting multiple items:", error);
      return {};
    }
  }

  /**
   * Check if a key exists in AsyncStorage
   */
  static async hasItem(key: string): Promise<boolean> {
    try {
      const value = await AsyncStorage.getItem(key);
      return value !== null;
    } catch (error) {
      console.error(`Error checking existence of key ${key}:`, error);
      return false;
    }
  }
}

export default AsyncStorageService;
