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
    title: '钻孔名称',
    align: 'center',
    dataIndex: 'name'
   },
   {
    title: '钻孔编号',
    align: 'center',
    dataIndex: 'code'
   },
   {
    title: '类型',
    align: 'center',
    dataIndex: 'type'
   },
   {
    title: '钻孔深度',
    align: 'center',
    dataIndex: 'sd'
   },
   {
    title: 'X坐标',
    align: 'center',
    dataIndex: 'lon'
   },
   {
    title: 'Y坐标',
    align: 'center',
    dataIndex: 'lat'
   },
   {
    title: '孔口标高',
    align: 'center',
    dataIndex: 'alt'
   },
   {
    title: '所属工程',
    align: 'center',
    dataIndex: 'project'
   },
   {
    title: '取样地点',
    align: 'center',
    dataIndex: 'location'
   },
   {
    title: '取样时间',
    align: 'center',
    dataIndex: 'datetime'
   },
   {
    title: '扩展信息',
    align: 'center',
    dataIndex: 'infotext'
   },
   {
    title: '备注',
    align: 'center',
    dataIndex: 'remark',
   },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
	{
      label: "钻孔名称",
      field: "name",
      component: 'Input',
      //colProps: {span: 6},
     },
	{
      label: "钻孔编号",
      field: "code",
      component: 'Input',
      //colProps: {span: 6},
     },
	{
      label: "类型",
      field: "type",
      component: 'Input',
      //colProps: {span: 6},
     },
	{
      label: "所属工程",
      field: "project",
      component: 'Input',
      //colProps: {span: 6},
     },
	{
      label: "取样地点",
      field: "location",
      component: 'Input',
      //colProps: {span: 6},
     },
	{
      label: "取样时间",
      field: "datetime",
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
      dict: "zuan_kong_copy,name,id",
      pidField: "pid",
      pidValue: "0",
      hasChildField: "has_child",
    },
  },
  {
    label: '钻孔名称',
    field: 'name',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入钻孔名称!'},
          ];
     },
  },
  {
    label: '钻孔编号',
    field: 'code',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入钻孔编号!'},
          ];
     },
  },
  {
    label: '类型',
    field: 'type',
    component: 'Input',
  },
  {
    label: '钻孔深度',
    field: 'sd',
    component: 'Input',
  },
  {
    label: 'X坐标',
    field: 'lon',
    component: 'Input',
  },
  {
    label: 'Y坐标',
    field: 'lat',
    component: 'Input',
  },
  {
    label: '孔口标高',
    field: 'alt',
    component: 'Input',
  },
  {
    label: '所属工程',
    field: 'project',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入所属工程!'},
          ];
     },
  },
  {
    label: '取样地点',
    field: 'location',
    component: 'Input',
  },
  {
    label: '取样时间',
    field: 'datetime',
    component: 'Input',
  },
  {
    label: '扩展信息',
    field: 'infotext',
    component: 'Input',
  },
  {
    label: '备注',
    field: 'remark',
    component: 'JEditor',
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
  name: {title: '钻孔名称',order: 1,view: 'text', type: 'string',},
  code: {title: '钻孔编号',order: 2,view: 'text', type: 'string',},
  type: {title: '类型',order: 3,view: 'text', type: 'string',},
  sd: {title: '钻孔深度',order: 4,view: 'text', type: 'string',},
  xy: {title: '钻孔坐标',order: 5,view: 'text', type: 'string',},
  alt: {title: '孔口标高',order: 6,view: 'text', type: 'string',},
  lon: {title: '经度',order: 7,view: 'text', type: 'string',},
  lat: {title: '纬度',order: 8,view: 'text', type: 'string',},
  project: {title: '所属工程',order: 9,view: 'text', type: 'string',},
  location: {title: '取样地点',order: 10,view: 'text', type: 'string',},
  datetime: {title: '取样时间',order: 11,view: 'text', type: 'string',},
  infotext: {title: '扩展信息',order: 12,view: 'text', type: 'string',},
  remark: {title: '备注',order: 13,view: 'umeditor', type: 'string',},
};


/**
* 流程表单调用这个方法获取formSchema
* @param param
*/
export function getBpmFormSchema(_formData): FormSchema[]{
  // 默认和原始表单保持一致 如果流程中配置了权限数据，这里需要单独处理formSchema
  return formSchema;
}
