import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
import { getWeekMonthQuarterYear } from '/@/utils';
//列表数据
export const columns: BasicColumn[] = [
   {
    title: '模型名称',
    align:"center",
    dataIndex: 'name'
   },
   {
    title: '模型编号',
    align:"center",
    dataIndex: 'code'
   },
   {
    title: '所属项目',
    align:"center",
    dataIndex: 'project'
   },
   {
    title: '提供单位',
    align:"center",
    dataIndex: 'danwei'
   },
   {
    title: '扩展描述',
    align:"center",
    dataIndex: 'area'
   },
   {
    title: '备注',
    align:"center",
    dataIndex: 'remark'
   },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
	{
      label: "创建日期",
      field: 'createTime',
      component: 'DatePicker',
      componentProps: {
         showTime:true,
         valueFormat: 'YYYY-MM-DD HH:mm:ss'
       },
      //colProps: {span: 6},
 	},
	{
      label: "模型名称",
      field: 'name',
      component: 'Input',
      //colProps: {span: 6},
 	},
	{
      label: "模型编号",
      field: 'code',
      component: 'Input',
      //colProps: {span: 6},
 	},
	{
      label: "所属项目",
      field: 'project',
      component: 'Input',
      //colProps: {span: 6},
 	},
	{
      label: "提供单位",
      field: 'danwei',
      component: 'Input',
      //colProps: {span: 6},
 	},
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: '模型名称',
    field: 'name',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入模型名称!'},
          ];
     },
  },
  {
    label: '模型编号',
    field: 'code',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入模型编号!'},
          ];
     },
  },
  {
    label: '所属项目',
    field: 'project',
    component: 'Input',
  },
  {
    label: '提供单位',
    field: 'danwei',
    component: 'Input',
  },
  {
    label: '扩展描述',
    field: 'area',
    component: 'Input',
  },
  {
    label: '备注',
    field: 'remark',
    component: 'Input',
  },
  {
    label: 'uuid',
    field: 'uuid',
    component: 'Input',
    show: false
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
  name: {title: '模型名称',order: 1,view: 'text', type: 'string',},
  code: {title: '模型编号',order: 2,view: 'text', type: 'string',},
  project: {title: '所属项目',order: 3,view: 'text', type: 'string',},
  danwei: {title: '提供单位',order: 4,view: 'text', type: 'string',},
  area: {title: '扩展描述',order: 5,view: 'text', type: 'string',},
  remark: {title: '备注',order: 6,view: 'text', type: 'string',},
  uuid: {title: 'uuid',order: 7,view: 'text', type: 'string',},
};

/**
* 流程表单调用这个方法获取formSchema
* @param param
*/
export function getBpmFormSchema(_formData): FormSchema[]{
  // 默认和原始表单保持一致 如果流程中配置了权限数据，这里需要单独处理formSchema
  return formSchema;
}