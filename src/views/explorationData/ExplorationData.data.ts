import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
import { getWeekMonthQuarterYear } from '/@/utils';
//列表数据
export const columns: BasicColumn[] = [
  {
    title: '序号',
    dataIndex: 'index',
    align: 'center',
    width: 60,
    customRender: (a) => {
      return a.renderIndex + 1
    },
  },
   {
    title: '资料名称',
    align: 'left',
    dataIndex: 'explorationName'
   },
   {
    title: '资料PDF',
    align: 'center',
    dataIndex: 'dataFileString'
   },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
	{
      label: "资料名称",
      field: "explorationName",
      component: 'Input',
      //colProps: {span: 6},
     },
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: '父级节点',
    field: 'pid',
    component: 'JTreeSelect',
    componentProps: {
      dict: "exploration_data,exploration_name,id",
      pidField: "pid",
      pidValue: "0",
      hasChildField: "has_child",
    },
  },
  {
    label: '资料名称',
    field: 'explorationName',
    component: 'Input',
  },
  {
    label: '资料PDF',
    field: 'dataFileString',
    component: 'JUpload',
    componentProps:{
     },
  },
	// TODO 主键隐藏字段，目前写死为ID
	{
	  label: '',
	  field: 'id',
	  component: 'Input',
	  show: false
	},
];

// 高级查询数据
export const superQuerySchema = {
  explorationName: {title: '资料名称',order: 1,view: 'text', type: 'string',},
  dataFile: {title: '资料PDF',order: 2,view: 'file', type: 'string',},
};


/**
* 流程表单调用这个方法获取formSchema
* @param param
*/
export function getBpmFormSchema(_formData): FormSchema[]{
  // 默认和原始表单保持一致 如果流程中配置了权限数据，这里需要单独处理formSchema
  return formSchema;
}
