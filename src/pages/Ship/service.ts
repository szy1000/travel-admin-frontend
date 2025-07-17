import { request } from 'umi';

// 列表
export const queryListReq = (params: any) =>
  request('/api/v1/ship', {
    method: 'get',
    params,
    needCode: true,
  });


export const deleteItemReq = (params: any) =>
  request('/api/v1/ship', {
    method: 'delete',
    data: params,
    needCode: true,
  });


export const updateItemReq = (params: any) =>
  request('/api/v1/ship', {
    method: 'put',
    data: params,
    needCode: true,
  });

export const createItemReq = (params: any) =>
  request('/api/v1/ship', {
    method: 'post',
    data: params,
    needCode: true,
  });
// 详情

