import { request } from 'umi';

// 列表
export const queryListReq = (params: any) =>
  request('/api/v1/carousel', {
    method: 'get',
    params,
    needCode: true,
  });


export const deleteItemReq = (params: any) =>
  request('/api/v1/carousel', {
    method: 'delete',
    data: params,
    needCode: true,
  });


export const createItemReq = (params: any) =>
  request('/api/v1/carousel', {
    method: 'post',
    data: params,
    needCode: true,
  });
// 详情
export const queryChangeLogReq = (params: any) =>
  request(`/api/system/change/log/detail?id=${params}`, {
    method: 'get',
    needCode: true,
  });
