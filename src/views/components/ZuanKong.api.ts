import {defHttp} from "/@/utils/http/axios";
import { useMessage } from "/@/hooks/web/useMessage";

const { createConfirm } = useMessage();

enum Api {
  list = '/zuankong/zuanKongCopy/rootList',
  save='/zuankong/zuanKongCopy/add',
  edit='/zuankong/zuanKongCopy/edit',
  queryById='/zuankong/zuanKongCopy/queryById',
  deleteZuanKongCopy = '/zuankong/zuanKongCopy/delete',
  importExcel = '/zuankong/zuanKongCopy/importExcel',
  exportXls = '/zuankong/zuanKongCopy/exportXls',
  loadTreeData = '/zuankong/zuanKongCopy/loadTreeRoot',
  getChildList = '/zuankong/zuanKongCopy/childList',
  getChildListBatch = '/zuankong/zuanKongCopy/getChildListBatch',
}

/**
 * 导出api
 * @param params
 */
export const getExportUrl = Api.exportXls;
/**
 * 导入api
 * @param params
 */
export const getImportUrl = Api.importExcel;
/**
 * 列表接口
 * @param params
 */
export const list = (params) =>
  defHttp.get({url: Api.list, params});
/**
 * 删除
 */
export const deleteZuanKongCopy = (params,handleSuccess) => {
  return defHttp.delete({url: Api.deleteZuanKongCopy, params}, {joinParamsToUrl: true}).then(() => {
    handleSuccess();
  });
}
/**
 * 批量删除
 * @param params
 */
export const batchDeleteZuanKongCopy = (params, handleSuccess) => {
  createConfirm({
    iconType: 'warning',
    title: '确认删除',
    content: '是否删除选中数据',
    okText: '确认',
    cancelText: '取消',
    onOk: () => {
      return defHttp.delete({url: Api.deleteZuanKongCopy, data: params}, {joinParamsToUrl: true}).then(() => {
        handleSuccess();
      });
    }
  });
}
/**
 * 保存或者更新
 * @param params
 */
export const saveOrUpdateDict = (params, isUpdate) => {
  let url = isUpdate ? Api.edit : Api.save;
  return defHttp.post({url: url, params});
}
/**
 * 查询全部树形节点数据
 * @param params
 */
export const loadTreeData = (params) =>
  defHttp.get({url: Api.loadTreeData,params});

export const queryById = (params) =>
  defHttp.get({url: Api.queryById,params});


/**
 * 查询子节点数据
 * @param params
 */
export const getChildList = (params) =>
  defHttp.get({url: Api.getChildList, params});
/**
 * 批量查询子节点数据
 * @param params
 */
export const getChildListBatch = (params) =>
  defHttp.get({url: Api.getChildListBatch, params},{isTransformResponse:false});
