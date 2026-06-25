import type { PageParam, PageResult } from '@vben/request';

import { requestClient } from '#/api/request';

export namespace SystemAppApi {
  /** 第三方应用信息 */
  export interface App {
    id?: number;
    name: string;
    code: string;
    appKey?: string;
    appSecret?: string;
    status: number;
    remark?: string;
    createTime?: Date;
  }
}

/** 查询第三方应用分页 */
export function getAppPage(params: PageParam) {
  return requestClient.get<PageResult<SystemAppApi.App>>('/system/app/page', {
    params,
  });
}

/** 查询第三方应用详情 */
export function getApp(id: number) {
  return requestClient.get<SystemAppApi.App>(`/system/app/get?id=${id}`);
}

/** 新增第三方应用 */
export function createApp(data: SystemAppApi.App) {
  return requestClient.post('/system/app/create', data);
}

/** 修改第三方应用 */
export function updateApp(data: SystemAppApi.App) {
  return requestClient.put('/system/app/update', data);
}

/** 重置第三方应用密钥 */
export function resetAppSecret(id: number) {
  return requestClient.put(`/system/app/reset-secret?id=${id}`);
}

/** 删除第三方应用 */
export function deleteApp(id: number) {
  return requestClient.delete(`/system/app/delete?id=${id}`);
}

/** 批量删除第三方应用 */
export function deleteAppList(ids: number[]) {
  return requestClient.delete(`/system/app/delete-list?ids=${ids.join(',')}`);
}
