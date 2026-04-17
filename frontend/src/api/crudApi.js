import apiClient from "./client";

export const crudApi = {
  list: async (resource) => {
    const { data } = await apiClient.get(`/${resource}`);
    return data.data || [];
  },
  create: async (resource, payload) => {
    const { data } = await apiClient.post(`/${resource}`, payload);
    return data;
  },
  update: async (resource, id, payload) => {
    const { data } = await apiClient.put(`/${resource}/${id}`, payload);
    return data;
  },
  remove: async (resource, id) => {
    const { data } = await apiClient.delete(`/${resource}/${id}`);
    return data;
  }
};

export const customApi = {
  list: async (path) => {
    const { data } = await apiClient.get(path);
    return data.data || [];
  },
  create: async (path, payload) => {
    const { data } = await apiClient.post(path, payload);
    return data;
  },
  remove: async (path) => {
    const { data } = await apiClient.delete(path);
    return data;
  }
};
