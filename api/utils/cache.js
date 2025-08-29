function ttlCache(ms) {
    let ts = 0, data = null;
    return {
      get() { return (Date.now() - ts) < ms ? data : null; },
      set(v) { ts = Date.now(); data = v; }
    };
  }
 
  export default ttlCache
  