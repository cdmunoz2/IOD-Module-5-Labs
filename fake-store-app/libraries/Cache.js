class Cache {
  constructor(maxAgeMs = 60000) {
    this.maxAgeMs = maxAgeMs;
    this.data = null;
    this.savedAt = null;
  }

  // true if we have saved data that hasn't expired yet
  isFresh() {
    return this.data !== null && Date.now() - this.savedAt < this.maxAgeMs;
  }

  get() {
    return this.isFresh() ? this.data : null;
  }

  set(data) {
    this.data = data;
    this.savedAt = Date.now();
  }

  clear() {
    this.data = null;
    this.savedAt = null;
  }
}

module.exports = Cache;
