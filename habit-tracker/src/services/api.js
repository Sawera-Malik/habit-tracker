const api = {
  get: async (url) => {
    // placeholder for GET requests
    return fetch(url).then((res) => res.json());
  }
};

export default api;
