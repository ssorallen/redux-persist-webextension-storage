/* @flow */

import localStorage from "../src/localStorage";
import syncStorage from "../src/syncStorage";

// Mock browser.storage API
const createMockStorage = () => {
  const store = {};
  return {
    local: {
      get: jest.fn((key) => Promise.resolve({ [key]: store[key] })),
      set: jest.fn((data) => {
        Object.assign(store, data);
        return Promise.resolve();
      }),
      remove: jest.fn((key) => {
        delete store[key];
        return Promise.resolve();
      }),
    },
    sync: {
      get: jest.fn((key) => Promise.resolve({ [key]: store[key] })),
      set: jest.fn((data) => {
        Object.assign(store, data);
        return Promise.resolve();
      }),
      remove: jest.fn((key) => {
        delete store[key];
        return Promise.resolve();
      }),
    },
  };
};

describe("localStorage", () => {
  let mockStorage;

  beforeEach(() => {
    mockStorage = createMockStorage();
    global.browser = {
      storage: mockStorage,
    };
  });

  afterEach(() => {
    delete global.browser;
  });

  test("getItem returns the value for a given key", async () => {
    mockStorage.local.get.mockResolvedValueOnce({ testKey: "testValue" });
    const result = await localStorage.getItem("testKey");
    expect(result).toBe("testValue");
    expect(mockStorage.local.get).toHaveBeenCalledWith("testKey");
  });

  test("setItem stores a value with the given key", async () => {
    await localStorage.setItem("testKey", "testValue");
    expect(mockStorage.local.set).toHaveBeenCalledWith({ testKey: "testValue" });
  });

  test("removeItem removes the value for a given key", async () => {
    await localStorage.removeItem("testKey");
    expect(mockStorage.local.remove).toHaveBeenCalledWith("testKey");
  });

  test("getItem returns undefined for non-existent key", async () => {
    mockStorage.local.get.mockResolvedValueOnce({});
    const result = await localStorage.getItem("nonExistent");
    expect(result).toBeUndefined();
  });
});

describe("syncStorage", () => {
  let mockStorage;

  beforeEach(() => {
    mockStorage = createMockStorage();
    global.browser = {
      storage: mockStorage,
    };
  });

  afterEach(() => {
    delete global.browser;
  });

  test("getItem returns the value for a given key", async () => {
    mockStorage.sync.get.mockResolvedValueOnce({ testKey: "testValue" });
    const result = await syncStorage.getItem("testKey");
    expect(result).toBe("testValue");
    expect(mockStorage.sync.get).toHaveBeenCalledWith("testKey");
  });

  test("setItem stores a value with the given key", async () => {
    await syncStorage.setItem("testKey", "testValue");
    expect(mockStorage.sync.set).toHaveBeenCalledWith({ testKey: "testValue" });
  });

  test("removeItem removes the value for a given key", async () => {
    await syncStorage.removeItem("testKey");
    expect(mockStorage.sync.remove).toHaveBeenCalledWith("testKey");
  });

  test("getItem returns undefined for non-existent key", async () => {
    mockStorage.sync.get.mockResolvedValueOnce({});
    const result = await syncStorage.getItem("nonExistent");
    expect(result).toBeUndefined();
  });
});

describe("storage with complex values", () => {
  let mockStorage;

  beforeEach(() => {
    mockStorage = createMockStorage();
    global.browser = {
      storage: mockStorage,
    };
  });

  afterEach(() => {
    delete global.browser;
  });

  test("localStorage can store and retrieve objects", async () => {
    const obj = { foo: "bar", nested: { value: 123 } };
    await localStorage.setItem("objectKey", obj);
    mockStorage.local.get.mockResolvedValueOnce({ objectKey: obj });
    const result = await localStorage.getItem("objectKey");
    expect(result).toEqual(obj);
  });

  test("localStorage can store and retrieve arrays", async () => {
    const arr = [1, 2, 3, "test"];
    await localStorage.setItem("arrayKey", arr);
    mockStorage.local.get.mockResolvedValueOnce({ arrayKey: arr });
    const result = await localStorage.getItem("arrayKey");
    expect(result).toEqual(arr);
  });

  test("localStorage can store and retrieve null values", async () => {
    await localStorage.setItem("nullKey", null);
    mockStorage.local.get.mockResolvedValueOnce({ nullKey: null });
    const result = await localStorage.getItem("nullKey");
    expect(result).toBeNull();
  });
});
