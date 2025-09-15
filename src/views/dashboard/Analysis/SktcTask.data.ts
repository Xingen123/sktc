import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
import {JVxeTypes,JVxeColumn} from '/@/components/jeecg/JVxeTable/types'
//列表数据
export const columns: BasicColumn[] = [
   {
    title: '任务名称',
    align:"center",
    dataIndex: 'name'
   },
   {
    title: '算法模块',
    align:"center",
    dataIndex: 'sfType_dictText'
   },
   {
    title: '计算类型',
    align:"center",
    dataIndex: 'jsType_dictText'
   },
   {
    title: '求解类型',
    align:"center",
    dataIndex: 'qjType_dictText'
   },
   {
    title: '任务时间类型',
    align:"center",
    dataIndex: 'timeType_dictText'
   },
   {
    title: '开始时间',
    align:"center",
    dataIndex: 'startTime'
   },
   {
    title: '结束时间',
    align:"center",
    dataIndex: 'endTime'
   },
   {
    title: '计算文件',
    align:"center",
    dataIndex: 'fileString'
   },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
	{
      label: "任务名称",
      field: "name",
      component: 'Input',
      colProps: {span: 6},
 	},
	{
      label: "算法模块",
      field: "sfType",
      component: 'JDictSelectTag',
      componentProps:{
          dictCode:"sf_code"
      },
      colProps: {span: 6},
 	},
	{
      label: "计算类型",
      field: "jsType",
      component: 'JDictSelectTag',
      componentProps:{
          dictCode:"js_type_code"
      },
      colProps: {span: 6},
 	},
	{
      label: "求解类型",
      field: "qjType",
      component: 'JDictSelectTag',
      componentProps:{
          dictCode:"qj_type"
      },
      colProps: {span: 6},
 	},
	{
      label: "任务时间类型",
      field: "timeType",
      component: 'JDictSelectTag',
      componentProps:{
          dictCode:"time_type"
      },
      colProps: {span: 6},
 	},
	{
      label: "开始时间",
      field: "startTime",
      component: 'DatePicker',
      componentProps: {
         showTime:true,
         valueFormat: 'YYYY-MM-DD HH:mm:ss'
       },
      colProps: {span: 6},
 	},
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: '任务名称',
    field: 'name',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入任务名称!'},
          ];
     },
  },
  {
    label: '算法模块',
    field: 'sfType',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"sf_code"
     },
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入算法模块!'},
          ];
     },
  },
  {
    label: '计算类型',
    field: 'jsType',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"js_type_code"
     },
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入计算类型!'},
          ];
     },
  },
  {
    label: '求解类型',
    field: 'qjType',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"qj_type"
     },
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入求解类型!'},
          ];
     },
  },
  {
    label: '任务时间类型',
    field: 'timeType',
    component: 'JDictSelectTag',
    componentProps:{
        dictCode:"time_type"
     },
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入任务时间类型!'},
          ];
     },
  },
  {
    label: '开始时间',
    field: 'startTime',
    component: 'DatePicker',
    componentProps: {
       showTime:true,
       valueFormat: 'YYYY-MM-DD HH:mm:ss'
     },
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入开始时间!'},
          ];
     },
  },
  {
    label: '结束时间',
    field: 'endTime',
    component: 'DatePicker',
    componentProps: {
       showTime:true,
       valueFormat: 'YYYY-MM-DD HH:mm:ss'
     },
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入结束时间!'},
          ];
     },
  },
  {
    label: '计算文件',
    field: 'fileString',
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
//子表单数据
//子表表格配置
