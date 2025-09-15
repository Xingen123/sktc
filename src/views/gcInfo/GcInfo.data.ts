import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
import { getWeekMonthQuarterYear } from '/@/utils';
//列表数据
export const columns: BasicColumn[] = [
   {
    title: '工程编码',
    align:"center",
    dataIndex: 'code'
   },
   {
    title: '工程名称',
    align:"center",
    dataIndex: 'name'
   },
   {
    title: '工程地点',
    align:"center",
    dataIndex: 'location'
   },
   {
    title: '勘察阶段',
    align:"center",
    dataIndex: 'status'
   },
   {
    title: '勘察周期',
    align:"center",
    dataIndex: 'zq'
   },
   {
    title: '勘察等级',
    align:"center",
    dataIndex: 'dengji'
   },
   {
    title: '勘察单位',
    align:"center",
    dataIndex: 'dw'
   },
   {
    title: '负责人',
    align:"center",
    dataIndex: 'fz'
   },
   {
    title: '项目状态',
    align:"center",
    dataIndex: 'projectStatus'
   },
   {
    title: '勘察点布置',
    align:"center",
    dataIndex: 'num'
   },
   {
    title: '采用坐标系统',
    align:"center",
    dataIndex: 'lon'
   },

   {
    title: '勘察报告年份',
    align:"center",
    dataIndex: 'year'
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
      label: "工程编码",
      field: 'code',
      component: 'Input',
      //colProps: {span: 6},
 	},
	{
      label: "工程名称",
      field: 'name',
      component: 'Input',
      //colProps: {span: 6},
 	},
	{
      label: "工程地点",
      field: 'location',
      component: 'Input',
      //colProps: {span: 6},
 	},
	{
      label: "勘察等级",
      field: 'dengji',
      component: 'Input',
      //colProps: {span: 6},
 	},
	{
      label: "勘察单位",
      field: 'dw',
      component: 'Input',
      //colProps: {span: 6},
 	},
	{
      label: "负责人",
      field: 'fz',
      component: 'Input',
      //colProps: {span: 6},
 	},
	{
      label: "项目状态",
      field: 'projectStatus',
      component: 'Input',
      //colProps: {span: 6},
 	},
	{
      label: "勘察点布置",
      field: 'num',
      component: 'Input',
      //colProps: {span: 6},
 	},
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: '工程编码',
    field: 'code',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入工程编码!'},
          ];
     },
  },
  {
    label: '工程名称',
    field: 'name',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入工程名称!'},
          ];
     },
  },
  {
    label: '工程地点',
    field: 'location',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入工程地点!'},
          ];
     },
  },
  {
    label: '勘察阶段',
    field: 'status',
    component: 'Input',
  },
  {
    label: '勘察周期',
    field: 'zq',
    component: 'Input',
  },
  {
    label: '勘察等级',
    field: 'dengji',
    component: 'Input',
  },
  {
    label: '勘察单位',
    field: 'dw',
    component: 'Input',
  },
  {
    label: '负责人',
    field: 'fz',
    component: 'Input',
  },
  {
    label: '项目状态',
    field: 'projectStatus',
    component: 'Input',
  },
  {
    label: '勘察点布置',
    field: 'num',
    component: 'Input',
  },
  {
    label: '采用坐标系统',
    field: 'lon',
    component: 'Input',
  },
  {
    label: '勘察报告年份',
    field: 'year',
    component: 'Input',
  },
  {
    label: '备注',
    field: 'remark',
    component: 'Input',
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
  code: {title: '工程编码',order: 0,view: 'text', type: 'string',},
  name: {title: '工程名称',order: 1,view: 'text', type: 'string',},
  location: {title: '工程地点',order: 2,view: 'text', type: 'string',},
  status: {title: '勘察阶段',order: 3,view: 'text', type: 'string',},
  zq: {title: '勘察周期',order: 4,view: 'text', type: 'string',},
  dengji: {title: '勘察等级',order: 5,view: 'text', type: 'string',},
  dw: {title: '勘察单位',order: 6,view: 'text', type: 'string',},
  fz: {title: '负责人',order: 7,view: 'text', type: 'string',},
  projectStatus: {title: '项目状态',order: 8,view: 'text', type: 'string',},
  num: {title: '勘察点布置',order: 9,view: 'text', type: 'string',},
  lon: {title: '采用坐标系统',order: 10,view: 'text', type: 'string',},
  year: {title: '勘察报告年份',order: 12,view: 'text', type: 'string',},
  remark: {title: '备注',order: 13,view: 'text', type: 'string',},
};

/**
* 流程表单调用这个方法获取formSchema
* @param param
*/
export function getBpmFormSchema(_formData): FormSchema[]{
  // 默认和原始表单保持一致 如果流程中配置了权限数据，这里需要单独处理formSchema
  return formSchema;
}