export function read(key) {
  try {
    return localStorage.getItem("zs:" + key);
  } catch {
    return null;
  }
}

export function save(key, value) {
  try {
    localStorage.setItem("zs:" + key, value);
  } catch {
    /* 无本地存储时跳过 */
  }
}
