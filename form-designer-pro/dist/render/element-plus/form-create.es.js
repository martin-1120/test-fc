/*!
 * FormCreate商业版可视化表单设计器-让表单设计更简单
 * xiaoyungformdesigner v0.0.3
 * (c) 2018-2024 FormCreate Team  https://form-create.com/
 * license 仅限于被授权主体（个人、企业或组织）使用
 */
(function(){"use strict";try{if(typeof document!="undefined"){var e=document.createElement("style");e.appendChild(document.createTextNode('._fc-data-table{width:100%}._fc-data-table .el-table{--el-table-header-bg-color:#e8eefc}._fc-data-table .el-pagination{display:flex;margin-top:10px}._fc-data-table .el-pagination.left{justify-content:flex-start}._fc-data-table .el-pagination.center{justify-content:center}._fc-data-table .el-pagination.right{justify-content:flex-end}._fc-data-table ._fc-data-table-img-list .el-image{height:60px;max-width:150px}._fc-table{overflow:auto}._fc-table>table{border-bottom:1px solid #ebeef5;border-right:1px solid #ebeef5;border-color:#ebeef5 currentcolor currentcolor #ebeef5;border-style:solid none none solid;border-width:1px 0 0 1px;height:100%;overflow:hidden;table-layout:fixed;width:100%}._fc-table td,._fc-table tr{min-height:50px}._fc-table td{border-bottom:0;border-right:0;border-color:currentcolor #ebeef5 #ebeef5 currentcolor;border-style:none solid solid none;border-width:0 1px 1px 0;box-sizing:border-box;min-width:80px;overflow:hidden;overflow-wrap:break-word;padding:5px;position:relative}._fc-step-form{width:100%}._fc-step-form>.el-steps{margin-bottom:20px}._fc-step-form .el-step .el-step__head{line-height:1.4}._fc-line-form{align-items:flex-start;display:flex;flex-flow:wrap;width:100%}.form-create-m ._fc-line-form{display:flex;flex-wrap:wrap}.form-create ._fc-line-form ._fc-line-form,.form-create ._fc-line-form ._fd-drag-item,.form-create ._fc-line-form ._fd-drag-tool,.form-create ._fc-line-form .el-col-24{display:inline-flex;flex:initial;flex:unset!important;flex-wrap:wrap;max-width:100%;width:auto!important}._fc-m-con .form-create ._fc-line-form>.el-col-24{width:100%!important}._fc-line-form .el-form-item{display:inline-flex;vertical-align:middle}._fc-line-form .el-select,._fc-line-form .el-slider{width:220px}._fc-nested-table-form{color:var(--fc-text-color-2);overflow:auto}._fc-nested-table-form .form-create .el-form-item{margin-bottom:1px}._fc-nested-table-form .form-create .el-form-item.is-error{margin-bottom:22px}._fc-nested-table-form .el-form-item__label,._fc-nested-table-form .van-field__label{display:none!important}._fc-nested-table-form .el-form-item__content{display:flex;margin-left:0!important;width:100%!important}._fc-ntf-table ._fc-ntf-head-idx,._fc-ntf-table ._fc-ntf-idx{font-weight:500;min-width:40px;padding:0;text-align:center;width:40px}._fc-ntf-idx div{border:1px solid #bfbfbf;border-radius:6px;cursor:pointer;display:inline-flex;height:18px;justify-content:center;line-height:16px;width:18px}._fc-ntf-sub-idx{width:30px}._fc-ntf-btn,._fc-ntf-edit{min-width:70px;text-align:center;width:70px}._fc-ntf-btn .fc-icon{cursor:pointer}._fc-nested-table-form._fc-disabled ._fc-ntf-btn .fc-icon,._fc-nested-table-form._fc-disabled>.el-button{cursor:not-allowed}._fc-ntf-table{border:1px solid #ebeef5;border-bottom:0;height:100%;overflow:hidden;table-layout:fixed;width:100%}._fc-ntf-table>thead>tr>th{border:0;border-bottom:1px solid #ebeef5;font-weight:500;height:40px}._fc-ntf-table>thead>tr>th+th{border-left:1px solid #ebeef5}._fc-ntf-table tr{min-height:50px}._fc-ntf-table ._fc-read-view{text-align:center;width:100%}._fc-ntf-table td{border:0;border-bottom:1px solid #ebeef5;box-sizing:border-box;min-height:50px;min-width:80px;overflow:hidden;overflow-wrap:break-word;padding:10px;position:relative}._fc-ntf-table td+td{border-left:1px solid #ebeef5}._fc-ntf-table .el-cascader,._fc-ntf-table .el-date-editor,._fc-ntf-table .el-input-number,._fc-ntf-table .el-select,._fc-ntf-table .el-slider{width:100%}._fc-nested-table-form ._fc-ntf-sub{background-color:#fafafa}._fc-ntf-sub ._fc-table-form{background-color:var(--fc-bg-color-1)}._fc-ntf-sub ._fc-tf-table{border:0}._fc-ntf-idx+._fc-ntf-idx,._fc-ntf-sub-idx+._fc-ntf-head-idx{border-left:0}._fc-ntf-head-required:before{color:#f56c6c;content:"*";margin-right:4px}._fc-infinite-table-form{color:var(--fc-text-color-2);overflow:auto}._fc-infinite-table-form .form-create .el-form-item{margin-bottom:1px}._fc-infinite-table-form .form-create .el-form-item.is-error{margin-bottom:22px}._fc-infinite-table-form .el-form-item__label,._fc-infinite-table-form .van-field__label{display:none!important}._fc-infinite-table-form .el-form-item__content{display:flex;margin-left:0!important;width:100%!important}._fc-itf-table ._fc-itf-head-idx,._fc-itf-table ._fc-itf-idx{font-weight:500;min-width:40px;padding:0;text-align:center;width:40px}._fc-itf-idx div{border:1px solid #bfbfbf;border-radius:6px;cursor:pointer;display:inline-flex;height:18px;justify-content:center;line-height:16px;width:18px}._fc-itf-sub-idx{width:30px}._fc-itf-btn,._fc-itf-edit{min-width:70px;text-align:center;width:70px}._fc-itf-btn .fc-icon{cursor:pointer}._fc-infinite-table-form._fc-disabled ._fc-itf-btn .fc-icon,._fc-infinite-table-form._fc-disabled>.el-button{cursor:not-allowed}._fc-itf-table{border:1px solid #ebeef5;border-bottom:0;height:100%;overflow:hidden;table-layout:fixed;width:100%}._fc-itf-table>thead>tr>th{border:0;border-bottom:1px solid #ebeef5;font-weight:500;height:40px}._fc-itf-table ._fc-itf-table>thead{display:none}._fc-itf-table ._fc-itf-table{border-right:0}._fc-itf-table>thead>tr>th+th{border-left:1px solid #ebeef5}._fc-itf-table tr{min-height:50px}._fc-itf-table ._fc-read-view{text-align:center;width:100%}._fc-itf-table td{border:0;border-bottom:1px solid #ebeef5;box-sizing:border-box;min-height:50px;min-width:80px;overflow:hidden;overflow-wrap:break-word;padding:10px;position:relative}._fc-itf-table td+td{border-left:1px solid #ebeef5}._fc-itf-table .el-cascader,._fc-itf-table .el-date-editor,._fc-itf-table .el-input-number,._fc-itf-table .el-select,._fc-itf-table .el-slider{width:100%}._fc-infinite-table-form ._fc-itf-sub{padding:5px 0 5px 10px}._fc-itf-sub ._fc-table-form{background-color:var(--fc-bg-color-1)}._fc-itf-sub ._fc-tf-table{border:0}._fc-itf-idx+._fc-itf-idx,._fc-itf-sub-idx+._fc-itf-head-idx{border-left:0}._fc-itf-head-required:before{color:#f56c6c;content:"*";margin-right:4px}._fc-table-form{color:var(--fc-text-color-2);overflow:auto}._fc-table-form .form-create .el-form-item{margin-bottom:1px}._fc-table-form .form-create .el-form-item.is-error{margin-bottom:22px}._fc-table-form .el-form-item__label,._fc-table-form .van-field__label{display:none!important}._fc-table-form .el-form-item__content{display:flex;margin-left:0!important;width:100%!important}._fc-tf-head-idx,._fc-tf-idx{font-weight:500;min-width:40px;text-align:center;width:40px}._fc-tf-btn,._fc-tf-edit{min-width:70px;text-align:center;width:70px}._fc-tf-btn .fc-icon{cursor:pointer}._fc-table-form._fc-disabled ._fc-tf-btn .fc-icon,._fc-table-form._fc-disabled>.el-button{cursor:not-allowed}._fc-tf-table{border:1px solid #ebeef5;border-bottom:0;height:100%;overflow:hidden;table-layout:fixed;width:100%}._fc-table-form ._fc-tf-table>thead>tr>th{border:0;border-bottom:1px solid #ebeef5;font-weight:500;height:40px}._fc-table-form ._fc-tf-table>thead>tr>th+th{border-left:1px solid #ebeef5}._fc-table-form tr{min-height:50px}._fc-table-form ._fc-read-view{text-align:center;width:100%}._fc-table-form td{border:0;border-bottom:1px solid #ebeef5;box-sizing:border-box;min-height:50px;min-width:80px;overflow:hidden;overflow-wrap:break-word;padding:5px;position:relative}._fc-table-form td+td{border-left:1px solid #ebeef5}._fc-tf-table .el-cascader,._fc-tf-table .el-date-editor,._fc-tf-table .el-input-number,._fc-tf-table .el-select,._fc-tf-table .el-slider{width:100%}._fc-tf-head-required:before{color:#f56c6c;content:"*";margin-right:4px}._fc-dialog .el-dialog__headerbtn{align-items:center;color:var(--el-color-info);display:flex;justify-content:center}._fc-dialog .el-dialog__headerbtn:hover .fc-icon{color:var(--el-color-primary)}._fc-drawer .el-drawer__header{border-bottom:1px solid var(--fc-line-color-3);color:#333;font-size:15px;font-weight:600;margin-bottom:0;padding:14px 24px 14px 20px}._fc-drawer .el-drawer__body{padding:10px 24px 50px}._fc-drawer .el-drawer__close-btn{color:#909399;font-size:14px}._fc-drawer .el-drawer__footer{background:var(--fc-bg-color-1);bottom:0;box-shadow:0 -2px 4px #0000000d;left:0;padding:10px 0;position:absolute;right:0;text-align:center;width:100%;z-index:1}._fc-cell{display:inline-block}._fc-cell .el-cascader,._fc-cell .el-date-editor,._fc-cell .el-input-number,._fc-cell .el-select,._fc-cell .el-slider{width:100%}.vxe-alert{border-radius:var(--vxe-ui-base-border-radius);color:var(--vxe-ui-font-color);display:flex;flex-direction:row;font-size:var(--vxe-ui-font-size-default);margin-bottom:var(--vxe-ui-layout-padding-default);padding:var(--vxe-ui-layout-padding-default);position:relative}.vxe-alert.theme--primary{background-color:var(--vxe-ui-font-primary-tinge-color);border:1px solid var(--vxe-ui-font-primary-lighten-color);color:var(--vxe-ui-font-primary-color)}.vxe-alert.theme--primary:after{background-color:var(--vxe-ui-font-primary-color)}.vxe-alert.theme--primary .vxe-alert--icon{color:var(--vxe-ui-font-primary-color)}.vxe-alert.theme--primary .vxe-alert--close-btn:hover{color:var(--vxe-ui-font-primary-lighten-color)}.vxe-alert.theme--success{background-color:var(--vxe-ui-status-success-tinge-color);border:1px solid var(--vxe-ui-status-success-lighten-color);color:var(--vxe-ui-status-success-color)}.vxe-alert.theme--success:after{background-color:var(--vxe-ui-status-success-color)}.vxe-alert.theme--success .vxe-alert--icon{color:var(--vxe-ui-status-success-color)}.vxe-alert.theme--success .vxe-alert--close-btn:hover{color:var(--vxe-ui-status-success-lighten-color)}.vxe-alert.theme--info{background-color:var(--vxe-ui-status-info-tinge-color);border:1px solid var(--vxe-ui-status-info-lighten-color);color:var(--vxe-ui-status-info-color)}.vxe-alert.theme--info:after{background-color:var(--vxe-ui-status-info-color)}.vxe-alert.theme--info .vxe-alert--icon{color:var(--vxe-ui-status-info-color)}.vxe-alert.theme--info .vxe-alert--close-btn:hover{color:var(--vxe-ui-status-info-lighten-color)}.vxe-alert.theme--warning{background-color:var(--vxe-ui-status-warning-tinge-color);border:1px solid var(--vxe-ui-status-warning-lighten-color);color:var(--vxe-ui-status-warning-color)}.vxe-alert.theme--warning:after{background-color:var(--vxe-ui-status-warning-color)}.vxe-alert.theme--warning .vxe-alert--icon{color:var(--vxe-ui-status-warning-color)}.vxe-alert.theme--warning .vxe-alert--close-btn:hover{color:var(--vxe-ui-status-warning-lighten-color)}.vxe-alert.theme--danger{background-color:var(--vxe-ui-status-danger-tinge-color);border:1px solid var(--vxe-ui-status-danger-lighten-color);color:var(--vxe-ui-status-danger-color)}.vxe-alert.theme--danger:after{background-color:var(--vxe-ui-status-danger-color)}.vxe-alert.theme--danger .vxe-alert--icon{color:var(--vxe-ui-status-danger-color)}.vxe-alert.theme--danger .vxe-alert--close-btn:hover{color:var(--vxe-ui-status-danger-lighten-color)}.vxe-alert.theme--error{background-color:var(--vxe-ui-status-error-tinge-color);border:1px solid var(--vxe-ui-status-error-lighten-color);color:var(--vxe-ui-status-error-color)}.vxe-alert.theme--error:after{background-color:var(--vxe-ui-status-error-color)}.vxe-alert.theme--error .vxe-alert--icon{color:var(--vxe-ui-status-error-color)}.vxe-alert.theme--error .vxe-alert--close-btn:hover{color:var(--vxe-ui-status-error-lighten-color)}.vxe-alert.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-alert.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-alert.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-alert--icon{align-items:center;display:flex;flex-direction:row;flex-shrink:0;font-size:1.5em;justify-content:center;padding:0 var(--vxe-ui-layout-padding-default)}.vxe-alert--body{flex-grow:1}.vxe-alert--title{font-size:1.1em;font-weight:700;line-height:2em}.vxe-alert--close-btn{cursor:pointer;line-height:2.2em;padding:0 .4em}.vxe-anchor{color:var(--vxe-ui-font-color);font-family:var(--vxe-ui-font-family);position:relative}.vxe-anchor--marker{height:1.5em;left:0;padding:.25em 0;position:absolute;top:0;transition:all .35s ease-in-out;width:.2em}.vxe-anchor--marker:before{background-color:var(--vxe-ui-anchor-link-active-color);border-radius:1em;content:"";display:block;height:100%;width:100%}.vxe-anchor-link{padding-left:.6em;position:relative}.vxe-anchor-link.is--active>.vxe-anchor-link--item{color:var(--vxe-ui-anchor-link-active-color)}.vxe-anchor-link--item{color:var(--vxe-ui-anchor-link-color);cursor:pointer;display:block;height:1.5em;line-height:1.5em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vxe-avatar{align-items:center;border-radius:var(--vxe-ui-base-border-radius);display:inline-flex;flex-direction:row;justify-content:center;position:relative;vertical-align:middle}.vxe-avatar.is--circle,.vxe-avatar.is--circle .vxe-avatar--img{border-radius:50%}.vxe-avatar.is--dot:before{background-color:#ff4d4f;border-radius:50%;content:"";height:.5em;position:absolute;right:-.25em;text-align:center;top:-.25em;width:.5em;z-index:1}.vxe-avatar.theme--primary{background-color:var(--vxe-ui-font-primary-color);border-color:var(--vxe-ui-font-primary-color);color:#fff}.vxe-avatar.theme--success{background-color:var(--vxe-ui-status-success-color);border-color:var(--vxe-ui-status-success-color);color:#fff}.vxe-avatar.theme--info{background-color:var(--vxe-ui-status-info-color);border-color:var(--vxe-ui-status-info-color);color:#fff}.vxe-avatar.theme--warning{background-color:var(--vxe-ui-status-warning-color);border-color:var(--vxe-ui-status-warning-color);color:#fff}.vxe-avatar.theme--danger{background-color:var(--vxe-ui-status-danger-color);border-color:var(--vxe-ui-status-danger-color);color:#fff}.vxe-avatar.theme--error{background-color:var(--vxe-ui-status-error-color);border-color:var(--vxe-ui-status-error-color);color:#fff}.vxe-avatar--img{border-radius:var(--vxe-ui-base-border-radius);height:100%;width:100%}.vxe-avatar--count{background-color:#ff4d4f;border-radius:.8em;color:#fff;font-size:.8em;height:1.5em;min-width:1.5em;padding:0 .4em;position:absolute;right:-.8em;text-align:center;top:-.8em;z-index:1}.vxe-avatar{height:36px;width:36px}.vxe-avatar.size--medium{font-size:var(--vxe-ui-font-size-medium);height:32px;width:32px}.vxe-avatar.size--small{font-size:var(--vxe-ui-font-size-small);height:28px;width:28px}.vxe-avatar.size--mini{font-size:var(--vxe-ui-font-size-mini);height:24px;width:24px}.vxe-badge{display:inline-block;position:relative;vertical-align:middle}.vxe-badge.is--dot:before{border-radius:50%;content:"";height:.5em;right:-.25em;top:-.25em;width:.5em}.vxe-badge--count,.vxe-badge.is--dot:before{background-color:#ff4d4f;position:absolute;text-align:center;z-index:1}.vxe-badge--count{border-radius:.8em;color:#fff;font-size:.8em;height:1.5em;min-width:1.5em;padding:0 .4em;right:-.8em;top:-.8em}.vxe-badge.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-badge.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-badge.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-breadcrumb{color:var(--vxe-ui-breadcrumb-item-color);display:inline-flex;font-family:var(--vxe-ui-font-family)}.vxe-breadcrumb-item{color:var(--vxe-ui-breadcrumb-color);display:inline-block}.vxe-breadcrumb-item:last-child{font-size:1.1em;font-weight:700}.vxe-breadcrumb-item:last-child .vxe-breadcrumb-item--content{color:var(--vxe-ui-breadcrumb-current-item-color)}.vxe-breadcrumb-item:last-child .vxe-breadcrumb-item--separator{display:none}.vxe-breadcrumb-item--content-link{color:var(--vxe-ui-font-color);text-decoration:none}.vxe-breadcrumb-item--content-link:hover{color:var(--vxe-ui-font-primary-color)}.vxe-breadcrumb-item--separator{color:var(--vxe-ui-font-placeholder-color);margin:0 .6em}.vxe-button{align-items:center;-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:var(--vxe-ui-layout-background-color);display:inline-flex;flex-direction:row;font-size:var(--vxe-ui-font-size-default);justify-content:center;max-width:var(--vxe-ui-button-max-width);outline:0;overflow:hidden;position:relative;text-overflow:ellipsis;transition:border .2s ease-in-out;-webkit-user-select:none;-moz-user-select:none;user-select:none;vertical-align:middle;white-space:nowrap}.vxe-button.align--left{justify-content:left}.vxe-button.align--center{justify-content:center}.vxe-button.align--right{justify-content:right}.vxe-button:not(.is--disabled){color:var(--vxe-ui-font-color);cursor:pointer}.vxe-button.is--loading{cursor:progress}.vxe-button.is--loading:before{background-color:#ffffff59;border-radius:inherit;bottom:-1px;content:"";left:-1px;pointer-events:none;position:absolute;right:-1px;top:-1px}.vxe-button.is--disabled{color:var(--vxe-ui-font-disabled-color)}.vxe-button.is--disabled:not(.is--loading){cursor:no-drop}.vxe-button.type--text{background-color:transparent;border:0;padding:.1em .5em;text-decoration:none}.vxe-button.type--text:not(.is--disabled):focus{color:var(--vxe-ui-font-darken-color)}.vxe-button.type--text:not(.is--disabled):hover{color:var(--vxe-ui-font-primary-lighten-color)}.vxe-button.type--text:not(.is--disabled):active{color:var(--vxe-ui-font-primary-darken-color)}.vxe-button.type--text.theme--primary{color:var(--vxe-ui-font-primary-color)}.vxe-button.type--text.theme--primary:not(.is--disabled):focus{color:var(--vxe-ui-font-primary-darken-color)}.vxe-button.type--text.theme--primary:not(.is--disabled):hover{color:var(--vxe-ui-font-primary-lighten-color)}.vxe-button.type--text.theme--primary:not(.is--disabled):active{color:var(--vxe-ui-font-primary-darken-color)}.vxe-button.type--text.theme--primary.is--disabled{color:var(--vxe-ui-font-primary-disabled-color)}.vxe-button.type--text.theme--success{color:var(--vxe-ui-status-success-color)}.vxe-button.type--text.theme--success:not(.is--disabled):focus{color:var(--vxe-ui-status-success-darken-color)}.vxe-button.type--text.theme--success:not(.is--disabled):hover{color:var(--vxe-ui-status-success-lighten-color)}.vxe-button.type--text.theme--success:not(.is--disabled):active{color:var(--vxe-ui-status-success-darken-color)}.vxe-button.type--text.theme--success.is--disabled{color:var(--vxe-ui-status-success-disabled-color)}.vxe-button.type--text.theme--info{color:var(--vxe-ui-status-info-color)}.vxe-button.type--text.theme--info:not(.is--disabled):focus{color:var(--vxe-ui-status-info-darken-color)}.vxe-button.type--text.theme--info:not(.is--disabled):hover{color:var(--vxe-ui-status-info-lighten-color)}.vxe-button.type--text.theme--info:not(.is--disabled):active{color:var(--vxe-ui-status-info-darken-color)}.vxe-button.type--text.theme--info.is--disabled{color:var(--vxe-ui-status-info-disabled-color)}.vxe-button.type--text.theme--warning{color:var(--vxe-ui-status-warning-color)}.vxe-button.type--text.theme--warning:not(.is--disabled):focus{color:var(--vxe-ui-status-warning-darken-color)}.vxe-button.type--text.theme--warning:not(.is--disabled):hover{color:var(--vxe-ui-status-warning-lighten-color)}.vxe-button.type--text.theme--warning:not(.is--disabled):active{color:var(--vxe-ui-status-warning-darken-color)}.vxe-button.type--text.theme--warning.is--disabled{color:var(--vxe-ui-status-warning-disabled-color)}.vxe-button.type--text.theme--danger{color:var(--vxe-ui-status-danger-color)}.vxe-button.type--text.theme--danger:not(.is--disabled):focus{color:var(--vxe-ui-status-danger-darken-color)}.vxe-button.type--text.theme--danger:not(.is--disabled):hover{color:var(--vxe-ui-status-danger-lighten-color)}.vxe-button.type--text.theme--danger:not(.is--disabled):active{color:var(--vxe-ui-status-danger-darken-color)}.vxe-button.type--text.theme--danger.is--disabled{color:var(--vxe-ui-status-danger-disabled-color)}.vxe-button.type--text.theme--error{color:var(--vxe-ui-status-error-color)}.vxe-button.type--text.theme--error:not(.is--disabled):focus{color:var(--vxe-ui-status-error-darken-color)}.vxe-button.type--text.theme--error:not(.is--disabled):hover{color:var(--vxe-ui-status-error-lighten-color)}.vxe-button.type--text.theme--error:not(.is--disabled):active{color:var(--vxe-ui-status-error-darken-color)}.vxe-button.type--text.theme--error.is--disabled{color:var(--vxe-ui-status-error-disabled-color)}.vxe-button.type--text.theme--perfect,.vxe-button.type--text.theme--perfect.is--disabled,.vxe-button.type--text.theme--perfect:not(.is--disabled):active,.vxe-button.type--text.theme--perfect:not(.is--disabled):focus,.vxe-button.type--text.theme--perfect:not(.is--disabled):hover{color:var(--vxe-ui-table-header-background-color)}.vxe-button.type--button{border:1px solid var(--vxe-ui-input-border-color);font-family:inherit;height:var(--vxe-ui-button-height-default);line-height:1;text-decoration:none}.vxe-button.type--button.is--round{border-radius:var(--vxe-ui-button-round-border-radius-default)}.vxe-button.type--button:not(.is--round){border-radius:var(--vxe-ui-base-border-radius)}.vxe-button.type--button.is--circle{border-radius:50%;justify-content:center;min-width:var(--vxe-ui-button-height-default);padding:0 .5em;text-align:center}.vxe-button.type--button:not(.is--circle){padding:0 1em}.vxe-button.type--button:not(.is--disabled):hover{color:var(--vxe-ui-font-primary-lighten-color)}.vxe-button.type--button:not(.is--disabled):focus{border-color:var(--vxe-ui-font-primary-color)}.vxe-button.type--button:not(.is--disabled):active{background-color:var(--vxe-ui-layout-background-color);border-color:var(--vxe-ui-font-primary-darken-color);color:var(--vxe-ui-font-primary-darken-color)}.vxe-button.type--button.theme--primary{color:#fff}.vxe-button.type--button.theme--primary:not(.is--disabled){background-color:var(--vxe-ui-font-primary-color);border-color:var(--vxe-ui-font-primary-color)}.vxe-button.type--button.theme--primary:not(.is--disabled):hover{background-color:var(--vxe-ui-font-primary-lighten-color);border-color:var(--vxe-ui-font-primary-lighten-color);color:#fff}.vxe-button.type--button.theme--primary:not(.is--disabled):active{background-color:var(--vxe-ui-font-primary-darken-color);border-color:var(--vxe-ui-font-primary-darken-color);color:#fff}.vxe-button.type--button.theme--primary.is--disabled{background-color:var(--vxe-ui-font-primary-disabled-color);border-color:var(--vxe-ui-font-primary-disabled-color)}.vxe-button.type--button.theme--primary.is--loading{background-color:var(--vxe-ui-font-primary-color);border-color:var(--vxe-ui-font-primary-color)}.vxe-button.type--button.theme--success{color:#fff}.vxe-button.type--button.theme--success:not(.is--disabled){background-color:var(--vxe-ui-status-success-color);border-color:var(--vxe-ui-status-success-color)}.vxe-button.type--button.theme--success:not(.is--disabled):hover{background-color:var(--vxe-ui-status-success-lighten-color);border-color:var(--vxe-ui-status-success-lighten-color);color:#fff}.vxe-button.type--button.theme--success:not(.is--disabled):active{background-color:var(--vxe-ui-status-success-darken-color);border-color:var(--vxe-ui-status-success-darken-color);color:#fff}.vxe-button.type--button.theme--success.is--disabled{background-color:var(--vxe-ui-status-success-disabled-color);border-color:var(--vxe-ui-status-success-disabled-color)}.vxe-button.type--button.theme--success.is--loading{background-color:var(--vxe-ui-status-success-color);border-color:var(--vxe-ui-status-success-color)}.vxe-button.type--button.theme--info{color:#fff}.vxe-button.type--button.theme--info:not(.is--disabled){background-color:var(--vxe-ui-status-info-color);border-color:var(--vxe-ui-status-info-color)}.vxe-button.type--button.theme--info:not(.is--disabled):hover{background-color:var(--vxe-ui-status-info-lighten-color);border-color:var(--vxe-ui-status-info-lighten-color);color:#fff}.vxe-button.type--button.theme--info:not(.is--disabled):active{background-color:var(--vxe-ui-status-info-darken-color);border-color:var(--vxe-ui-status-info-darken-color);color:#fff}.vxe-button.type--button.theme--info.is--disabled{background-color:var(--vxe-ui-status-info-disabled-color);border-color:var(--vxe-ui-status-info-disabled-color)}.vxe-button.type--button.theme--info.is--loading{background-color:var(--vxe-ui-status-info-color);border-color:var(--vxe-ui-status-info-color)}.vxe-button.type--button.theme--warning{color:#fff}.vxe-button.type--button.theme--warning:not(.is--disabled){background-color:var(--vxe-ui-status-warning-color);border-color:var(--vxe-ui-status-warning-color)}.vxe-button.type--button.theme--warning:not(.is--disabled):hover{background-color:var(--vxe-ui-status-warning-lighten-color);border-color:var(--vxe-ui-status-warning-lighten-color);color:#fff}.vxe-button.type--button.theme--warning:not(.is--disabled):active{background-color:var(--vxe-ui-status-warning-darken-color);border-color:var(--vxe-ui-status-warning-darken-color);color:#fff}.vxe-button.type--button.theme--warning.is--disabled{background-color:var(--vxe-ui-status-warning-disabled-color);border-color:var(--vxe-ui-status-warning-disabled-color)}.vxe-button.type--button.theme--warning.is--loading{background-color:var(--vxe-ui-status-warning-color);border-color:var(--vxe-ui-status-warning-color)}.vxe-button.type--button.theme--danger{color:#fff}.vxe-button.type--button.theme--danger:not(.is--disabled){background-color:var(--vxe-ui-status-danger-color);border-color:var(--vxe-ui-status-danger-color)}.vxe-button.type--button.theme--danger:not(.is--disabled):hover{background-color:var(--vxe-ui-status-danger-lighten-color);border-color:var(--vxe-ui-status-danger-lighten-color);color:#fff}.vxe-button.type--button.theme--danger:not(.is--disabled):active{background-color:var(--vxe-ui-status-danger-darken-color);border-color:var(--vxe-ui-status-danger-darken-color);color:#fff}.vxe-button.type--button.theme--danger.is--disabled{background-color:var(--vxe-ui-status-danger-disabled-color);border-color:var(--vxe-ui-status-danger-disabled-color)}.vxe-button.type--button.theme--danger.is--loading{background-color:var(--vxe-ui-status-danger-color);border-color:var(--vxe-ui-status-danger-color)}.vxe-button.type--button.theme--error{color:#fff}.vxe-button.type--button.theme--error:not(.is--disabled){background-color:var(--vxe-ui-status-error-color);border-color:var(--vxe-ui-status-error-color)}.vxe-button.type--button.theme--error:not(.is--disabled):hover{background-color:var(--vxe-ui-status-error-lighten-color);border-color:var(--vxe-ui-status-error-lighten-color);color:#fff}.vxe-button.type--button.theme--error:not(.is--disabled):active{background-color:var(--vxe-ui-status-error-darken-color);border-color:var(--vxe-ui-status-error-darken-color);color:#fff}.vxe-button.type--button.theme--error.is--disabled{background-color:var(--vxe-ui-status-error-disabled-color);border-color:var(--vxe-ui-status-error-disabled-color)}.vxe-button.type--button.theme--error.is--loading{background-color:var(--vxe-ui-status-error-color);border-color:var(--vxe-ui-status-error-color)}.vxe-button.type--button.theme--perfect{color:var(--vxe-ui-font-color)}.vxe-button.type--button.theme--perfect:not(.is--disabled){background-color:var(--vxe-ui-table-header-background-color);border-color:var(--vxe-ui-table-header-background-color)}.vxe-button.type--button.theme--perfect:not(.is--disabled):active,.vxe-button.type--button.theme--perfect:not(.is--disabled):hover{background-color:var(--vxe-ui-table-header-background-color);border-color:var(--vxe-ui-table-header-background-color);color:var(--vxe-ui-font-color)}.vxe-button.type--button.theme--perfect.is--disabled,.vxe-button.type--button.theme--perfect.is--loading{background-color:var(--vxe-ui-table-header-background-color);border-color:var(--vxe-ui-table-header-background-color)}.vxe-button.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-button.size--medium.type--button{height:var(--vxe-ui-button-height-medium)}.vxe-button.size--medium.type--button.is--circle{min-width:var(--vxe-ui-button-height-medium)}.vxe-button.size--medium.type--button.is--round{border-radius:var(--vxe-ui-button-round-border-radius-medium)}.vxe-button.size--medium .vxe-button--icon,.vxe-button.size--medium .vxe-button--loading-icon{min-width:var(--vxe-ui-font-size-medium)}.vxe-button.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-button.size--small.type--button{height:var(--vxe-ui-button-height-small)}.vxe-button.size--small.type--button.is--circle{min-width:var(--vxe-ui-button-height-small)}.vxe-button.size--small.type--button.is--round{border-radius:var(--vxe-ui-button-round-border-radius-small)}.vxe-button.size--small .vxe-button--icon,.vxe-button.size--small .vxe-button--loading-icon{min-width:var(--vxe-ui-font-size-small)}.vxe-button.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-button.size--mini.type--button{height:var(--vxe-ui-button-height-mini)}.vxe-button.size--mini.type--button.is--circle{min-width:var(--vxe-ui-button-height-mini)}.vxe-button.size--mini.type--button.is--round{border-radius:var(--vxe-ui-button-round-border-radius-mini)}.vxe-button.size--mini .vxe-button--icon,.vxe-button.size--mini .vxe-button--loading-icon{min-width:var(--vxe-ui-font-size-mini)}.vxe-button+.vxe-button--dropdown,.vxe-button+.vxe-button-wrapper,.vxe-button+.vxe-button.type--button,.vxe-button-wrapper+.vxe-button--dropdown,.vxe-button-wrapper+.vxe-button-wrapper,.vxe-button-wrapper+.vxe-button.type--button,.vxe-input+.vxe-button--dropdown,.vxe-input+.vxe-button-wrapper,.vxe-input+.vxe-button.type--button{margin-left:12px}.vxe-button--icon,.vxe-button--loading-icon{min-width:var(--vxe-ui-font-size-default)}.vxe-button--icon+.vxe-button--content,.vxe-button--loading-icon+.vxe-button--content{margin-left:.25em}.vxe-button--tooltip-prefix-icon+.vxe-button--content,.vxe-button--tooltip-prefix-icon+.vxe-button--icon,.vxe-button--tooltip-prefix-icon+.vxe-button--loading-icon{padding-left:.25em}.vxe-button--content+.vxe-button--tooltip-suffix-icon{margin-left:.25em}.vxe-button--dropdown,.vxe-button--wrapper{display:inline-block}.vxe-button--dropdown{outline:0;position:relative}.vxe-button--dropdown+.vxe-button--dropdown,.vxe-button--dropdown+.vxe-button-wrapper,.vxe-button--dropdown+.vxe-button.type--button{margin-left:12px}.vxe-button--dropdown>.vxe-button.type--button.theme--danger,.vxe-button--dropdown>.vxe-button.type--button.theme--error,.vxe-button--dropdown>.vxe-button.type--button.theme--info,.vxe-button--dropdown>.vxe-button.type--button.theme--primary,.vxe-button--dropdown>.vxe-button.type--button.theme--success,.vxe-button--dropdown>.vxe-button.type--button.theme--warning{color:#fff}.vxe-button--dropdown>.vxe-button.type--button.theme--perfect{color:var(--vxe-ui-font-color)}.vxe-button--dropdown.is--active>.vxe-button.type--text.theme--primary,.vxe-button--dropdown.is--active>.vxe-button:not(.is--disabled){color:var(--vxe-ui-font-primary-lighten-color)}.vxe-button--dropdown.is--active>.vxe-button.type--text.theme--success{color:var(--vxe-ui-status-success-lighten-color)}.vxe-button--dropdown.is--active>.vxe-button.type--text.theme--info{color:var(--vxe-ui-status-info-lighten-color)}.vxe-button--dropdown.is--active>.vxe-button.type--text.theme--warning{color:var(--vxe-ui-status-warning-lighten-color)}.vxe-button--dropdown.is--active>.vxe-button.type--text.theme--danger{color:var(--vxe-ui-status-danger-lighten-color)}.vxe-button--dropdown.is--active>.vxe-button.type--text.theme--error{color:var(--vxe-ui-status-error-lighten-color)}.vxe-button--dropdown.is--active>.vxe-button.type--text.theme--perfect{color:var(--vxe-ui-table-header-background-color)}.vxe-button--dropdown.is--active>.vxe-button.type--button.theme--primary{background-color:var(--vxe-ui-font-primary-lighten-color);border-color:var(--vxe-ui-font-primary-lighten-color);color:#fff}.vxe-button--dropdown.is--active>.vxe-button.type--button.theme--success{background-color:var(--vxe-ui-status-success-lighten-color);border-color:var(--vxe-ui-status-success-lighten-color);color:#fff}.vxe-button--dropdown.is--active>.vxe-button.type--button.theme--info{background-color:var(--vxe-ui-status-info-lighten-color);border-color:var(--vxe-ui-status-info-lighten-color);color:#fff}.vxe-button--dropdown.is--active>.vxe-button.type--button.theme--warning{background-color:var(--vxe-ui-status-warning-lighten-color);border-color:var(--vxe-ui-status-warning-lighten-color);color:#fff}.vxe-button--dropdown.is--active>.vxe-button.type--button.theme--danger{background-color:var(--vxe-ui-status-danger-lighten-color);border-color:var(--vxe-ui-status-danger-lighten-color);color:#fff}.vxe-button--dropdown.is--active>.vxe-button.type--button.theme--error{background-color:var(--vxe-ui-status-error-lighten-color);border-color:var(--vxe-ui-status-error-lighten-color);color:#fff}.vxe-button--dropdown.is--active>.vxe-button.type--button.theme--perfect{background-color:var(--vxe-ui-table-header-background-color);border-color:var(--vxe-ui-table-header-background-color);color:var(--vxe-ui-font-color)}.vxe-button--dropdown.is--active .vxe-button--dropdown-arrow{transform:rotate(180deg)}.vxe-button--dropdown-arrow{display:inline-block;font-size:12px;margin-left:4px;transition:transform .2s ease-in-out}.vxe-button--dropdown-panel{display:none;padding:4px 0;position:absolute;right:0}.vxe-button--dropdown-panel.ani--leave{backface-visibility:hidden;display:block;opacity:0;transform:scaleY(.5);transform-origin:center top;transform-style:preserve-3d;transition:transform .3s cubic-bezier(.23,1,.32,1),opacity .3s cubic-bezier(.23,1,.32,1)}.vxe-button--dropdown-panel.ani--leave[placement=top]{transform-origin:center bottom}.vxe-button--dropdown-panel.ani--enter{opacity:1;transform:scaleY(1)}.vxe-button--dropdown-wrapper{background-color:var(--vxe-ui-layout-background-color);border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);box-shadow:0 1px 6px #0003;padding:5px}.vxe-button--dropdown-wrapper>.vxe-button.type--button,.vxe-button--dropdown-wrapper>.vxe-button.type--text{border:0;display:block;margin:.4em 0 0;width:100%}.vxe-button--dropdown-wrapper>.vxe-button.type--text{padding:2px 8px}.vxe-button--dropdown-wrapper>.vxe-button:first-child{margin-top:0}.vxe-button--dropdown-wrapper>.vxe-button:last-child{margin-bottom:0}.vxe-button-group,.vxe-calendar{display:inline-flex}.vxe-calendar{border:1px solid var(--vxe-ui-base-popup-border-color);border-radius:var(--vxe-ui-base-border-radius);flex-direction:column;height:38em;width:100%}.vxe-calendar.type--date .vxe-calendar--body td{width:14.28571%}.vxe-calendar.type--week .vxe-calendar--body td{width:12%}.vxe-calendar.type--week .vxe-calendar--body td:first-child{width:14%}.vxe-calendar.type--quarter .vxe-calendar--body td{width:50%}.vxe-calendar.type--month .vxe-calendar--body td,.vxe-calendar.type--year .vxe-calendar--body td{width:25%}.vxe-calendar--confirm{background-color:var(--vxe-ui-font-primary-color);border:1px solid var(--vxe-ui-input-border-color);border-color:var(--vxe-ui-font-primary-color);border-radius:var(--vxe-ui-base-border-radius);color:var(--vxe-ui-input-date-time-confirm-button-color);cursor:pointer;outline:0;padding:0 .5em}.vxe-calendar--confirm:hover{background-color:var(--vxe-ui-font-primary-lighten-color);border-color:var(--vxe-ui-font-primary-lighten-color)}.vxe-calendar--confirm:active{background-color:var(--vxe-ui-font-primary-darken-color);border-color:var(--vxe-ui-font-primary-darken-color)}.vxe-calendar--header{border-bottom:1px solid var(--vxe-ui-input-border-color);display:flex;flex-direction:row;flex-shrink:0;padding:var(--vxe-ui-layout-padding-default);-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-calendar--header .vxe-calendar--type-wrapper{flex-grow:1}.vxe-calendar--header .vxe-calendar--btn-wrapper{flex-shrink:0;text-align:center}.vxe-calendar--btn-wrapper{display:flex;flex-direction:row}.vxe-calendar--btn.is--disabled{color:var(--vxe-ui-font-disabled-color);cursor:no-drop}.vxe-calendar--btn:not(.is--disabled){cursor:pointer}.vxe-calendar--btn:not(.is--disabled):active,.vxe-calendar--btn:not(.is--disabled):hover{background-color:#fff}.vxe-calendar--body{flex-grow:1;overflow:hidden;position:relative}.vxe-calendar--body table{border:0;border-collapse:separate;border-spacing:0;height:100%;table-layout:fixed;text-align:center;width:100%}.vxe-calendar--view-th{font-weight:700}.vxe-calendar--view-td{font-weight:400;transition:all .1s ease-in-out;-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-calendar--view-td.is--next,.vxe-calendar--view-td.is--next .vxe-calendar--date-festival,.vxe-calendar--view-td.is--next .vxe-calendar--date-label,.vxe-calendar--view-td.is--prev,.vxe-calendar--view-td.is--prev .vxe-calendar--date-festival,.vxe-calendar--view-td.is--prev .vxe-calendar--date-label{color:var(--vxe-ui-font-disabled-color)}.vxe-calendar--view-td.is--now:not(.is--selected).is--current,.vxe-calendar--view-td.is--now:not(.is--selected).is--current .vxe-calendar--date-festival,.vxe-calendar--view-td.is--now:not(.is--selected).is--current .vxe-calendar--date-label{color:var(--vxe-ui-font-primary-color)}.vxe-calendar--view-td.is--hover{background-color:var(--vxe-ui-base-hover-background-color)}.vxe-calendar--view-td.is--selected{background-color:var(--vxe-ui-font-primary-color);color:var(--vxe-ui-calendar-selected-color)}.vxe-calendar--view-td.is--selected.is--next,.vxe-calendar--view-td.is--selected.is--prev{background-color:var(--vxe-ui-font-primary-lighten-color)}.vxe-calendar--view-td.is--selected .vxe-calendar--date-festival,.vxe-calendar--view-td.is--selected .vxe-calendar--date-label{color:var(--vxe-ui-calendar-festival-selected-color)}.vxe-calendar--view-td.is--selected .vxe-calendar--date-label.is-notice:before{background-color:var(--vxe-ui-calendar-notice-selected-background-color)}.vxe-calendar--view-td:not(.is--disabled){cursor:pointer}.vxe-calendar--view-td.is--disabled{background-color:var(--vxe-ui-input-disabled-background-color);cursor:no-drop}.vxe-calendar--view-td.is--disabled,.vxe-calendar--view-td.is--disabled .vxe-calendar--date-festival,.vxe-calendar--view-td.is--disabled .vxe-calendar--date-label{color:var(--vxe-ui-input-disabled-color)}.vxe-calendar--date-festival,.vxe-calendar--date-label{display:block;overflow:hidden}.vxe-calendar--date-label{position:relative}.vxe-calendar--date-label.is-notice:before{background-color:var(--vxe-ui-input-date-notice-background-color);border-radius:100%;content:"";height:4px;left:.8em;position:absolute;top:.1em;transform:translate(-50%);width:4px}.vxe-calendar--date-label--extra{color:var(--vxe-ui-input-date-extra-color);position:absolute;right:.1em;top:-.2em;transform:scale(.9)}.vxe-calendar--date-label--extra.is-important{color:var(--vxe-ui-input-date-extra-important-color)}.vxe-calendar--date-festival{color:var(--vxe-ui-input-date-festival-color);height:14px;line-height:1;overflow:hidden}.vxe-calendar--date-festival.is-important{color:var(--vxe-ui-input-date-festival-important-color)}.vxe-calendar--date-festival--label{display:block;transform:scale(.8)}.vxe-calendar--date-festival--overlap{display:block;font-size:12px}.vxe-calendar--date-festival--overlap.overlap--2{animation:f 6s ease-in-out infinite}.vxe-calendar--date-festival--overlap.overlap--3{animation:g 9s ease-in-out infinite}.vxe-calendar--date-festival--overlap>span{display:block;height:14px;transform:scale(.8)}.vxe-calendar{font-size:var(--vxe-ui-font-size-default)}.vxe-calendar.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-calendar.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-calendar.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-card{background-color:var(--vxe-ui-layout-background-color);border-radius:var(--vxe-ui-base-border-radius);color:var(--vxe-ui-font-color);display:inline-flex;flex-direction:column;font-family:var(--vxe-ui-font-family);font-size:var(--vxe-ui-font-size-default);position:relative}.vxe-card.is--shadow{box-shadow:var(--vxe-ui-base-popup-box-shadow)}.vxe-card.is--padding .vxe-card--body-content,.vxe-card.is--padding .vxe-card--body-left,.vxe-card.is--padding .vxe-card--body-right{padding:var(--vxe-ui-card-padding)}.vxe-card.is--border{border:1px solid var(--vxe-ui-input-border-color)}.vxe-card.is--border .vxe-card--header{border-bottom:1px solid var(--vxe-ui-input-border-color)}.vxe-card.is--border .vxe-card--footer{border-top:1px solid var(--vxe-ui-input-border-color)}.vxe-card--body,.vxe-card--header{display:flex;flex-direction:row}.vxe-card--header{flex-shrink:0}.vxe-card--footer,.vxe-card--header{padding:var(--vxe-ui-card-padding)}.vxe-card--body{flex-grow:1;overflow:hidden}.vxe-card--body-content,.vxe-card--body-left,.vxe-card--body-right{overflow:auto}.vxe-card--body-left,.vxe-card--body-right,.vxe-card--footer,.vxe-card--header,.vxe-card--header-extra{flex-shrink:0}.vxe-card--body-content,.vxe-card--header-title{flex-grow:1}.vxe-card--header-title.is--ellipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vxe-carousel{background-color:var(--vxe-ui-layout-background-color);color:var(--vxe-ui-font-color);font-family:var(--vxe-ui-font-family);font-size:var(--vxe-ui-font-size-default);overflow:hidden;position:relative}.vxe-carousel:hover .vxe-carousel--indicators,.vxe-carousel:hover .vxe-carousel--next-btn,.vxe-carousel:hover .vxe-carousel--previous-btn{opacity:1}.vxe-carousel:hover.is--horizontal .vxe-carousel--next-btn,.vxe-carousel:hover.is--horizontal .vxe-carousel--previous-btn{transform:translateY(-50%)}.vxe-carousel:hover.is--vertical .vxe-carousel--next-btn,.vxe-carousel:hover.is--vertical .vxe-carousel--previous-btn{transform:translate(-50%)}.vxe-carousel.is--horizontal .vxe-carousel--list{flex-direction:row;height:100%}.vxe-carousel.is--horizontal .vxe-carousel--indicators{bottom:.3em;flex-direction:row;left:50%;padding:.15em .3em;transform:translate(-50%)}.vxe-carousel.is--horizontal .vxe-carousel--indicators:hover{transform:translate(-50%) scale(1.1)}.vxe-carousel.is--horizontal .vxe-carousel--indicators-item{margin:.2em .25em}.vxe-carousel.is--horizontal .vxe-carousel--next-btn,.vxe-carousel.is--horizontal .vxe-carousel--previous-btn{top:50%;transform:translateY(-50%)}.vxe-carousel.is--horizontal .vxe-carousel--next-btn:hover,.vxe-carousel.is--horizontal .vxe-carousel--previous-btn:hover{transform:translateY(-50%) scale(1.1)}.vxe-carousel.is--horizontal .vxe-carousel--next-btn:active,.vxe-carousel.is--horizontal .vxe-carousel--previous-btn:active{transform:translateY(-50%) scale(.8)}.vxe-carousel.is--horizontal .vxe-carousel--previous-btn{left:.3em;transform:translate(-.8em,-50%)}.vxe-carousel.is--horizontal .vxe-carousel--next-btn{right:.3em;transform:translate(.8em,-50%)}.vxe-carousel.is--vertical .vxe-carousel--list{flex-direction:column;width:100%}.vxe-carousel.is--vertical .vxe-carousel--indicators{display:flex;flex-direction:column;padding:.3em .15em;right:.3em;top:50%;transform:translateY(-50%)}.vxe-carousel.is--vertical .vxe-carousel--indicators:hover{transform:translateY(-50%) scale(1.1)}.vxe-carousel.is--vertical .vxe-carousel--indicators-item{margin:.25em .2em}.vxe-carousel.is--vertical .vxe-carousel--next-btn,.vxe-carousel.is--vertical .vxe-carousel--previous-btn{left:50%}.vxe-carousel.is--vertical .vxe-carousel--next-btn:hover,.vxe-carousel.is--vertical .vxe-carousel--previous-btn:hover{transform:translate(-50%) scale(1.1)}.vxe-carousel.is--vertical .vxe-carousel--next-btn:active,.vxe-carousel.is--vertical .vxe-carousel--previous-btn:active{transform:translate(-50%) scale(.8)}.vxe-carousel.is--vertical .vxe-carousel--previous-btn{top:.3em;transform:translate(-50%,-.8em)}.vxe-carousel.is--vertical .vxe-carousel--next-btn{bottom:.3em;transform:translate(-50%,.8em)}.vxe-carousel--slots{display:none}.vxe-carousel--item-wrapper{overflow:hidden;position:relative;width:100%}.vxe-carousel--list{display:flex;left:0;outline:0;position:absolute;top:0;transition:transform .2s ease-in-out}.vxe-carousel--item-inner{flex-grow:1;height:100%;text-align:center;width:100%}.vxe-carousel--item-img{max-height:100%;max-width:100%}.vxe-carousel--indicators{background-color:#0009;border-radius:.6em;display:inline-flex;opacity:0;position:absolute;transition:all .3s ease-in-out}.vxe-carousel--indicators-item{background-color:#fffc;border-radius:50%;cursor:pointer;height:.8em;transition:all .2s ease-in-out;width:.8em}.vxe-carousel--indicators-item.is--active{background-color:#fff}.vxe-carousel--indicators-item:hover{background-color:#ffffffe6}.vxe-carousel--indicators-item:active{background-color:var(--vxe-ui-font-primary-color);transform:scale(.8)}.vxe-carousel--next-btn,.vxe-carousel--previous-btn{align-items:center;background-color:#000c;border-radius:50%;color:#fff9;cursor:pointer;display:flex;flex-direction:row;font-size:1.4em;height:1.8em;justify-content:center;opacity:0;position:absolute;transition:all .2s ease-in-out;width:1.8em}.vxe-carousel--next-btn:hover,.vxe-carousel--previous-btn:hover{color:#fff}.vxe-carousel--next-btn:active,.vxe-carousel--previous-btn:active{background-color:#0009;color:var(--vxe-ui-font-primary-color)}.vxe-checkbox-group{display:inline-block;line-height:1;vertical-align:middle}.vxe-checkbox-slots{display:none}.vxe-checkbox--readonly{color:var(--vxe-ui-font-color);display:inline-flex}.vxe-checkbox{display:inline-block;line-height:1;vertical-align:middle;white-space:nowrap}.vxe-checkbox .vxe-checkbox--icon{color:var(--vxe-ui-input-border-color);font-size:1.22em;font-weight:700;-webkit-user-select:none;-moz-user-select:none;user-select:none;vertical-align:middle}.vxe-checkbox.is--checked,.vxe-checkbox.is--checked .vxe-checkbox--icon,.vxe-checkbox.is--indeterminate,.vxe-checkbox.is--indeterminate .vxe-checkbox--icon{color:var(--vxe-ui-font-primary-color)}.vxe-checkbox:not(.is--disabled){cursor:pointer}.vxe-checkbox:not(.is--disabled):hover .vxe-checkbox--icon{color:var(--vxe-ui-font-primary-color)}.vxe-checkbox.is--hidden{cursor:default}.vxe-checkbox.is--disabled{color:var(--vxe-ui-font-disabled-color)}.vxe-checkbox.is--disabled .vxe-checkbox--icon{color:var(--vxe-ui-input-disabled-color)}.vxe-checkbox+.vxe-checkbox{margin-left:10px}.vxe-checkbox>input[type=checkbox]{-webkit-appearance:none;-moz-appearance:none;appearance:none;border:0;height:0;position:absolute;width:0}.vxe-checkbox.is--indeterminate>input:not(:checked)+.vxe-checkbox--icon{color:var(--vxe-ui-font-primary-color)}.vxe-checkbox:not(.is--disabled)>input:focus+.vxe-checkbox--icon{box-shadow:0 0 .2em 0 var(--vxe-ui-font-primary-color);color:var(--vxe-ui-font-primary-color)}.vxe-checkbox:not(.is--disabled):hover>input+.vxe-checkbox--icon{border-color:var(--vxe-ui-font-primary-color)}.vxe-checkbox.is--disabled{cursor:not-allowed}.vxe-checkbox.is--disabled>input+.vxe-checkbox--icon{color:var(--vxe-ui-input-disabled-color)}.vxe-checkbox.is--disabled>input+.vxe-checkbox--icon+.vxe-checkbox--label{color:var(--vxe-ui-font-disabled-color)}.vxe-checkbox.is--disabled>input:checked+.vxe-checkbox--icon{color:var(--vxe-ui-input-disabled-color)}.vxe-checkbox .vxe-checkbox--label{display:inline-block;max-width:50em;overflow:hidden;padding-left:.5em;text-overflow:ellipsis;vertical-align:middle;white-space:nowrap}.vxe-checkbox{font-size:var(--vxe-ui-font-size-default)}.vxe-checkbox.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-checkbox.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-checkbox.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-col{display:block}.vxe-col.is--ellipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vxe-col.is--fill{flex-grow:1}.vxe-col:not(.is--fill){flex-shrink:0}.vxe-col.align--left{text-align:left}.vxe-col.align--center{text-align:center}.vxe-col.align--right{text-align:right}.vxe-col.span1{width:4.16667%}.vxe-col.span2{width:8.33333%}.vxe-col.span3{width:12.5%}.vxe-col.span4{width:16.66667%}.vxe-col.span5{width:20.83333%}.vxe-col.span6{width:25%}.vxe-col.span7{width:29.16667%}.vxe-col.span8{width:33.33333%}.vxe-col.span9{width:37.5%}.vxe-col.span10{width:41.66667%}.vxe-col.span11{width:45.83333%}.vxe-col.span12{width:50%}.vxe-col.span13{width:54.16667%}.vxe-col.span14{width:58.33333%}.vxe-col.span15{width:62.5%}.vxe-col.span16{width:66.66667%}.vxe-col.span17{width:70.83333%}.vxe-col.span18{width:75%}.vxe-col.span19{width:79.16667%}.vxe-col.span20{width:83.33333%}.vxe-col.span21{width:87.5%}.vxe-col.span22{width:91.66667%}.vxe-col.span23{width:95.83333%}.vxe-col.span24{width:100%}.vxe-col--inner{display:flex;flex-direction:column;width:100%}.vxe-collapse{color:var(--vxe-ui-font-color);font-family:var(--vxe-ui-font-family);font-size:var(--vxe-ui-font-size-default)}.vxe-collapse.is--padding .vxe-collapse--item-inner{padding:var(--vxe-ui-layout-padding-default)}.vxe-collapse-slots{display:none}.vxe-collapse--item-content.is--visible .vxe-collapse--item-inner{display:block}.vxe-collapse--item-inner{display:none}.vxe-collapse--item-header{align-items:center;cursor:pointer;display:flex;flex-direction:row;height:1.8em}.vxe-collapse--item-icon,.vxe-collapse--item-switch{padding-right:var(--vxe-ui-layout-padding-half);-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-collapse--item-switch{cursor:pointer;flex-shrink:0}.vxe-collapse--item-switch>i{display:inline-block;transition:transform .2s ease-in-out}.vxe-collapse.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-collapse.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-collapse.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-countdown{display:inline-flex;flex-direction:row}.vxe-countdown--content{display:flex;flex-direction:row}.vxe-countdown--content,.vxe-countdown--prefix,.vxe-countdown--suffix{align-items:center;display:flex;flex-shrink:0;padding:0 .1em}.vxe-countdown--content-item{display:flex;flex-direction:row;flex-shrink:0}.vxe-countdown--content-num{padding:0 .2em}.vxe-countdown.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-countdown.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-countdown.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-date-picker--readonly{color:var(--vxe-ui-font-color);display:inline-flex}.vxe-date-picker--wrapper{flex-grow:1;overflow:hidden}.vxe-date-picker--inner{background-color:var(--vxe-ui-layout-background-color);border:0;border-radius:var(--vxe-ui-base-border-radius);box-shadow:none;color:var(--vxe-ui-font-color);display:block;font-family:inherit;font-size:inherit;height:100%;line-height:inherit;margin:0;outline:0;padding:0 .5em;width:100%}.vxe-date-picker--inner::-moz-placeholder{color:var(--vxe-ui-input-placeholder-color)}.vxe-date-picker--inner::placeholder{color:var(--vxe-ui-input-placeholder-color)}.vxe-date-picker--inner::-webkit-autofill{background-color:var(--vxe-ui-layout-background-color)}.vxe-date-picker--inner[disabled]{color:var(--vxe-ui-font-disabled-color);cursor:not-allowed}.vxe-date-picker--inner[disabled],.vxe-date-picker.is--disabled{background-color:var(--vxe-ui-input-disabled-background-color)}.vxe-date-picker.is--disabled .vxe-date-picker--clear-icon,.vxe-date-picker.is--disabled .vxe-date-picker--control-icon,.vxe-date-picker.is--disabled .vxe-date-picker--prefix,.vxe-date-picker.is--disabled .vxe-date-picker--suffix{cursor:not-allowed}.vxe-date-picker.is--disabled .vxe-date-picker--prefix,.vxe-date-picker.is--disabled .vxe-date-picker--suffix{background-color:var(--vxe-ui-input-disabled-background-color)}.vxe-date-picker{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);display:inline-flex;flex-direction:row;position:relative;width:180px}.vxe-date-picker.is--active{border:1px solid var(--vxe-ui-font-primary-color)}.vxe-date-picker.show--clear:hover .vxe-date-picker--clear-icon{display:block}.vxe-date-picker--prefix,.vxe-date-picker--suffix{align-items:center;background-color:var(--vxe-ui-layout-background-color);display:flex;flex-direction:row;flex-shrink:0}.vxe-date-picker--prefix-icon{padding-left:.5em}.vxe-date-picker--clear-icon,.vxe-date-picker--control-icon,.vxe-date-picker--suffix-icon{padding-right:.5em}.vxe-date-picker--clear-icon,.vxe-date-picker--control-icon{color:var(--vxe-ui-input-placeholder-color);cursor:pointer;height:100%}.vxe-date-picker--clear-icon{display:none}.vxe-date-picker--clear-icon:hover{color:var(--vxe-ui-font-color)}.vxe-date-picker--clear-icon:active{color:var(--vxe-ui-font-primary-color)}.vxe-date-picker--count{background-color:var(--vxe-ui-layout-background-color);color:var(--vxe-ui-input-count-color);flex-shrink:0;padding-right:.6em}.vxe-date-picker--count.is--error{color:var(--vxe-ui-input-count-error-color)}.vxe-date-picker.is--left .vxe-date-picker--inner{text-align:left}.vxe-date-picker.is--center .vxe-date-picker--inner{text-align:center}.vxe-date-picker.is--right .vxe-date-picker--inner{text-align:right}.vxe-date-picker--panel{color:var(--vxe-ui-font-color);display:none;left:0;padding:4px 0;position:absolute;text-align:left}.vxe-date-picker--panel.is--transfer{position:fixed}.vxe-date-picker--panel.ani--leave{backface-visibility:hidden;display:block;opacity:0;transform:scaleY(.5);transform-origin:center top;transform-style:preserve-3d;transition:transform .3s cubic-bezier(.23,1,.32,1),opacity .3s cubic-bezier(.23,1,.32,1)}.vxe-date-picker--panel.ani--leave[placement=top]{transform-origin:center bottom}.vxe-date-picker--panel.ani--enter{opacity:1;transform:scaleY(1)}.vxe-date-picker--panel{pointer-events:none}.vxe-date-picker--panel-layout-wrapper,.vxe-date-picker--panel-wrapper{background-color:var(--vxe-ui-layout-background-color);border:1px solid var(--vxe-ui-base-popup-border-color);border-radius:var(--vxe-ui-base-border-radius);box-shadow:0 0 6px 2px #0000001a;pointer-events:auto}.vxe-date-picker--panel-wrapper{overflow-x:hidden;overflow-y:auto}.vxe-date-picker--panel-layout-wrapper{display:inline-flex;flex-direction:row}.vxe-date-picker--panel.type--date,.vxe-date-picker--panel.type--month,.vxe-date-picker--panel.type--quarter,.vxe-date-picker--panel.type--week,.vxe-date-picker--panel.type--year{-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-date-picker--panel.type--datetime .vxe-date-picker--panel-right-wrapper{border-left:1px solid var(--vxe-ui-input-border-color);display:flex;flex-direction:column}.vxe-date-picker--panel.type--date .vxe-date-picker--date-picker-body th,.vxe-date-picker--panel.type--datetime .vxe-date-picker--date-picker-body th{width:14.28571%}.vxe-date-picker--panel.type--week .vxe-date-picker--date-picker-body table th{width:12%}.vxe-date-picker--panel.type--week .vxe-date-picker--date-picker-body table th:first-child{width:14%}.vxe-date-picker--panel.type--quarter .vxe-date-picker--date-picker-body table th{width:50%}.vxe-date-picker--panel.type--month .vxe-date-picker--date-picker-body td,.vxe-date-picker--panel.type--year .vxe-date-picker--date-picker-body td{width:25%}.vxe-date-picker--time-picker-title{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);flex-grow:1;margin-right:.5em;padding:0 .1em;text-align:center}.vxe-date-picker--time-picker-btn{flex-shrink:0}.vxe-date-picker--date-picker-confirm,.vxe-date-picker--time-picker-confirm{background-color:var(--vxe-ui-font-primary-color);border:1px solid var(--vxe-ui-input-border-color);border-color:var(--vxe-ui-font-primary-color);border-radius:var(--vxe-ui-base-border-radius);color:var(--vxe-ui-input-date-time-confirm-button-color);cursor:pointer;outline:0;padding:0 .5em}.vxe-date-picker--date-picker-confirm:hover,.vxe-date-picker--time-picker-confirm:hover{background-color:var(--vxe-ui-font-primary-lighten-color);border-color:var(--vxe-ui-font-primary-lighten-color)}.vxe-date-picker--date-picker-confirm:active,.vxe-date-picker--time-picker-confirm:active{background-color:var(--vxe-ui-font-primary-darken-color);border-color:var(--vxe-ui-font-primary-darken-color)}.vxe-date-picker--time-picker-header{display:flex;flex-direction:row;flex-shrink:0;position:relative}.vxe-date-picker--date-picker-header{display:flex;flex-direction:row;-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-date-picker--date-picker-header .vxe-date-picker--date-picker-type-wrapper{flex-grow:1}.vxe-date-picker--date-picker-header .vxe-date-picker--date-picker-btn-wrapper{flex-shrink:0;text-align:center}.vxe-date-picker--date-picker-type-wrapper .vxe-date-picker--date-picker-btn,.vxe-date-picker--date-picker-type-wrapper .vxe-date-picker--date-picker-label{display:inline-block}.vxe-date-picker--date-picker-btn-wrapper{display:flex;flex-direction:row}.vxe-date-picker--date-picker-btn,.vxe-date-picker--date-picker-label{align-items:center;background-color:var(--vxe-ui-layout-background-color);display:flex;justify-content:center}.vxe-date-picker--date-picker-btn.is--disabled{color:var(--vxe-ui-font-disabled-color);cursor:no-drop}.vxe-date-picker--date-picker-btn:not(.is--disabled){cursor:pointer}.vxe-date-picker--date-picker-btn:not(.is--disabled):active,.vxe-date-picker--date-picker-btn:not(.is--disabled):hover{background-color:#fff}.vxe-date-picker--date-picker-body{border:1px solid var(--vxe-ui-base-popup-border-color);border-radius:var(--vxe-ui-base-border-radius);-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-date-picker--date-picker-body table{border:0;border-collapse:separate;border-spacing:0;table-layout:fixed;text-align:center;width:100%}.vxe-date-picker--date-picker-body td,.vxe-date-picker--date-picker-body th{font-weight:400}.vxe-date-picker--date-picker-body th{box-shadow:inset 0 -1px 0 0 var(--vxe-ui-base-popup-border-color)}.vxe-date-picker--date-picker-body td.is--next,.vxe-date-picker--date-picker-body td.is--next .vxe-date-picker--date-festival,.vxe-date-picker--date-picker-body td.is--next .vxe-date-picker--date-label,.vxe-date-picker--date-picker-body td.is--prev,.vxe-date-picker--date-picker-body td.is--prev .vxe-date-picker--date-festival,.vxe-date-picker--date-picker-body td.is--prev .vxe-date-picker--date-label{color:var(--vxe-ui-font-disabled-color)}.vxe-date-picker--date-picker-body td.is--now{box-shadow:inset 0 0 0 1px var(--vxe-ui-base-popup-border-color)}.vxe-date-picker--date-picker-body td.is--now:not(.is--selected).is--current,.vxe-date-picker--date-picker-body td.is--now:not(.is--selected).is--current .vxe-date-picker--date-festival,.vxe-date-picker--date-picker-body td.is--now:not(.is--selected).is--current .vxe-date-picker--date-label{color:var(--vxe-ui-font-primary-color)}.vxe-date-picker--date-picker-body td.is--hover{background-color:var(--vxe-ui-input-date-picker-hover-background-color)}.vxe-date-picker--date-picker-body td.is--selected{background-color:var(--vxe-ui-font-primary-color);color:var(--vxe-ui-input-date-picker-selected-color)}.vxe-date-picker--date-picker-body td.is--selected.is--next,.vxe-date-picker--date-picker-body td.is--selected.is--prev{background-color:var(--vxe-ui-font-primary-lighten-color)}.vxe-date-picker--date-picker-body td.is--selected .vxe-date-picker--date-festival,.vxe-date-picker--date-picker-body td.is--selected .vxe-date-picker--date-label{color:var(--vxe-ui-input-date-picker-festival-selected-color)}.vxe-date-picker--date-picker-body td.is--selected .vxe-date-picker--date-label.is-notice:before{background-color:var(--vxe-ui-input-date-picker-notice-selected-background-color)}.vxe-date-picker--date-picker-body td:not(.is--disabled){cursor:pointer}.vxe-date-picker--date-picker-body td.is--disabled{background-color:var(--vxe-ui-input-disabled-background-color);color:var(--vxe-ui-input-disabled-color);cursor:no-drop}.vxe-date-picker--date-picker-body td.is--disabled .vxe-date-picker--date-festival,.vxe-date-picker--date-picker-body td.is--disabled .vxe-date-picker--date-label{color:var(--vxe-ui-input-disabled-color)}.vxe-date-picker--date-week-view th:first-child{box-shadow:inset -1px -1px 0 0 var(--vxe-ui-base-popup-border-color)}.vxe-date-picker--date-week-view td:first-child{box-shadow:inset -1px 0 0 0 var(--vxe-ui-base-popup-border-color)}.vxe-date-picker--date-festival,.vxe-date-picker--date-label{display:block;overflow:hidden}.vxe-date-picker--date-label{position:relative}.vxe-date-picker--date-label.is-notice:before{background-color:var(--vxe-ui-input-date-notice-background-color);border-radius:100%;content:"";height:4px;left:.8em;position:absolute;top:.1em;transform:translate(-50%);width:4px}.vxe-date-picker--date-label--extra{color:var(--vxe-ui-input-date-extra-color);font-size:12px;line-height:12px;position:absolute;right:.1em;top:-.2em;transform:scale(.7)}.vxe-date-picker--date-label--extra.is-important{color:var(--vxe-ui-input-date-extra-important-color)}.vxe-date-picker--date-festival{color:var(--vxe-ui-input-date-festival-color);height:14px;line-height:1;overflow:hidden}.vxe-date-picker--date-festival.is-important{color:var(--vxe-ui-input-date-festival-important-color)}.vxe-date-picker--date-festival--label{display:block;font-size:12px;transform:scale(.8)}.vxe-date-picker--date-festival--overlap{display:block;font-size:12px}.vxe-date-picker--date-festival--overlap.overlap--2{animation:f 6s ease-in-out infinite}.vxe-date-picker--date-festival--overlap.overlap--3{animation:g 9s ease-in-out infinite}.vxe-date-picker--date-festival--overlap>span{display:block;height:14px;transform:scale(.8)}.vxe-date-picker--time-picker-body{border:1px solid var(--vxe-ui-base-popup-border-color);border-radius:var(--vxe-ui-base-border-radius);display:flex;flex-direction:row;flex-grow:1;position:relative;-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-date-picker--time-picker-body>ul{height:100%;margin:0;overflow:hidden;padding:0}.vxe-date-picker--time-picker-body>ul:after,.vxe-date-picker--time-picker-body>ul:before{content:" ";display:block}.vxe-date-picker--time-picker-body>ul:hover{overflow-y:auto}.vxe-date-picker--time-picker-body>ul>li{display:block}.vxe-date-picker--time-picker-body>ul>li:hover{background-color:var(--vxe-ui-input-date-picker-hover-background-color);cursor:pointer}.vxe-date-picker--time-picker-body>ul>li.is--selected{color:var(--vxe-ui-font-primary-color);font-weight:700}.vxe-date-picker--time-picker-body .vxe-date-picker--time-picker-minute-list,.vxe-date-picker--time-picker-body .vxe-date-picker--time-picker-second-list{border-left:1px solid var(--vxe-ui-base-popup-border-color)}.vxe-date-picker{font-size:var(--vxe-ui-font-size-default);height:var(--vxe-ui-input-height-default);line-height:var(--vxe-ui-input-height-default)}.vxe-date-picker .vxe-date-picker--inner[type=date]::-webkit-inner-spin-button,.vxe-date-picker .vxe-date-picker--inner[type=month]::-webkit-inner-spin-button,.vxe-date-picker .vxe-date-picker--inner[type=week]::-webkit-inner-spin-button{height:24px;margin-top:6px}.vxe-date-picker.size--medium{font-size:var(--vxe-ui-font-size-medium);height:var(--vxe-ui-input-height-medium);line-height:var(--vxe-ui-input-height-medium)}.vxe-date-picker.size--medium .vxe-date-picker--inner[type=date]::-webkit-inner-spin-button,.vxe-date-picker.size--medium .vxe-date-picker--inner[type=month]::-webkit-inner-spin-button,.vxe-date-picker.size--medium .vxe-date-picker--inner[type=week]::-webkit-inner-spin-button{margin-top:4px}.vxe-date-picker.size--small{font-size:var(--vxe-ui-font-size-small);height:var(--vxe-ui-input-height-small);line-height:var(--vxe-ui-input-height-small)}.vxe-date-picker.size--small .vxe-date-picker--inner[type=date]::-webkit-inner-spin-button,.vxe-date-picker.size--small .vxe-date-picker--inner[type=month]::-webkit-inner-spin-button,.vxe-date-picker.size--small .vxe-date-picker--inner[type=week]::-webkit-inner-spin-button{margin-top:2px}.vxe-date-picker.size--mini{font-size:var(--vxe-ui-font-size-mini);height:var(--vxe-ui-input-height-mini);line-height:var(--vxe-ui-input-height-mini)}.vxe-date-picker.size--mini .vxe-date-picker--inner[type=date]::-webkit-inner-spin-button,.vxe-date-picker.size--mini .vxe-date-picker--inner[type=month]::-webkit-inner-spin-button,.vxe-date-picker.size--mini .vxe-date-picker--inner[type=week]::-webkit-inner-spin-button{margin-top:0}.vxe-date-picker--panel{font-size:var(--vxe-ui-font-size-default)}.vxe-date-picker--panel .vxe-date-picker--panel-wrapper{max-height:380px}.vxe-date-picker--panel.type--date .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.type--month .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.type--quarter .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.type--time .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.type--week .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.type--year .vxe-date-picker--panel-wrapper{padding:11px}.vxe-date-picker--panel.type--date .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.type--month .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.type--quarter .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.type--year .vxe-date-picker--panel-wrapper{width:336px}.vxe-date-picker--panel.type--week .vxe-date-picker--panel-wrapper{width:380px}.vxe-date-picker--panel.type--time .vxe-date-picker--panel-wrapper{display:inline-flex;flex-direction:column}.vxe-date-picker--panel.type--datetime .vxe-date-picker--panel-left-wrapper{width:336px}.vxe-date-picker--panel.type--datetime .vxe-date-picker--panel-left-wrapper,.vxe-date-picker--panel.type--datetime .vxe-date-picker--panel-right-wrapper{padding:11px}.vxe-date-picker--panel .vxe-date-picker--date-picker-btn,.vxe-date-picker--panel .vxe-date-picker--date-picker-label,.vxe-date-picker--panel .vxe-date-picker--time-picker-title{height:30px;line-height:30px}.vxe-date-picker--panel .vxe-date-picker--date-picker-btn-wrapper .vxe-date-picker--date-picker-btn{margin-left:8px}.vxe-date-picker--panel .vxe-date-picker--date-picker-btn-wrapper .vxe-date-picker--date-picker-current-btn,.vxe-date-picker--panel .vxe-date-picker--date-picker-btn-wrapper .vxe-date-picker--date-picker-next-btn,.vxe-date-picker--panel .vxe-date-picker--date-picker-btn-wrapper .vxe-date-picker--date-picker-prev-btn{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);width:30px}.vxe-date-picker--panel .vxe-date-picker--date-picker-type-wrapper .vxe-date-picker--date-picker-btn,.vxe-date-picker--panel .vxe-date-picker--date-picker-type-wrapper .vxe-date-picker--date-picker-label{padding:0 9px}.vxe-date-picker--panel .vxe-date-picker--date-picker-header,.vxe-date-picker--panel .vxe-date-picker--time-picker-header{padding-bottom:8px}.vxe-date-picker--panel .vxe-date-picker--date-picker-body table,.vxe-date-picker--panel .vxe-date-picker--time-picker-body{height:calc(var(--vxe-ui-input-date-time-week-row-height-default)*6 + var(--vxe-ui-input-date-title-height-default))}.vxe-date-picker--panel .vxe-date-picker--time-picker-body>ul{width:48px}.vxe-date-picker--panel .vxe-date-picker--time-picker-body>ul:after,.vxe-date-picker--panel .vxe-date-picker--time-picker-body>ul:before{height:120px}.vxe-date-picker--panel .vxe-date-picker--time-picker-body>ul>li{height:26px;padding-left:9px}.vxe-date-picker--panel .vxe-date-picker--time-picker-body .vxe-date-picker--time-picker-minute-list{left:48px}.vxe-date-picker--panel .vxe-date-picker--time-picker-body .vxe-date-picker--time-picker-second-list{left:96px}.vxe-date-picker--panel .vxe-date-picker--date-day-view td,.vxe-date-picker--panel .vxe-date-picker--date-week-view td{height:var(--vxe-ui-input-date-time-week-row-height-default)}.vxe-date-picker--panel .vxe-date-picker--date-quarter-view td{height:var(--vxe-ui-input-date-quarter-row-height-default)}.vxe-date-picker--panel .vxe-date-picker--date-month-view td,.vxe-date-picker--panel .vxe-date-picker--date-year-view td{height:var(--vxe-ui-input-date-month-year-row-height-default)}.vxe-date-picker--panel .vxe-date-picker--date-picker-body th{height:var(--vxe-ui-input-date-title-height-default)}.vxe-date-picker--panel .vxe-date-picker--date-picker-confirm,.vxe-date-picker--panel .vxe-date-picker--time-picker-confirm{height:30px}.vxe-date-picker--panel .vxe-date-picker--date-label{line-height:calc(var(--vxe-ui-font-size-default) + 1px)}.vxe-date-picker--panel.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-date-picker--panel.size--medium .vxe-date-picker--panel-wrapper{max-height:360px}.vxe-date-picker--panel.size--medium.type--date .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.size--medium.type--month .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.size--medium.type--quarter .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.size--medium.type--time .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.size--medium.type--week .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.size--medium.type--year .vxe-date-picker--panel-wrapper{padding:10px}.vxe-date-picker--panel.size--medium.type--date .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.size--medium.type--month .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.size--medium.type--quarter .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.size--medium.type--year .vxe-date-picker--panel-wrapper{width:336px}.vxe-date-picker--panel.size--medium.type--week .vxe-date-picker--panel-wrapper{width:380px}.vxe-date-picker--panel.size--medium.type--time .vxe-date-picker--panel-wrapper{display:inline-flex;flex-direction:column}.vxe-date-picker--panel.size--medium.type--datetime .vxe-date-picker--panel-left-wrapper{width:336px}.vxe-date-picker--panel.size--medium.type--datetime .vxe-date-picker--panel-left-wrapper,.vxe-date-picker--panel.size--medium.type--datetime .vxe-date-picker--panel-right-wrapper{padding:10px}.vxe-date-picker--panel.size--medium .vxe-date-picker--date-picker-btn,.vxe-date-picker--panel.size--medium .vxe-date-picker--date-picker-label,.vxe-date-picker--panel.size--medium .vxe-date-picker--time-picker-title{height:29px;line-height:29px}.vxe-date-picker--panel.size--medium .vxe-date-picker--date-picker-btn-wrapper .vxe-date-picker--date-picker-btn{margin-left:7px}.vxe-date-picker--panel.size--medium .vxe-date-picker--date-picker-btn-wrapper .vxe-date-picker--date-picker-current-btn,.vxe-date-picker--panel.size--medium .vxe-date-picker--date-picker-btn-wrapper .vxe-date-picker--date-picker-next-btn,.vxe-date-picker--panel.size--medium .vxe-date-picker--date-picker-btn-wrapper .vxe-date-picker--date-picker-prev-btn{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);width:29px}.vxe-date-picker--panel.size--medium .vxe-date-picker--date-picker-type-wrapper .vxe-date-picker--date-picker-btn,.vxe-date-picker--panel.size--medium .vxe-date-picker--date-picker-type-wrapper .vxe-date-picker--date-picker-label{padding:0 8px}.vxe-date-picker--panel.size--medium .vxe-date-picker--date-picker-header,.vxe-date-picker--panel.size--medium .vxe-date-picker--time-picker-header{padding-bottom:7px}.vxe-date-picker--panel.size--medium .vxe-date-picker--date-picker-body table,.vxe-date-picker--panel.size--medium .vxe-date-picker--time-picker-body{height:calc(var(--vxe-ui-input-date-time-week-row-height-medium)*6 + var(--vxe-ui-input-date-title-height-medium))}.vxe-date-picker--panel.size--medium .vxe-date-picker--time-picker-body>ul{width:48px}.vxe-date-picker--panel.size--medium .vxe-date-picker--time-picker-body>ul:after,.vxe-date-picker--panel.size--medium .vxe-date-picker--time-picker-body>ul:before{height:120px}.vxe-date-picker--panel.size--medium .vxe-date-picker--time-picker-body>ul>li{height:26px;padding-left:8px}.vxe-date-picker--panel.size--medium .vxe-date-picker--time-picker-body .vxe-date-picker--time-picker-minute-list{left:48px}.vxe-date-picker--panel.size--medium .vxe-date-picker--time-picker-body .vxe-date-picker--time-picker-second-list{left:96px}.vxe-date-picker--panel.size--medium .vxe-date-picker--date-day-view td,.vxe-date-picker--panel.size--medium .vxe-date-picker--date-week-view td{height:var(--vxe-ui-input-date-time-week-row-height-medium)}.vxe-date-picker--panel.size--medium .vxe-date-picker--date-quarter-view td{height:var(--vxe-ui-input-date-quarter-row-height-medium)}.vxe-date-picker--panel.size--medium .vxe-date-picker--date-month-view td,.vxe-date-picker--panel.size--medium .vxe-date-picker--date-year-view td{height:var(--vxe-ui-input-date-month-year-row-height-medium)}.vxe-date-picker--panel.size--medium .vxe-date-picker--date-picker-body th{height:var(--vxe-ui-input-date-title-height-medium)}.vxe-date-picker--panel.size--medium .vxe-date-picker--date-picker-confirm,.vxe-date-picker--panel.size--medium .vxe-date-picker--time-picker-confirm{height:29px}.vxe-date-picker--panel.size--medium .vxe-date-picker--date-label{line-height:calc(var(--vxe-ui-font-size-medium) + 1px)}.vxe-date-picker--panel.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-date-picker--panel.size--small .vxe-date-picker--panel-wrapper{max-height:340px}.vxe-date-picker--panel.size--small.type--date .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.size--small.type--month .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.size--small.type--quarter .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.size--small.type--time .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.size--small.type--week .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.size--small.type--year .vxe-date-picker--panel-wrapper{padding:9px}.vxe-date-picker--panel.size--small.type--date .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.size--small.type--month .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.size--small.type--quarter .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.size--small.type--year .vxe-date-picker--panel-wrapper{width:312px}.vxe-date-picker--panel.size--small.type--week .vxe-date-picker--panel-wrapper{width:354px}.vxe-date-picker--panel.size--small.type--time .vxe-date-picker--panel-wrapper{display:inline-flex;flex-direction:column}.vxe-date-picker--panel.size--small.type--datetime .vxe-date-picker--panel-left-wrapper{width:312px}.vxe-date-picker--panel.size--small.type--datetime .vxe-date-picker--panel-left-wrapper,.vxe-date-picker--panel.size--small.type--datetime .vxe-date-picker--panel-right-wrapper{padding:9px}.vxe-date-picker--panel.size--small .vxe-date-picker--date-picker-btn,.vxe-date-picker--panel.size--small .vxe-date-picker--date-picker-label,.vxe-date-picker--panel.size--small .vxe-date-picker--time-picker-title{height:28px;line-height:28px}.vxe-date-picker--panel.size--small .vxe-date-picker--date-picker-btn-wrapper .vxe-date-picker--date-picker-btn{margin-left:6px}.vxe-date-picker--panel.size--small .vxe-date-picker--date-picker-btn-wrapper .vxe-date-picker--date-picker-current-btn,.vxe-date-picker--panel.size--small .vxe-date-picker--date-picker-btn-wrapper .vxe-date-picker--date-picker-next-btn,.vxe-date-picker--panel.size--small .vxe-date-picker--date-picker-btn-wrapper .vxe-date-picker--date-picker-prev-btn{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);width:28px}.vxe-date-picker--panel.size--small .vxe-date-picker--date-picker-type-wrapper .vxe-date-picker--date-picker-btn,.vxe-date-picker--panel.size--small .vxe-date-picker--date-picker-type-wrapper .vxe-date-picker--date-picker-label{padding:0 7px}.vxe-date-picker--panel.size--small .vxe-date-picker--date-picker-header,.vxe-date-picker--panel.size--small .vxe-date-picker--time-picker-header{padding-bottom:6px}.vxe-date-picker--panel.size--small .vxe-date-picker--date-picker-body table,.vxe-date-picker--panel.size--small .vxe-date-picker--time-picker-body{height:calc(var(--vxe-ui-input-date-time-week-row-height-small)*6 + var(--vxe-ui-input-date-title-height-small))}.vxe-date-picker--panel.size--small .vxe-date-picker--time-picker-body>ul{width:44px}.vxe-date-picker--panel.size--small .vxe-date-picker--time-picker-body>ul:after,.vxe-date-picker--panel.size--small .vxe-date-picker--time-picker-body>ul:before{height:110px}.vxe-date-picker--panel.size--small .vxe-date-picker--time-picker-body>ul>li{height:26px;padding-left:7px}.vxe-date-picker--panel.size--small .vxe-date-picker--time-picker-body .vxe-date-picker--time-picker-minute-list{left:44px}.vxe-date-picker--panel.size--small .vxe-date-picker--time-picker-body .vxe-date-picker--time-picker-second-list{left:88px}.vxe-date-picker--panel.size--small .vxe-date-picker--date-day-view td,.vxe-date-picker--panel.size--small .vxe-date-picker--date-week-view td{height:var(--vxe-ui-input-date-time-week-row-height-small)}.vxe-date-picker--panel.size--small .vxe-date-picker--date-quarter-view td{height:var(--vxe-ui-input-date-quarter-row-height-small)}.vxe-date-picker--panel.size--small .vxe-date-picker--date-month-view td,.vxe-date-picker--panel.size--small .vxe-date-picker--date-year-view td{height:var(--vxe-ui-input-date-month-year-row-height-small)}.vxe-date-picker--panel.size--small .vxe-date-picker--date-picker-body th{height:var(--vxe-ui-input-date-title-height-small)}.vxe-date-picker--panel.size--small .vxe-date-picker--date-picker-confirm,.vxe-date-picker--panel.size--small .vxe-date-picker--time-picker-confirm{height:28px}.vxe-date-picker--panel.size--small .vxe-date-picker--date-label{line-height:calc(var(--vxe-ui-font-size-small) + 1px)}.vxe-date-picker--panel.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-date-picker--panel.size--mini .vxe-date-picker--panel-wrapper{max-height:320px}.vxe-date-picker--panel.size--mini.type--date .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.size--mini.type--month .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.size--mini.type--quarter .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.size--mini.type--time .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.size--mini.type--week .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.size--mini.type--year .vxe-date-picker--panel-wrapper{padding:8px}.vxe-date-picker--panel.size--mini.type--date .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.size--mini.type--month .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.size--mini.type--quarter .vxe-date-picker--panel-wrapper,.vxe-date-picker--panel.size--mini.type--year .vxe-date-picker--panel-wrapper{width:288px}.vxe-date-picker--panel.size--mini.type--week .vxe-date-picker--panel-wrapper{width:326px}.vxe-date-picker--panel.size--mini.type--time .vxe-date-picker--panel-wrapper{display:inline-flex;flex-direction:column}.vxe-date-picker--panel.size--mini.type--datetime .vxe-date-picker--panel-left-wrapper{width:288px}.vxe-date-picker--panel.size--mini.type--datetime .vxe-date-picker--panel-left-wrapper,.vxe-date-picker--panel.size--mini.type--datetime .vxe-date-picker--panel-right-wrapper{padding:8px}.vxe-date-picker--panel.size--mini .vxe-date-picker--date-picker-btn,.vxe-date-picker--panel.size--mini .vxe-date-picker--date-picker-label,.vxe-date-picker--panel.size--mini .vxe-date-picker--time-picker-title{height:27px;line-height:27px}.vxe-date-picker--panel.size--mini .vxe-date-picker--date-picker-btn-wrapper .vxe-date-picker--date-picker-btn{margin-left:5px}.vxe-date-picker--panel.size--mini .vxe-date-picker--date-picker-btn-wrapper .vxe-date-picker--date-picker-current-btn,.vxe-date-picker--panel.size--mini .vxe-date-picker--date-picker-btn-wrapper .vxe-date-picker--date-picker-next-btn,.vxe-date-picker--panel.size--mini .vxe-date-picker--date-picker-btn-wrapper .vxe-date-picker--date-picker-prev-btn{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);width:27px}.vxe-date-picker--panel.size--mini .vxe-date-picker--date-picker-type-wrapper .vxe-date-picker--date-picker-btn,.vxe-date-picker--panel.size--mini .vxe-date-picker--date-picker-type-wrapper .vxe-date-picker--date-picker-label{padding:0 6px}.vxe-date-picker--panel.size--mini .vxe-date-picker--date-picker-header,.vxe-date-picker--panel.size--mini .vxe-date-picker--time-picker-header{padding-bottom:5px}.vxe-date-picker--panel.size--mini .vxe-date-picker--date-picker-body table,.vxe-date-picker--panel.size--mini .vxe-date-picker--time-picker-body{height:calc(var(--vxe-ui-input-date-time-week-row-height-mini)*6 + var(--vxe-ui-input-date-title-height-mini))}.vxe-date-picker--panel.size--mini .vxe-date-picker--time-picker-body>ul{width:42px}.vxe-date-picker--panel.size--mini .vxe-date-picker--time-picker-body>ul:after,.vxe-date-picker--panel.size--mini .vxe-date-picker--time-picker-body>ul:before{height:100px}.vxe-date-picker--panel.size--mini .vxe-date-picker--time-picker-body>ul>li{height:26px;padding-left:6px}.vxe-date-picker--panel.size--mini .vxe-date-picker--time-picker-body .vxe-date-picker--time-picker-minute-list{left:42px}.vxe-date-picker--panel.size--mini .vxe-date-picker--time-picker-body .vxe-date-picker--time-picker-second-list{left:84px}.vxe-date-picker--panel.size--mini .vxe-date-picker--date-day-view td,.vxe-date-picker--panel.size--mini .vxe-date-picker--date-week-view td{height:var(--vxe-ui-input-date-time-week-row-height-mini)}.vxe-date-picker--panel.size--mini .vxe-date-picker--date-quarter-view td{height:var(--vxe-ui-input-date-quarter-row-height-mini)}.vxe-date-picker--panel.size--mini .vxe-date-picker--date-month-view td,.vxe-date-picker--panel.size--mini .vxe-date-picker--date-year-view td{height:var(--vxe-ui-input-date-month-year-row-height-mini)}.vxe-date-picker--panel.size--mini .vxe-date-picker--date-picker-body th{height:var(--vxe-ui-input-date-title-height-mini)}.vxe-date-picker--panel.size--mini .vxe-date-picker--date-picker-confirm,.vxe-date-picker--panel.size--mini .vxe-date-picker--time-picker-confirm{height:27px}.vxe-date-picker--panel.size--mini .vxe-date-picker--date-label{line-height:calc(var(--vxe-ui-font-size-mini) + 1px)}.vxe-drawer--wrapper{color:var(--vxe-ui-font-color);display:none;font-family:var(--vxe-ui-font-family);height:calc(100% + 18px);left:0;line-height:1.5;outline:0;position:fixed;top:0;width:calc(100% + 18px)}.vxe-drawer--wrapper.is--active{display:block}.vxe-drawer--wrapper.is--visible.is--mask:before{background-color:#00000080}.vxe-drawer--wrapper.is--visible.pos--left .vxe-drawer--box{left:0}.vxe-drawer--wrapper.is--visible.pos--right .vxe-drawer--box{right:0}.vxe-drawer--wrapper.is--visible.pos--top .vxe-drawer--box{top:0}.vxe-drawer--wrapper.is--visible.pos--bottom .vxe-drawer--box{bottom:0}.vxe-drawer--wrapper.is--visible .vxe-drawer--box{opacity:1}.vxe-drawer--wrapper:not(.lock--view){pointer-events:none}.vxe-drawer--wrapper.lock--scroll{overflow:hidden}.vxe-drawer--wrapper:not(.lock--scroll){overflow:auto}.vxe-drawer--wrapper.is--mask:before,.vxe-drawer--wrapper.lock--view:before{content:"";height:100%;left:0;pointer-events:auto;position:fixed;top:0;width:100%;z-index:-1}.vxe-drawer--wrapper.is--mask:before{background-color:transparent;transition:background-color .2s ease-in-out}.vxe-drawer--wrapper.pos--left .vxe-drawer--box{box-shadow:2px 0 10px #0003;left:-100%;top:0}.vxe-drawer--wrapper.pos--right .vxe-drawer--box{box-shadow:-2px 0 10px #0003;right:-100%;top:0}.vxe-drawer--wrapper.pos--top .vxe-drawer--box{box-shadow:0 2px 10px #0003;left:0;top:-100%}.vxe-drawer--wrapper.pos--bottom .vxe-drawer--box{bottom:-100%;box-shadow:0 -2px 10px #0003;left:0}.vxe-drawer--wrapper.pos--left .vxe-drawer--box,.vxe-drawer--wrapper.pos--right .vxe-drawer--box{height:100%;width:30%}.vxe-drawer--wrapper.pos--bottom .vxe-drawer--box,.vxe-drawer--wrapper.pos--top .vxe-drawer--box{height:30%;width:100%}.vxe-drawer--wrapper.is--padding .vxe-drawer--body-default{padding:.8em .6em}.vxe-drawer--wrapper.is--padding .vxe-drawer--body-default .vxe-drawer--status-wrapper{padding-right:.6em}.vxe-drawer--box{background-color:var(--vxe-ui-layout-background-color);border:1px solid var(--vxe-ui-base-popup-border-color);display:flex;flex-direction:row;opacity:0;pointer-events:auto;position:fixed;text-align:left;transition:all .3s ease-in-out}.vxe-drawer--box.is--drag{cursor:move;transition:none}.vxe-drawer--box.is--drag .vxe-modal--body:after,.vxe-drawer--box.is--drag .vxe-modal--footer:after{content:"";height:100%;left:0;position:absolute;top:0;width:100%}.vxe-drawer--box.is--drag .vxe-modal--body,.vxe-drawer--box.is--drag .vxe-modal--body .vxe-modal--content{overflow:hidden}.vxe-drawer--aside{flex-shrink:0;outline:0;overflow:auto}.vxe-drawer--container{display:flex;flex-direction:column;height:100%;outline:0;overflow:auto;width:100%}.vxe-drawer--content{flex-grow:1;white-space:pre-line}.vxe-drawer--body,.vxe-drawer--footer,.vxe-drawer--header{position:relative}.vxe-drawer--body{display:flex;flex-grow:1;outline:0;overflow:auto}.vxe-drawer--body .vxe-drawer--content{overflow:auto}.vxe-drawer--body-left,.vxe-drawer--body-right{flex-shrink:0;outline:0;overflow:auto}.vxe-drawer--body-default{display:flex;flex-grow:1;outline:0;overflow:auto}.vxe-drawer--header{border-bottom:1px solid var(--vxe-ui-base-popup-border-color);display:flex;flex-direction:row;flex-shrink:0;font-size:1.1em;font-weight:700}.vxe-drawer--header.is--ellipsis .vxe-drawer--header-title{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vxe-drawer--header-title{flex-grow:1;padding:.6em 0 .6em 1em}.vxe-drawer--header-right{flex-shrink:0;padding:.6em 1em .6em 0}.vxe-drawer--footer-wrapper,.vxe-drawer--header-right{display:flex;flex-direction:row}.vxe-drawer--footer-wrapper .vxe-drawer--footer-left{flex-grow:1;text-align:left}.vxe-drawer--footer-wrapper .vxe-drawer--footer-right{flex-shrink:0}.vxe-drawer--close-btn{cursor:pointer;margin-left:.6em}.vxe-drawer--close-btn:hover{color:var(--vxe-ui-font-primary-color)}.vxe-drawer--footer{flex-shrink:0;padding:.4em 1em .8em;text-align:right}.vxe-drawer--resize .sb-resize,.vxe-drawer--resize .st-resize,.vxe-drawer--resize .wl-resize,.vxe-drawer--resize .wr-resize{position:absolute;z-index:100}.vxe-drawer--resize .wl-resize,.vxe-drawer--resize .wr-resize{cursor:w-resize;height:100%;top:0;width:8px}.vxe-drawer--resize .wl-resize{left:-5px}.vxe-drawer--resize .wr-resize{right:-5px}.vxe-drawer--resize .sb-resize,.vxe-drawer--resize .st-resize{cursor:s-resize;height:8px;left:0;width:100%}.vxe-drawer--resize .st-resize{top:-5px}.vxe-drawer--resize .sb-resize{bottom:-5px}.vxe-drawer--wrapper{font-size:var(--vxe-ui-font-size-default)}.vxe-drawer--wrapper.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-drawer--wrapper.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-drawer--wrapper.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-empty{color:var(--vxe-ui-font-color);font-family:var(--vxe-ui-font-family);font-size:var(--vxe-ui-font-size-default);position:relative;text-align:center}.vxe-empty.theme--primary .vxe-empty--icon-wrapper{color:var(--vxe-ui-font-primary-color)}.vxe-empty.theme--success .vxe-empty--icon-wrapper{color:var(--vxe-ui-status-success-color)}.vxe-empty.theme--info .vxe-empty--icon-wrapper{color:var(--vxe-ui-status-info-color)}.vxe-empty.theme--warning .vxe-empty--icon-wrapper{color:var(--vxe-ui-status-warning-color)}.vxe-empty.theme--danger .vxe-empty--icon-wrapper{color:var(--vxe-ui-status-danger-color)}.vxe-empty.theme--error .vxe-empty--icon-wrapper{color:var(--vxe-ui-status-error-color)}.vxe-empty--inner{display:inline-block}.vxe-empty--icon-wrapper{font-size:4.8em}.vxe-empty--icon-wrapper>i{display:block}.vxe-empty--img-wrapper>img{height:5.2em}.vxe-empty--content-wrapper{padding-top:.5em 0}.vxe-empty.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-empty.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-empty.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-form--item .vxe-default-input[type=reset]:hover,.vxe-form--item .vxe-default-input[type=submit]:hover{border-color:var(--vxe-ui-font-primary-lighten-color);color:var(--vxe-ui-font-primary-lighten-color)}.vxe-form{background-color:var(--vxe-ui-layout-background-color);color:var(--vxe-ui-font-color);font-family:var(--vxe-ui-font-family);font-size:var(--vxe-ui-font-size-default);position:relative;text-align:left}.vxe-form .vxe-row{flex-shrink:0}.vxe-form--item-row{display:flex;flex-direction:row;flex-wrap:wrap}.vxe-form--item-row>.vxe-form--item-col_1{width:4.16667%}.vxe-form--item-row>.vxe-form--item-col_2{width:8.33333%}.vxe-form--item-row>.vxe-form--item-col_3{width:12.5%}.vxe-form--item-row>.vxe-form--item-col_4{width:16.66667%}.vxe-form--item-row>.vxe-form--item-col_5{width:20.83333%}.vxe-form--item-row>.vxe-form--item-col_6{width:25%}.vxe-form--item-row>.vxe-form--item-col_7{width:29.16667%}.vxe-form--item-row>.vxe-form--item-col_8{width:33.33333%}.vxe-form--item-row>.vxe-form--item-col_9{width:37.5%}.vxe-form--item-row>.vxe-form--item-col_10{width:41.66667%}.vxe-form--item-row>.vxe-form--item-col_11{width:45.83333%}.vxe-form--item-row>.vxe-form--item-col_12{width:50%}.vxe-form--item-row>.vxe-form--item-col_13{width:54.16667%}.vxe-form--item-row>.vxe-form--item-col_14{width:58.33333%}.vxe-form--item-row>.vxe-form--item-col_15{width:62.5%}.vxe-form--item-row>.vxe-form--item-col_16{width:66.66667%}.vxe-form--item-row>.vxe-form--item-col_17{width:70.83333%}.vxe-form--item-row>.vxe-form--item-col_18{width:75%}.vxe-form--item-row>.vxe-form--item-col_19{width:79.16667%}.vxe-form--item-row>.vxe-form--item-col_20{width:83.33333%}.vxe-form--item-row>.vxe-form--item-col_21{width:87.5%}.vxe-form--item-row>.vxe-form--item-col_22{width:91.66667%}.vxe-form--item-row>.vxe-form--item-col_23{width:95.83333%}.vxe-form--item-row>.vxe-form--item-col_24{width:100%}.vxe-form-slots{display:none}.vxe-form--item-inner,.vxe-form--item-trigger-node{display:inline-block;vertical-align:middle}.vxe-form--item-title{align-items:center;display:flex;flex-direction:row;max-width:320px;padding-right:.8em}.vxe-form--item-title.is--ellipsis .vxe-form--item-title-content{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vxe-form--item-title .vxe-form--item-title-postfix,.vxe-form--item-title .vxe-form--item-title-prefix,.vxe-form--item-title .vxe-form--item-title-suffix{flex-shrink:0}.vxe-form--item-title .vxe-form--item-title-prefix,.vxe-form--item-title .vxe-form--item-title-suffix{cursor:help;vertical-align:middle}.vxe-form--item-title .vxe-form--item-title-prefix{margin-right:.25em}.vxe-form--item-title .vxe-form--item-title-suffix{margin-left:.2em}.vxe-form--item-title .vxe-form--item-title-postfix{align-items:center;display:flex}.vxe-form--item-title .vxe-form--item-title-content{flex-grow:1}.vxe-form--item-title .vxe-form--item-title-label{vertical-align:middle}.vxe-form--item-title .vxe-form--item-title-extra{align-items:center;display:flex;flex-direction:row;flex-grow:1;justify-content:right}.vxe-form--item-title{flex-shrink:0}.vxe-form--item-content{align-items:center;display:flex;flex-direction:row;flex-grow:1;position:relative;word-break:break-all}.vxe-form--group-content{align-items:flex-start}.vxe-form--item-trigger-node{color:#909399;cursor:pointer;font-size:12px;min-width:100px;text-align:center;-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-form--item-trigger-node .vxe-form--item-trigger-icon{display:inline-block;margin:0 .25em;transition:all .1s}.vxe-form-item--valid-error-tip{background-color:var(--vxe-ui-form-validate-error-background-color);color:var(--vxe-ui-form-validate-error-color);font-size:12px;opacity:0;position:absolute;transform:scaleY(0);transform-origin:center top;transition:all .2s ease-in-out;width:100%;z-index:1}.vxe-form-item--valid-error-tip .vxe-form-item--valid-error-wrapper{border-radius:var(--vxe-ui-base-border-radius);display:inline-block;pointer-events:auto}.vxe-form-item--valid-error-tip .vxe-form-item--valid-error-theme-beautify{background-color:var(--vxe-ui-status-error-color);color:#fff;padding:.2em .6em .3em}.vxe-form-item--valid-error-tip .vxe-form-item--valid-error-theme-beautify .vxe-form-item--valid-error-msg{background:transparent}.vxe-form-item--valid-error-tip .vxe-form-item--valid-error-theme-normal{background-color:var(--vxe-ui-table-validate-error-background-color);color:var(--vxe-ui-table-validate-error-color)}.vxe-form .vxe-form--wrapper{display:flex;flex-direction:row;flex-wrap:wrap}.vxe-form .vxe-form--item{display:none}.vxe-form .vxe-form--item.is--active:not(.is--hidden){display:inline-flex}.vxe-form--item-inner{position:relative;width:100%}.vxe-form--item.is--padding.is--vertical>.vxe-form--item-title{padding:0 .6em}.vxe-form--item.is--padding:not(.is--vertical)>.vxe-form--item-title{height:100%;padding:.6em}.vxe-form--item.is--padding>.vxe-form--item-content{padding:.6em}.vxe-form--item.is--padding>.vxe-form--group-content{padding:0}.vxe-form--item.is--bold>.vxe-form--item-title{font-weight:700}.vxe-form--item.is--colon>.vxe-form--item-title .vxe-form--item-title-postfix:after{content:":";font-weight:400;margin-left:.2em}.vxe-form--item.is--asterisk.is--required>.vxe-form--item-title .vxe-form--item-title-content:before{color:var(--vxe-ui-form-validate-error-color);content:"*";font-family:Verdana,Arial,Tahoma;font-weight:400;margin-right:.2em;vertical-align:middle}.vxe-form--item.is--tbg>.vxe-form--item-title{background-color:var(--vxe-ui-form-title-background-color)}.vxe-form--item.is--vertical{align-items:normal;flex-direction:column}.vxe-form--item.is--vertical>.vxe-form--item-title{height:2.5em;line-height:2.3em;max-width:none;padding-right:0}.vxe-form--item.is--vertical>.vxe-form--item-title .vxe-form--item-title-content{flex-grow:0}.vxe-form--item.is--span .vxe-date-picker,.vxe-form--item.is--span .vxe-default-input:not([type=submit]):not([type=reset]),.vxe-form--item.is--span .vxe-default-select,.vxe-form--item.is--span .vxe-default-textarea,.vxe-form--item.is--span .vxe-ico-picker,.vxe-form--item.is--span .vxe-input,.vxe-form--item.is--span .vxe-number-input,.vxe-form--item.is--span .vxe-password-input,.vxe-form--item.is--span .vxe-select,.vxe-form--item.is--span .vxe-table-select,.vxe-form--item.is--span .vxe-textarea,.vxe-form--item.is--span .vxe-tree-select{width:100%}.vxe-form--item.is--error .vxe-date-picker,.vxe-form--item.is--error .vxe-date-picker:focus,.vxe-form--item.is--error .vxe-default-input,.vxe-form--item.is--error .vxe-default-input[type=search]:focus,.vxe-form--item.is--error .vxe-default-input[type=text]:focus,.vxe-form--item.is--error .vxe-default-select,.vxe-form--item.is--error .vxe-default-select:focus,.vxe-form--item.is--error .vxe-default-textarea,.vxe-form--item.is--error .vxe-default-textarea:focus,.vxe-form--item.is--error .vxe-ico-picker,.vxe-form--item.is--error .vxe-input,.vxe-form--item.is--error .vxe-input:focus,.vxe-form--item.is--error .vxe-number-input,.vxe-form--item.is--error .vxe-number-input:focus,.vxe-form--item.is--error .vxe-password-input,.vxe-form--item.is--error .vxe-password-input:focus,.vxe-form--item.is--error .vxe-select,.vxe-form--item.is--error .vxe-table-select,.vxe-form--item.is--error .vxe-textarea>.vxe-textarea--inner,.vxe-form--item.is--error .vxe-textarea>.vxe-textarea--inner:focus,.vxe-form--item.is--error .vxe-tree-select,.vxe-form--item.is--error .vxe-upload .vxe-upload--file-action-btn>.vxe-button,.vxe-form--item.is--error .vxe-upload .vxe-upload--image-action-box{border-color:var(--vxe-ui-form-validate-error-color)}.vxe-form--item.is--error .vxe-form-item--valid-error-tip{opacity:1;transform:scaleY(1)}.vxe-form--item .vxe-default-input,.vxe-form--item .vxe-default-select,.vxe-form--item .vxe-default-textarea{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);outline:0}.vxe-form--item .vxe-default-input,.vxe-form--item .vxe-default-select{height:var(--vxe-ui-button-height-default)}.vxe-form--item .vxe-default-input{padding:0 .8em}.vxe-form--item .vxe-default-textarea{height:calc(var(--vxe-ui-button-height-default)*2);padding:.3em .6em}.vxe-form--item .vxe-default-input[type=number]{padding-right:.2em}.vxe-form--item .vxe-default-input[type=search],.vxe-form--item .vxe-default-input[type=text]{padding:0 1em}.vxe-form--item .vxe-default-input[type=search],.vxe-form--item .vxe-default-input[type=text],.vxe-form--item .vxe-default-select,.vxe-form--item .vxe-default-textarea{color:var(--vxe-ui-font-color)}.vxe-form--item .vxe-default-input[type=search]:focus,.vxe-form--item .vxe-default-input[type=text]:focus,.vxe-form--item .vxe-default-select:focus,.vxe-form--item .vxe-default-textarea:focus{border:1px solid var(--vxe-ui-font-primary-color)}.vxe-form--item .vxe-default-input[type=search][disabled],.vxe-form--item .vxe-default-input[type=text][disabled],.vxe-form--item .vxe-default-select[disabled],.vxe-form--item .vxe-default-textarea[disabled]{background-color:var(--vxe-ui-input-disabled-background-color);cursor:not-allowed}.vxe-form--item .vxe-default-input[type=reset],.vxe-form--item .vxe-default-input[type=submit]{background-color:#fff;cursor:pointer;line-height:calc(var(--vxe-ui-button-height-default) - 2px)}.vxe-form--item .vxe-default-input[type=reset]:active,.vxe-form--item .vxe-default-input[type=submit]:active{border-color:var(--vxe-ui-font-primary-darken-color);color:var(--vxe-ui-font-primary-darken-color)}.vxe-form--item .vxe-default-input[type=date]::-webkit-inner-spin-button{margin-top:6px}.vxe-form--item .vxe-default-input[type=date]::-webkit-inner-spin-button,.vxe-form--item .vxe-default-input[type=number]::-webkit-inner-spin-button{height:24px}.vxe-form--item .vxe-default-input::-moz-placeholder{color:var(--vxe-ui-input-placeholder-color)}.vxe-form--item .vxe-default-input::placeholder{color:var(--vxe-ui-input-placeholder-color)}.vxe-form--item .vxe-default-input[type=search],.vxe-form--item .vxe-default-input[type=text],.vxe-form--item .vxe-default-select,.vxe-form--item .vxe-default-textarea{width:180px}.vxe-form--item .vxe-default-textarea{resize:none;vertical-align:middle}.vxe-form--item .vxe-default-textarea::-moz-placeholder{color:var(--vxe-ui-input-placeholder-color)}.vxe-form--item .vxe-default-textarea::placeholder{color:var(--vxe-ui-input-placeholder-color)}.vxe-form.is--border{overflow:hidden;position:relative}.vxe-form.is--border:before{border:1px solid var(--vxe-ui-form-border-color);content:"";height:100%;left:0;pointer-events:none;position:absolute;top:0;width:100%;z-index:1}.vxe-form.is--border .vxe-form--item{padding:0;position:relative}.vxe-form.is--border .vxe-form--item:before{border:1px solid var(--vxe-ui-form-border-color);content:"";height:calc(100% + 1px);left:-1px;pointer-events:none;position:absolute;top:-1px;width:calc(100% + 1px)}.vxe-form.is--border .vxe-form--item.is--padding.is--vertical>.vxe-form--item-title{border-bottom:1px solid var(--vxe-ui-form-border-color)}.vxe-form.is--border .vxe-form--item.is--padding:not(.is--vertical)>.vxe-form--item-title{border-right:1px solid var(--vxe-ui-form-border-color)}.vxe-form .vxe-form--item.hide--content>.vxe-form--item-title{flex-grow:1;flex-shrink:unset;max-width:none}.vxe-form .vxe-form--item-title.align--center{text-align:center}.vxe-form .vxe-form--item-title.align--left{text-align:left}.vxe-form .vxe-form--item-title.align--right{text-align:right}.vxe-form .vxe-form--item-content.align--center>.vxe-form--item-inner{text-align:center}.vxe-form .vxe-form--item-content.align--left>.vxe-form--item-inner{text-align:left}.vxe-form .vxe-form--item-content.align--right>.vxe-form--item-inner{text-align:right}.vxe-form .vxe-form--item-content.vertical-align--center{align-items:center}.vxe-form .vxe-form--item .vxe-form--item-content,.vxe-form .vxe-form--item:not(.is--vertical) .vxe-form--item-title,.vxe-form.is--border .vxe-form--item .vxe-form--item-title{min-height:calc(var(--vxe-ui-form-item-min-height-default) + .6em)}.vxe-form.is--border.size--medium .vxe-form--item .vxe-form--item-title{min-height:calc(var(--vxe-ui-form-item-min-height-medium) + .6em)}.vxe-form.is--border.size--small .vxe-form--item .vxe-form--item-title{min-height:calc(var(--vxe-ui-form-item-min-height-small) + .6em)}.vxe-form.is--border.size--mini .vxe-form--item .vxe-form--item-title{min-height:calc(var(--vxe-ui-form-item-min-height-mini) + .6em)}.vxe-form.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-form.size--medium .vxe-default-input[type=reset],.vxe-form.size--medium .vxe-default-input[type=submit]{line-height:calc(var(--vxe-ui-button-height-medium) - 2px)}.vxe-form.size--medium .vxe-default-input,.vxe-form.size--medium .vxe-default-select{height:var(--vxe-ui-button-height-medium)}.vxe-form.size--medium .vxe-default-textarea{height:calc(var(--vxe-ui-button-height-medium)*2)}.vxe-form.size--medium .vxe-form--item .vxe-form--item-content,.vxe-form.size--medium .vxe-form--item:not(.is--vertical) .vxe-form--item-title{min-height:calc(var(--vxe-ui-form-item-min-height-medium) + .6em)}.vxe-form.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-form.size--small .vxe-default-input[type=reset],.vxe-form.size--small .vxe-default-input[type=submit]{line-height:calc(var(--vxe-ui-button-height-small) - 2px)}.vxe-form.size--small .vxe-default-input,.vxe-form.size--small .vxe-default-select{height:var(--vxe-ui-button-height-small)}.vxe-form.size--small .vxe-default-textarea{height:calc(var(--vxe-ui-button-height-small)*2)}.vxe-form.size--small .vxe-form--item .vxe-form--item-content,.vxe-form.size--small .vxe-form--item:not(.is--vertical) .vxe-form--item-title{min-height:calc(var(--vxe-ui-form-item-min-height-small) + .6em)}.vxe-form.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-form.size--mini .vxe-default-input[type=reset],.vxe-form.size--mini .vxe-default-input[type=submit]{line-height:calc(var(--vxe-ui-button-height-mini) - 2px)}.vxe-form.size--mini .vxe-default-input,.vxe-form.size--mini .vxe-default-select{height:var(--vxe-ui-button-height-mini)}.vxe-form.size--mini .vxe-default-textarea{height:calc(var(--vxe-ui-button-height-mini)*2)}.vxe-form.size--mini .vxe-form--item .vxe-form--item-content,.vxe-form.size--mini .vxe-form--item:not(.is--vertical) .vxe-form--item-title{min-height:calc(var(--vxe-ui-form-item-min-height-mini) + .6em)}.vxe-form-design--widget-form-empty-data{color:var(--vxe-ui-input-placeholder-color);padding:var(--vxe-ui-layout-padding-double);text-align:center}.vxe-form-design--widget-form-empty-data,.vxe-form-design--widget-row-form-row{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius)}.vxe-form-design--widget-row-form-row{cursor:pointer;margin-bottom:var(--vxe-ui-layout-padding-default)}.vxe-form-design--widget-row-form-row:hover{border-color:var(--vxe-ui-font-primary-color)}.vxe-form-design--widget-row-form-row.is--active{border-color:var(--vxe-ui-font-primary-color);color:var(--vxe-ui-layout-background-color)}.vxe-form-design--widget-row-form-row.is--active .vxe-form-design--widget-row-form-col div{background:var(--vxe-ui-font-primary-color)}.vxe-form-design--widget-row-form-col{padding:var(--vxe-ui-layout-padding-default)}.vxe-form-design--widget-row-form-col>div{background:var(--vxe-ui-font-tinge-color);border-radius:var(--vxe-ui-base-border-radius);line-height:24px;text-align:center}.vxe-form-design--widget-row-view{height:100%;padding:var(--vxe-ui-layout-padding-default);position:relative}.vxe-form-design--widget-row-view-item-inner{border:1px solid transparent;cursor:grabbing;height:100%;min-height:78px;padding:0;position:relative}.vxe-form-design--widget-row-view-item-inner:before{content:"";height:100%;left:0;position:absolute;top:0;width:100%;z-index:1}.vxe-form-design--widget-row-view-item-inner:not(.is--empty):hover{background-color:var(--vxe-ui-form-design-sub-widget-hover-background-color)}.vxe-form-design--widget-row-view-item-inner:not(.is--empty):hover .vxe-form-design--widget-row-view-empty{background-color:transparent}.vxe-form-design--widget-row-view-item-inner.is--active{background-color:var(--vxe-ui-base-active-background-color);border:1px dashed var(--vxe-ui-font-primary-color)}.vxe-form-design--widget-row-view-item-inner.is--drag,.vxe-form-design--widget-row-view-item-inner.is--sort{background-color:var(--vxe-ui-base-drag-background-color)}.vxe-form-design--widget-row-view-empty{align-items:center;background-color:var(--vxe-ui-layout-background-color);border:2px dashed var(--vxe-ui-input-border-color);color:var(--vxe-ui-font-placeholder-color);display:flex;flex-direction:row;font-size:.95em;height:100%;justify-content:center;padding:var(--vxe-ui-layout-padding-default);width:100%}.vxe-form-design--preview-item.widget-row{padding:0 var(--vxe-ui-layout-padding-default)}.vxe-form-design--preview-item.widget-row:after{display:none}.vxe-form-design--widget-subtable-view{border-radius:var(--vxe-ui-base-border-radius);display:flex;flex-direction:row;max-width:100%;overflow-x:auto;overflow-y:hidden}.vxe-form-design--widget-subtable-view-box{border-width:1px;border:1px solid var(--vxe-ui-input-border-color);border-left-width:0;display:inline-flex;flex-direction:row;flex-wrap:nowrap}.vxe-form-design--widget-subtable-view-left{border-radius:var(--vxe-ui-base-border-radius) 0 0 var(--vxe-ui-base-border-radius);box-shadow:8px 0 10px -5px #0000001f;display:flex;flex-shrink:0;left:0;position:sticky;top:0;z-index:5}.vxe-form-design--widget-subtable-view-right{flex-grow:1}.vxe-form-design--widget-subtable-col{align-items:center;background-color:var(--vxe-ui-layout-background-color);border-bottom:1px solid var(--vxe-ui-input-border-color);border-right:1px solid var(--vxe-ui-input-border-color);border-top:1px solid var(--vxe-ui-input-border-color);display:flex;flex-direction:column;flex-shrink:0;justify-content:center;min-width:54px;position:relative;text-align:center}.vxe-form-design--widget-subtable-col:first-child{border-left:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius) 0 0 var(--vxe-ui-base-border-radius)}.vxe-form-design--widget-subtable-col:after{content:"";height:100%;left:0;position:absolute;top:0;width:100%;z-index:1}.vxe-form-design--widget-subtable-head{border-bottom:1px solid var(--vxe-ui-input-border-color);flex-shrink:0;height:2.8em;line-height:2.8em;overflow:hidden;padding:0 var(--vxe-ui-layout-padding-default);text-overflow:ellipsis;white-space:nowrap}.vxe-form-design--widget-subtable-body{flex-grow:1;padding:var(--vxe-ui-layout-padding-default)}.vxe-form-design--widget-subtable-body,.vxe-form-design--widget-subtable-head{width:100%}.vxe-form-design--widget-subtable-body,.vxe-form-design--widget-subtable-view-empty{align-items:center;display:flex;flex-direction:row;justify-content:center}.vxe-form-design--widget-subtable-view-wrapper{background-color:var(--vxe-ui-layout-background-color);border-radius:0 var(--vxe-ui-base-border-radius) var(--vxe-ui-base-border-radius) 0;display:flex;flex-direction:row;position:relative}.vxe-form-design--widget-subtable-view-wrapper:before{border:1px solid var(--vxe-ui-input-border-color);content:"";height:100%;left:0;pointer-events:none;position:absolute;top:0;width:100%;z-index:1}.vxe-form-design--widget-subtable-view-list{display:flex;flex-direction:row;flex-wrap:nowrap}.vxe-form-design--widget-subtable-view-list>.vxe-form-design--widget-subtable-view-item{border-right:1px solid var(--vxe-ui-input-border-color)}.vxe-form-design--widget-subtable-view-list>.vxe-form-design--widget-subtable-view-item .vxe-form-design--preview-item-operate{top:.4em}.vxe-form-design--widget-subtable-view-list-move{transition:transform .35s ease-in-out}.vxe-form-design--widget-subtable-view-item{cursor:grabbing;min-width:200px;position:relative}.vxe-form-design--widget-subtable-view-item:hover{background-color:var(--vxe-ui-form-design-sub-widget-hover-background-color)}.vxe-form-design--widget-subtable-view-item.is--active{background:var(--vxe-ui-base-active-background-color)}.vxe-form-design--widget-subtable-view-item.is--active:before{border:1px dashed var(--vxe-ui-font-primary-color);content:"";height:100%;left:0;pointer-events:none;position:absolute;top:0;width:100%;z-index:2}.vxe-form-design--widget-subtable-view-item-box{height:100%}.vxe-form-design--widget-subtable-view-item-box:after{content:"";height:100%;left:0;position:absolute;top:0;width:100%;z-index:1}.vxe-form-design--widget-subtable-view-empty{color:var(--vxe-ui-font-placeholder-color);cursor:default;flex-grow:1;min-height:78px;min-width:200px;padding:0 var(--vxe-ui-layout-padding-threefold)}.vxe-form-design--widget-subtable-form-item{overflow:hidden}.vxe-form-design--widget-subtable-view-item-wrapper{height:100%}.vxe-form-design--widget-subtable-view-item-wrapper .vxe-form--item.is--vertical{padding:0}.vxe-form-design--widget-subtable-view-item-wrapper .vxe-form--item.is--vertical .vxe-form--item-title{height:2.8em;line-height:2.8em;padding:0 var(--vxe-ui-layout-padding-default)}.vxe-form-design--widget-subtable-view-item-wrapper .vxe-form--item.is--vertical .vxe-form--item-content{align-items:center;display:flex;flex-direction:row;padding:0 var(--vxe-ui-layout-padding-default)}.vxe-form-design--widget-subtable-view-item-wrapper .vxe-form--item-title{border-bottom:1px solid var(--vxe-ui-input-border-color)}.vxe-form-design--preview-item.widget-subtable{padding:0 var(--vxe-ui-layout-padding-double)}.vxe-form-design--preview-item.widget-subtable:after{display:none}.vxe-form-design--preview-item .vxe-form-design--preview-item-view .vxe-form-design--widget-subtable-form-item>.vxe-form--item-content{padding:0}.vxe-form-design--preview-item .vxe-form-design--preview-item-view .vxe-form--group-content{align-items:unset}.vxe-form-design--widget-form-item-devices{display:flex;flex-direction:column}.vxe-form-design--widget-form-item-layout{display:flex;flex-direction:row}.vxe-form-design--widget-form-item-option{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);cursor:pointer;margin:0 var(--vxe-ui-layout-padding-default);padding:var(--vxe-ui-layout-padding-default);text-align:center;width:50%}.vxe-form-design--widget-form-item-option.is--vertical .vxe-form-design--widget-form-item-option-row{display:flex;flex-direction:column}.vxe-form-design--widget-form-item-option.is--vertical .vxe-form-design--widget-form-item-option-row:first-child:before{background-color:var(--vxe-ui-font-tinge-color);border-radius:var(--vxe-ui-base-border-radius);content:"";display:block;height:1.2em;margin:2px;width:30%}.vxe-form-design--widget-form-item-option.is--vertical .vxe-form-design--widget-form-item-option-row:nth-child(2):before{background-color:var(--vxe-ui-font-tinge-color);border-radius:var(--vxe-ui-base-border-radius);content:"";display:block;height:1.2em;margin:2px;width:100%}.vxe-form-design--widget-form-item-option.is--horizontal .vxe-form-design--widget-form-item-option-row{display:flex;flex-direction:row}.vxe-form-design--widget-form-item-option.is--horizontal .vxe-form-design--widget-form-item-option-row:first-child:before,.vxe-form-design--widget-form-item-option.is--horizontal .vxe-form-design--widget-form-item-option-row:nth-child(2):before{background-color:var(--vxe-ui-font-tinge-color);border-radius:var(--vxe-ui-base-border-radius);content:"";display:block;height:1.2em;margin:2px;width:30%}.vxe-form-design--widget-form-item-option.is--horizontal .vxe-form-design--widget-form-item-option-row:first-child:after,.vxe-form-design--widget-form-item-option.is--horizontal .vxe-form-design--widget-form-item-option-row:nth-child(2):after{background-color:var(--vxe-ui-font-tinge-color);border-radius:var(--vxe-ui-base-border-radius);content:"";display:block;height:1.2em;margin:2px;width:70%}.vxe-form-design--widget-form-item-option:hover{border-color:var(--vxe-ui-font-primary-color)}.vxe-form-design--widget-form-item-option.is--active{border-color:var(--vxe-ui-font-primary-color);color:var(--vxe-ui-font-primary-color)}.vxe-form-design--widget-form-item-option.is--active .vxe-form-design--widget-form-item-option-row:first-child:after,.vxe-form-design--widget-form-item-option.is--active .vxe-form-design--widget-form-item-option-row:first-child:before,.vxe-form-design--widget-form-item-option.is--active .vxe-form-design--widget-form-item-option-row:nth-child(2):after,.vxe-form-design--widget-form-item-option.is--active .vxe-form-design--widget-form-item-option-row:nth-child(2):before{background-color:var(--vxe-ui-font-primary-color)}.vxe-form-design--widget-form-item-option-row{margin-bottom:.2em}.vxe-form-design--widget-form-item-data-source-wrapper{max-height:30vh;min-height:140px;overflow:auto}.vxe-form-design--widget-form-item-data-source-type{margin-bottom:16px}.vxe-form-design--widget-form-item-data-source-option{display:flex;flex-direction:row;padding:var(--vxe-ui-layout-padding-half) 0;position:relative}.vxe-form-design--widget-form-item-data-source-option:before{border:dotted var(--vxe-ui-base-popup-border-color);border-width:0 0 0 1px;content:"";height:100%;left:var(--vxe-ui-layout-padding-half);position:absolute;top:0;width:var(--vxe-ui-layout-padding-default)}.vxe-form-design--widget-form-item-data-source-option:after{border-top:1px dotted var(--vxe-ui-base-popup-border-color);content:"";height:0;left:var(--vxe-ui-layout-padding-half);position:absolute;top:50%;width:var(--vxe-ui-layout-padding-default)}.vxe-form-design--widget-form-item-data-source-option.is--first:before{height:50%;top:50%}.vxe-form-design--widget-form-item-data-source-option.is--last:before{height:50%}.vxe-form-design--widget-form-item-data-source-option .vxe-button{flex-shrink:0}.vxe-form-design--widget-form-item-data-source-option .vxe-form-design--widget-expand-btn{align-items:center;display:flex;flex-direction:row;width:2em}.vxe-form-design--widget-form-item-data-source-option .vxe-form-design--widget-expand-btn i{background-color:var(--vxe-ui-layout-background-color);cursor:pointer;transition:transform .1s ease-in-out;z-index:2}.vxe-form-design--widget-form-item-data-source-sub-option{position:relative}.vxe-form-design--widget-form-item-data-source-sub-option:before{border:dotted var(--vxe-ui-base-popup-border-color);border-width:0 0 0 1px;content:"";height:100%;left:var(--vxe-ui-layout-padding-half);position:absolute;top:0;width:var(--vxe-ui-layout-padding-default)}.vxe-form-design--widget-form-item-data-source-sub-option:last-child:before{display:none}.vxe-form-design--widget-form-item-data-source-sub-option .vxe-form-design--widget-form-item-data-source-option{padding-left:var(--vxe-ui-layout-padding-double)}.vxe-form-design--widget-form-item-data-source-sub-option .vxe-form-design--widget-form-item-data-source-option:first-child:before{height:50%;top:0}.vxe-form-design--widget-form-item-data-source-sub-option .vxe-form-design--widget-form-item-data-source-option:before{height:100%;left:calc(var(--vxe-ui-layout-padding-double) + .5em);top:-50%;width:var(--vxe-ui-layout-padding-default)}.vxe-form-design--widget-form-item-data-source-sub-option .vxe-form-design--widget-form-item-data-source-option:after{left:calc(var(--vxe-ui-layout-padding-double) + .5em)}.vxe-form-design--widget-form-item-data-source-popup{display:flex;flex-direction:column;height:100%;overflow:auto}.vxe-form-design--widget-form-item-data-source-popup>.vxe-textarea{flex-grow:1}.vxe-form-design--widget-form-item-data-source-popup>.vxe-textarea .vxe-textarea--inner{height:100%}.vxe-form-design--widget-form-item-prop-list{margin-bottom:var(--vxe-ui-layout-padding-double);padding:0 var(--vxe-ui-layout-padding-default)}.vxe-form-design--widget-form-item-prop-list:first-child{margin-top:var(--vxe-ui-layout-padding-default)}.vxe-form-design--widget-form-item-prop-list>span{padding:0 .5em}.vxe-form-design--widget-form-item-prop-list>span:first-child{padding:0;padding-right:var(--vxe-ui-layout-padding-default)}.vxe-form-design--widget-form-item-prop-list .vxe-form-design--widget-form-item-prop-unit,.vxe-form-design--widget-form-item-prop-list .vxe-form-design--widget-form-item-prop-width,.vxe-form-design--widget-form-item-prop-list>span:first-child{display:inline-flex;vertical-align:middle}.vxe-form .vxe-form-design--widget-form-item-prop-list>.vxe-form-design--widget-form-item-prop-unit,.vxe-form .vxe-form-design--widget-form-item-prop-list>.vxe-form-design--widget-form-item-prop-width{width:90px}.vxe-list-design--widget-form-item-prop-list{margin-bottom:var(--vxe-ui-layout-padding-double);padding:0 var(--vxe-ui-layout-padding-default)}.vxe-list-design--widget-form-item-prop-list:first-child{margin-top:var(--vxe-ui-layout-padding-default)}.vxe-list-design--widget-form-item-prop-list:last-child{margin-bottom:0}.vxe-list-design--widget-form-item-prop-list>span{padding:0 .5em}.vxe-list-design--widget-form-item-prop-list>span:first-child{padding:0;padding-right:var(--vxe-ui-layout-padding-default)}.vxe-form-design{color:var(--vxe-ui-font-color);display:flex;flex-direction:column;font-family:var(--vxe-ui-font-family);font-size:var(--vxe-ui-font-size-default)}.vxe-form-design.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-form-design.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-form-design.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-form-design--body{display:flex;flex-direction:row;flex-grow:1;overflow:hidden}.vxe-form-design--header{flex-shrink:0;padding:0 var(--vxe-ui-layout-padding-default)}.vxe-form-design--header-wrapper{align-items:center;border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);display:flex;flex-direction:row;min-height:3em;width:100%}.vxe-form-design--header-left,.vxe-form-design--header-right{flex-shrink:0}.vxe-form-design--header-middle{flex-grow:1}.vxe-form-design--header-right{align-items:center;display:flex;flex-direction:row}.vxe-form-design--header-right .vxe-form-design--header-extra,.vxe-form-design--header-right .vxe-form-design--header-setting{flex-shrink:0}.vxe-form-design--layout-style{display:flex;flex-direction:row;height:100%;overflow:hidden}.vxe-form-design--layout-style-preview{flex-grow:1;overflow:hidden;padding-right:var(--vxe-ui-layout-padding-default)}.vxe-form-design--layout-style-preview>.vxe-form-view{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);height:100%;overflow:auto;width:100%}.vxe-form-design--layout-style-preview.is--mobile>.vxe-form-view{margin:0 auto;width:400px}.vxe-form-design--layout-style-preview .vxe-form-design--widget-render-form-item.widget-subtable>.vxe-form--item-content:after{display:none}.vxe-form-design--layout-style-preview .vxe-form-design--widget-render-form-item.widget-subtable .vxe-body--column .vxe-cell:after{content:"";height:100%;left:0;position:absolute;top:0;width:100%;z-index:3}.vxe-form-design--layout-style-preview .vxe-form-design--widget-render-form-item>.vxe-form--item-content:after{content:"";height:100%;left:0;position:absolute;top:0;width:100%;z-index:1}.vxe-form-design--layout-style-setting{background-color:var(--vxe-ui-layout-background-color);border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);flex-shrink:0;overflow:auto;width:300px;z-index:1}.vxe-form-design--widget{flex-shrink:0;overflow:auto;width:280px}.vxe-form-design--setting,.vxe-form-design--widget{border-radius:var(--vxe-ui-base-border-radius);padding:var(--vxe-ui-layout-padding-default)}.vxe-form-design--setting{flex-shrink:0;overflow:auto;width:300px}.vxe-form-design--preview{flex-grow:1;overflow:auto;padding:var(--vxe-ui-layout-padding-default) var(--vxe-ui-layout-padding-half);-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-form-design--preview-wrapper{background-color:var(--vxe-ui-layout-background-color);border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);height:100%;overflow:auto;width:100%}.vxe-form-design--preview-place-widget{height:1em}.vxe-form-design--widget-list{display:flex;flex-direction:row;flex-wrap:wrap}.vxe-form-design--widget-title{font-weight:700;padding:var(--vxe-ui-layout-padding-half) 0 var(--vxe-ui-layout-padding-half) var(--vxe-ui-layout-padding-half)}.vxe-form-design--widget-group{background-color:var(--vxe-ui-layout-background-color);border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);margin-bottom:var(--vxe-ui-layout-padding-default);padding:var(--vxe-ui-layout-padding-default)}.vxe-form-design--widget-item{padding:var(--vxe-ui-layout-padding-half);width:50%}.vxe-form-design--widget-box{background-color:var(--vxe-ui-layout-background-color);border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);cursor:grabbing;font-size:var(--vxe-ui-form-design-widget-item-font-size);height:32px;line-height:32px;overflow:hidden;padding:0 var(--vxe-ui-layout-padding-half);position:relative;text-overflow:ellipsis;-webkit-user-select:none;-moz-user-select:none;user-select:none;white-space:nowrap}.vxe-form-design--widget-box:hover{background-color:var(--vxe-ui-base-active-background-color);border-color:var(--vxe-ui-font-primary-lighten-color)}.vxe-form-design--widget-box:hover .vxe-form-design--widget-item-add{display:block}.vxe-form-design--widget-item-icon{padding:0 .2em}.vxe-form-design--widget-item-name{padding-left:var(--vxe-ui-layout-padding-half)}.vxe-form-design--widget-item-add{cursor:pointer;display:none;height:100%;position:absolute;right:var(--vxe-ui-layout-padding-default);top:0;width:1em}.vxe-form-design--widget-item-add:hover{color:var(--vxe-ui-font-primary-color)}.vxe-form-design--preview-list{width:100%}.vxe-form-design--preview-list-move{transition:transform .35s ease-in-out}.vxe-form-design--preview-item{border:1px solid transparent;cursor:grabbing;display:block;padding:var(--vxe-ui-layout-padding-default) var(--vxe-ui-layout-padding-double);position:relative}.vxe-form-design--preview-item:after{content:"";height:100%;left:0;position:absolute;top:0;width:100%;z-index:1}.vxe-form-design--preview-item:hover{background-color:var(--vxe-ui-form-design-widget-hover-background-color)}.vxe-form-design--preview-item.is--active{background-color:var(--vxe-ui-base-active-background-color);border:1px dashed var(--vxe-ui-font-primary-color)}.vxe-form-design--preview-item.is--drag,.vxe-form-design--preview-item.is--sort{background-color:var(--vxe-ui-base-drag-background-color)}.vxe-form-design--preview-item-view{width:100%}.vxe-form-design--preview-item-operate{position:absolute;right:var(--vxe-ui-layout-padding-default);top:calc(var(--vxe-ui-layout-padding-default)*-1);z-index:3}.vxe-form-design--setting-form{background-color:var(--vxe-ui-layout-background-color);border:1px solid var(--vxe-ui-input-border-color);height:100%}.vxe-form-design--setting-form-tabs{height:100%}.vxe-form-design .vxe-form--item.vxe-form-design--widget-render-form-item{padding:0}.vxe-form-design .vxe-form--item-inner{height:100%}.vxe-form-design .vxe-form--item-title-content{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vxe-form-view{background-color:var(--vxe-ui-layout-background-color)}.vxe-icon-title:before{content:"\\e6e7"}@font-face{font-family:vxeiconfont;src:url(data:application/x-font-woff2;charset=utf-8;base64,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) format("woff2"),url(data:font/woff;base64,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) format("woff"),url(data:font/ttf;base64,AAEAAAALAIAAAwAwR1NVQiCLJXoAAAE4AAAAVE9TLzI8FVVtAAABjAAAAGBjbWFw6ZFsXQAABYQAABEIZ2x5Zm7aTlMAABhcAACgRGhlYWQrFuqnAAAA4AAAADZoaGVhCOIFvAAAALwAAAAkaG10eJpEAAAAAAHsAAADmGxvY2E0nwtkAAAWjAAAAc5tYXhwAgEBLwAAARgAAAAgbmFtZRUOHzAAALigAAACi3Bvc3R3ovx2AAC7LAAAC7IAAQAAA4D/gABcBVUAAAAABQQAAQAAAAAAAAAAAAAAAAAAAOYAAQAAAAEAANEJ495fDzz1AAsEAAAAAADjedNVAAAAAON501UAAP+iBQQDXgAAAAgAAgAAAAAAAAABAAAA5gEjABEAAAAAAAIAAAAKAAoAAAD/AAAAAAAAAAEAAAAKADAAPgACREZMVAAObGF0bgAaAAQAAAAAAAAAAQAAAAQAAAAAAAAAAQAAAAFsaWdhAAgAAAABAAAAAQAEAAQAAAABAAgAAQAGAAAAAQAAAAQEAwGQAAUAAAKJAswAAACPAokCzAAAAesAMgEIAAACAAUDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFBmRWQAwOYA8poDgP+AAAAD3ACAAAAAAQAAAAAAAAAAAAAAAAACBAAAAAQBAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABEAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABE4AAAROAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAwAABAAAAAQAAAAFVQAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQNAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAEAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAEAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAAAAAFAAAAAwAAACwAAAAEAAAGPAABAAAAAAU2AAMAAQAAACwAAwAKAAAGPAAEBQoAAADMAIAABgBM5hDmE+YY5hrmH+Yn5ivmLeYy5jTmOuY/5kLmR+ZO5lPmW+Zd5mjma+Zu5njmeuaI5o3mkOaV5pfmmuaf5qHmpeay5rbmvOa+5sjmyubR5tXm2ebn5unnDucQ5yfnLuc550HnRudJ51vnYedj523neOeD54XnkOeb56TnqOey57/nxOfG58nn0+fV593n5Of06AHoD+gn6EjoVOhp6G/ofuiF6IrouOjE6Mno2ejy6QTpIOks6T7puuoT6krqmesa66DsE+x676/ymv//AADmAOYS5hbmGuYf5ifmKuYt5i/mNOY25j/mQeZF5k3mU+ZY5l3mZOZr5m7mduZ65nzmi+aQ5pXml+aa5p3moeal5rHmtua55r7myObK5tHm1ObZ5ubm6ecL5xDnJ+cu5zjnQedD50nnW+dh52Pnbed454LnheeQ55PnpOeo57Lnt+fD58bnyefR59Xn3Ofk5/PoAOgP6CboSOhL6Gfob+h+6IXoiui46MToyOjZ6Ozo/+kg6SzpPum56hPqSuqZ6xrroOwT7Hrvr/KP//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAzADsAO4A8gDyAPIA8gD0APQA+gD6AQIBAgEEAQgBCgEKARABEAEYARgBGAEcARwBNAE4ATgBOAE4ATgBPAE8ATwBPgE+AUQBRAFEAUQBRAFGAUYBSAFIAU4BTgFOAU4BUAFQAVYBVgFWAVYBVgFWAVYBWAFYAVgBaAFoAWgBaAF4AXoBegF6AX4BfgGAAYABggGEAYQBhgGGAZgBnAGcAZwBnAGcAZwBnAGeAZ4BqgG0AbQBtAG0AbYBtgG2AbYBtgG2AbYBtgG2AAAAzQCAALQAfgBsAFcATwA3ADwAJQA1AC0AaAAsAC8ADQAiAFgA4QBhAKgAZgB9AFMACgAqAMcAggAcAFQAGwADAMsAqQCqACEABQB/AMkAUQAXAMUAWQBiADkAGABxAAEAKwAjAB4A4gDcAN0A3gAdAAQAFQCDALsA3wAwAEgAqwB3AOMA2wByAHMAvAB8AD8AIAALAEcACADgAEQAPgDGAC4AZQBSAMgAogCjAJ0A1QApABIApAAUAMwAEwARAGsArgBLAKUAiQDEAMoACQAnAIEAuQBtALoAeQBQAGMApwA6AHQA0gDWANcA2ADZAHoAHwAyAOQAOwBJAM4AGQDPAEAAigCLAK0AjACNAI4AjwCQAJEAJgCSANoAWgBbAGQAXABdAF4AXwBgAEMAagA9AHUA5QBuAG8AAgCfAGcAMQBKALEAsgCgAKEAJACEAEYA0ACTAJQAlQC9AJYAlwCYAJ4AmQCaAHYAQQDRAEUAmwAHACgArAB4AFUAVgCcANMAhQCGAIcAiAC1ALYA1ABCALgArwAzALAAtwCmADQAvgC/AHAAaQBMABYAewAaALMATQBOAMAAwQDCAMMAOAA2AA4ADwAQAAwABgAAAQYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAKzAAAAAAAAADlAADmAAAA5gAAAADNAADmAQAA5gEAAACAAADmAgAA5gIAAAC0AADmAwAA5gMAAAB+AADmBAAA5gQAAABsAADmBQAA5gUAAABXAADmBgAA5gYAAABPAADmBwAA5gcAAAA3AADmCAAA5ggAAAA8AADmCQAA5gkAAAAlAADmCgAA5goAAAA1AADmCwAA5gsAAAAtAADmDAAA5gwAAABoAADmDQAA5g0AAAAsAADmDgAA5g4AAAAvAADmDwAA5g8AAAANAADmEAAA5hAAAAAiAADmEgAA5hIAAABYAADmEwAA5hMAAADhAADmFgAA5hYAAABhAADmFwAA5hcAAACoAADmGAAA5hgAAABmAADmGgAA5hoAAAB9AADmHwAA5h8AAABTAADmJwAA5icAAAAKAADmKgAA5ioAAAAqAADmKwAA5isAAADHAADmLQAA5i0AAACCAADmLwAA5i8AAAAcAADmMAAA5jAAAABUAADmMQAA5jEAAAAbAADmMgAA5jIAAAADAADmNAAA5jQAAADLAADmNgAA5jYAAACpAADmNwAA5jcAAACqAADmOAAA5jgAAAAhAADmOQAA5jkAAAAFAADmOgAA5joAAAB/AADmPwAA5j8AAADJAADmQQAA5kEAAABRAADmQgAA5kIAAAAXAADmRQAA5kUAAADFAADmRgAA5kYAAABZAADmRwAA5kcAAABiAADmTQAA5k0AAAA5AADmTgAA5k4AAAAYAADmUwAA5lMAAABxAADmWAAA5lgAAAABAADmWQAA5lkAAAArAADmWgAA5loAAAAjAADmWwAA5lsAAAAeAADmXQAA5l0AAADiAADmZAAA5mQAAADcAADmZQAA5mUAAADdAADmZgAA5mYAAADeAADmZwAA5mcAAAAdAADmaAAA5mgAAAAEAADmawAA5msAAAAVAADmbgAA5m4AAACDAADmdgAA5nYAAAC7AADmdwAA5ncAAADfAADmeAAA5ngAAAAwAADmegAA5noAAABIAADmfAAA5nwAAACrAADmfQAA5n0AAAB3AADmfgAA5n4AAADjAADmfwAA5n8AAADbAADmgAAA5oAAAAByAADmgQAA5oEAAABzAADmggAA5oIAAAC8AADmgwAA5oMAAAB8AADmhAAA5oQAAAA/AADmhQAA5oUAAAAgAADmhgAA5oYAAAALAADmhwAA5ocAAABHAADmiAAA5ogAAAAIAADmiwAA5osAAADgAADmjAAA5owAAABEAADmjQAA5o0AAAA+AADmkAAA5pAAAADGAADmlQAA5pUAAAAuAADmlwAA5pcAAABlAADmmgAA5poAAABSAADmnQAA5p0AAADIAADmngAA5p4AAACiAADmnwAA5p8AAACjAADmoQAA5qEAAACdAADmpQAA5qUAAADVAADmsQAA5rEAAAApAADmsgAA5rIAAAASAADmtgAA5rYAAACkAADmuQAA5rkAAAAUAADmugAA5roAAADMAADmuwAA5rsAAAATAADmvAAA5rwAAAARAADmvgAA5r4AAABrAADmyAAA5sgAAACuAADmygAA5soAAABLAADm0QAA5tEAAAClAADm1AAA5tQAAACJAADm1QAA5tUAAADEAADm2QAA5tkAAADKAADm5gAA5uYAAAAJAADm5wAA5ucAAAAnAADm6QAA5ukAAACBAADnCwAA5wsAAAC5AADnDAAA5wwAAABtAADnDQAA5w0AAAC6AADnDgAA5w4AAAB5AADnEAAA5xAAAABQAADnJwAA5ycAAABjAADnLgAA5y4AAACnAADnOAAA5zgAAAA6AADnOQAA5zkAAAB0AADnQQAA50EAAADSAADnQwAA50MAAADWAADnRAAA50QAAADXAADnRQAA50UAAADYAADnRgAA50YAAADZAADnSQAA50kAAAB6AADnWwAA51sAAAAfAADnYQAA52EAAAAyAADnYwAA52MAAADkAADnbQAA520AAAA7AADneAAA53gAAABJAADnggAA54IAAADOAADngwAA54MAAAAZAADnhQAA54UAAADPAADnkAAA55AAAABAAADnkwAA55MAAACKAADnlAAA55QAAACLAADnlQAA55UAAACtAADnlgAA55YAAACMAADnlwAA55cAAACNAADnmAAA55gAAACOAADnmQAA55kAAACPAADnmgAA55oAAACQAADnmwAA55sAAACRAADnpAAA56QAAAAmAADnqAAA56gAAACSAADnsgAA57IAAADaAADntwAA57cAAABaAADnuAAA57gAAABbAADnuQAA57kAAABkAADnugAA57oAAABcAADnuwAA57sAAABdAADnvAAA57wAAABeAADnvQAA570AAABfAADnvgAA574AAABgAADnvwAA578AAABDAADnwwAA58MAAABqAADnxAAA58QAAAA9AADnxgAA58YAAAB1AADnyQAA58kAAADlAADn0QAA59EAAABuAADn0gAA59IAAABvAADn0wAA59MAAAACAADn1QAA59UAAACfAADn3AAA59wAAABnAADn3QAA590AAAAxAADn5AAA5+QAAABKAADn8wAA5/MAAACxAADn9AAA5/QAAACyAADoAAAA6AAAAACgAADoAQAA6AEAAAChAADoDwAA6A8AAAAkAADoJgAA6CYAAACEAADoJwAA6CcAAABGAADoSAAA6EgAAADQAADoSwAA6EsAAACTAADoTAAA6EwAAACUAADoTQAA6E0AAACVAADoTgAA6E4AAAC9AADoTwAA6E8AAACWAADoUAAA6FAAAACXAADoUQAA6FEAAACYAADoUgAA6FIAAACeAADoUwAA6FMAAACZAADoVAAA6FQAAACaAADoZwAA6GcAAAB2AADoaAAA6GgAAABBAADoaQAA6GkAAADRAADobwAA6G8AAABFAADofgAA6H4AAACbAADohQAA6IUAAAAHAADoigAA6IoAAAAoAADouAAA6LgAAACsAADoxAAA6MQAAAB4AADoyAAA6MgAAABVAADoyQAA6MkAAABWAADo2QAA6NkAAACcAADo7AAA6OwAAADTAADo7QAA6O0AAACFAADo7gAA6O4AAACGAADo7wAA6O8AAACHAADo8AAA6PAAAACIAADo8QAA6PEAAAC1AADo8gAA6PIAAAC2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YQByAHYAeABlAGkAYwBvAG4AZgBvAG4AdAB2AHgAZQBpAGMAbwBuAGYAbwBuAHQAVgBlAHIAcwBpAG8AbgAgADEALgAwAHYAeABlAGkAYwBvAG4AZgBvAG4AdABHAGUAbgBlAHIAYQB0AGUAZAAgAGIAeQAgAHMAdgBnADIAdAB0AGYAIABmAHIAbwBtACAARgBvAG4AdABlAGwAbABvACAAcAByAG8AagBlAGMAdAAuAGgAdAB0AHAAOgAvAC8AZgBvAG4AdABlAGwAbABvAC4AYwBvAG0AAAIAAAAAAAAACgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA5gECAQMBBAEFAQYBBwEIAQkBCgELAQwBDQEOAQ8BEAERARIBEwEUARUBFgEXARgBGQEaARsBHAEdAR4BHwEgASEBIgEjASQBJQEmAScBKAEpASoBKwEsAS0BLgEvATABMQEyATMBNAE1ATYBNwE4ATkBOgE7ATwBPQE+AT8BQAFBAUIBQwFEAUUBRgFHAUgBSQFKAUsBTAFNAU4BTwFQAVEBUgFTAVQBVQFWAVcBWAFZAVoBWwFcAV0BXgFfAWABYQFiAWMBZAFlAWYBZwFoAWkBagFrAWwBbQFuAW8BcAFxAXIBcwF0AXUBdgF3AXgBeQF6AXsBfAF9AX4BfwGAAYEBggGDAYQBhQGGAYcBiAGJAYoBiwGMAY0BjgGPAZABkQGSAZMBlAGVAZYBlwGYAZkBmgGbAZwBnQGeAZ8BoAGhAaIBowGkAaUBpgGnAagBqQGqAasBrAGtAa4BrwGwAbEBsgGzAbQBtQG2AbcBuAG5AboBuwG8Ab0BvgG/AcABwQHCAcMBxAHFAcYBxwHIAckBygHLAcwBzQHOAc8B0AHRAdIB0wHUAdUB1gHXAdgB2QHaAdsB3AHdAd4B3wHgAeEB4gHjAeQB5QHmAecAB25vLWRyb3AJcmljaC10ZXh0BnNsaWRlcgVlbXB0eRFub3RpY2UtcmlnaHQtZmlsbBBub3RpY2UtbGVmdC1maWxsC2dpdGh1Yi1maWxsCmdpdGVlLWZpbGwPbGFuZ3VhZ2Utc3dpdGNoCGNhcm91c2VsC21lbnUtdW5mb2xkCW1lbnUtZm9sZAxhcnJvd3MtcmlnaHQLYXJyb3dzLWxlZnQJYXJyb3dzLXVwC2Fycm93cy1kb3duB2FkZC1zdWILdHJlZS1zZWxlY3QKYWxpZ24tbGVmdAthbGlnbi1yaWdodANybWIDdXNkB3JlY292ZXILZHJhZy1oYW5kbGULcHJpbnQtYmF0Y2gIcGN0LWZ1bGwMcm90YXRlLXJpZ2h0C3JvdGF0ZS1sZWZ0D3NlYXJjaC16b29tLW91dAdwY3QtMS0xDXJhZGlvLWNoZWNrZWQQY2hlY2tib3gtY2hlY2tlZAZtb2JpbGUMYWxpZ24tY2VudGVyAnBjBmxheW91dAxjbGljay1idXR0b24Gc2VsZWN0CHRleHRhcmVhBGZpbGUJc2lnbmF0dXJlBWlucHV0BHRleHQGc3dpdGNoCGFkZC11c2VyB3Jvdy1jb2wEdGFicwhzdWJ0YWJsZQlhZGQtdXNlcnMGbnVtYmVyEGFzc29jaWF0aW9uLWZvcm0Ec29ydAlzb3J0LWRlc2MIc29ydC1hc2MIZW5kLXBhZ2UJaG9tZS1wYWdlBHRpbWUIZmVlZGJhY2sJbGlnaHRuaW5nBmNsb3VkeQpoZWF2eS1yYWluBG1vb24Fc3VubnkIbG9jYXRpb24NbG9jYXRpb24tZmlsbA9taWNyb3Bob25lLWZpbGwKbWljcm9waG9uZQVzaGFyZQpzaGFyZS1maWxsBGZsYWcJZmxhZy1maWxsCHBsYXRmb3JtCmdvb2RzLWZpbGwFZ29vZHMMZnVubmVsLWNsZWFyCGVudmVsb3BlEmVudmVsb3BlLW9wZW4tZmlsbA1lbnZlbG9wZS1vcGVuDWVudmVsb3BlLWZpbGwMbWVzc2FnZS1maWxsBGNoYXQJY2hhdC1maWxsBHNlbmQJc2VuZC1maWxsBHVzZXIJdXNlci1maWxsBndlY2hhdAZhbGlwYXkJaW5kaWNhdG9yCmZpbGUtZXhjZWwIZmlsZS1wZGYKZmlsZS1pbWFnZQ1maWxlLW1hcmtkb3duCGZpbGUtcHB0CWZpbGUtd29yZAhmaWxlLXppcAhmaWxlLXR4dAdyZWZyZXNoEmNoZWNrYm94LXVuY2hlY2tlZAtpbmZvcm1hdGlvbhBpbmZvLWNpcmNsZS1maWxsC2luZm8tY2lyY2xlC2NoYXJ0LXJhZGFyC2NoYXJ0LWJhci14BnJlcGVhdAp2b2ljZS1maWxsBXZvaWNlC2Zsb3ctYnJhbmNoB2NvbW1lbnQGZm9sZGVyC2ZvbGRlci1vcGVuB3BpY3R1cmUMcGljdHVyZS1maWxsBGJlbGwJYmVsbC1maWxsBHVuZG8EaG9tZQlob21lLWZpbGwVY2hlY2tib3gtY2hlY2tlZC1maWxsG2NoZWNrYm94LWluZGV0ZXJtaW5hdGUtZmlsbApmdWxsc2NyZWVuCG1pbmltaXplBXByaW50BnVwbG9hZAhkb3dubG9hZAxjbG91ZC11cGxvYWQOY2xvdWQtZG93bmxvYWQHc3Bpbm5lcgVjbG9zZQ1jdXN0b20tY29sdW1uBGVkaXQHem9vbS1pbgpjYXJldC1kb3duCGNhcmV0LXVwC2NhcmV0LXJpZ2h0CmNhcmV0LWxlZnQTc3F1YXJlLWNoZWNrZWQtZmlsbAxzcXVhcmUtY2xvc2ULc3F1YXJlLWRvd24Lc3F1YXJlLWxlZnQSc3F1YXJlLWNhcmV0LXJpZ2h0DHNxdWFyZS1taW51cwtzcXVhcmUtcGx1cwxzcXVhcmUtcmlnaHQJc3F1YXJlLXVwDnNxdWFyZS1jaGVja2VkEHNxdWFyZS1kb3duLWZpbGwRc3F1YXJlLW1pbnVzLWZpbGwRc3F1YXJlLWNsb3NlLWZpbGwQc3F1YXJlLWxlZnQtZmlsbBdzcXVhcmUtY2FyZXQtcmlnaHQtZmlsbA5zcXVhcmUtdXAtZmlsbBFzcXVhcmUtcmlnaHQtZmlsbBBzcXVhcmUtcGx1cy1maWxsEnNxdWFyZS1wbHVzLXNxdWFyZQtzcXVhcmUtZmlsbA1zcXVhcmUtc3F1YXJlD3NvcnQtYWxwaGEtZGVzYw5zb3J0LWFscGhhLWFzYxBzb3J0LW51bWVyaWMtYXNjEXNvcnQtbnVtZXJpYy1kZXNjCXN0YXItZmlsbARzdGFyCXN0YXItaGFsZglsb2NrLWZpbGwLdW5sb2NrLWZpbGwIcXVlc3Rpb24LZXhjbGFtYXRpb24KZWxsaXBzaXMtaAplbGxpcHNpcy12BHNhdmUHc2V0dGluZwxzZXR0aW5nLWZpbGwEbGluawljaGFydC1waWUKY2hhcnQtbGluZQRzd2FwCG51bS1saXN0BGNvcHkHY29tcGFueQpzd2FwLXJpZ2h0CXN3YXAtbGVmdAV0YWJsZQttZXJnZS1jZWxscwVwYXN0ZQNjdXQEbG9jawZ1bmxvY2sLY2hhcnQtYmFyLXkPZml4ZWQtbGVmdC1maWxsCmZpeGVkLWxlZnQQZml4ZWQtcmlnaHQtZmlsbAtmaXhlZC1yaWdodAlzd2FwLWRvd24Hc3dhcC11cAZzcXVhcmUFY2hlY2sUcXVlc3Rpb24tY2lyY2xlLWZpbGwRZXJyb3ItY2lyY2xlLWZpbGwGZGVsZXRlA2RvdA5zdWNjZXNzLWNpcmNsZQtkZWxldGUtZmlsbAVtaW51cwhtYXhpbWl6ZQ9xdWVzdGlvbi1jaXJjbGUOd2FybmluZy1jaXJjbGUTd2FybmluZy1jaXJjbGUtZmlsbAhleWUtZmlsbAZzZWFyY2gGZnVubmVsDmV5ZS1maWxsLWNsb3NlDnNlYXJjaC16b29tLWluC2Fycm93LXJpZ2h0CmFycm93LWxlZnQIYXJyb3ctdXAIY2FsZW5kYXIKYXJyb3ctZG93bhB3YXJuaW5nLXRyaWFuZ2xlA2FkZBFhcnJvdy1kb3VibGUtbGVmdBJhcnJvdy1kb3VibGUtcmlnaHQEbWVudRV3YXJuaW5nLXRyaWFuZ2xlLWZpbGwMZXJyb3ItY2lyY2xlCHpvb20tb3V0E3N1Y2Nlc3MtY2lyY2xlLWZpbGwScmFkaW8tY2hlY2tlZC1maWxsD3JhZGlvLXVuY2hlY2tlZAAAAAA=) format("truetype")}[class*=vxe-icon-]{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:vxeiconfont!important;font-size:1.1em;font-style:normal;font-weight:400;line-height:1em}[class*=vxe-icon-].animat,[class*=vxe-icon-].roll{display:inline-block}[class*=vxe-icon-].animat{transition:transform .25s ease-in-out}[class*=vxe-icon-].rotate45{transform:rotate(45deg)}[class*=vxe-icon-].rotate90{transform:rotate(90deg)}[class*=vxe-icon-].rotate180{transform:rotate(180deg)}[class*=vxe-icon-].roll{animation:a 1s linear infinite}[class*=vxe-icon-].theme--primary{color:var(--vxe-ui-font-primary-color)}[class*=vxe-icon-].theme--success{color:var(--vxe-ui-status-success-color)}[class*=vxe-icon-].theme--info{color:var(--vxe-ui-status-info-color)}[class*=vxe-icon-].theme--warning{color:var(--vxe-ui-status-warning-color)}[class*=vxe-icon-].theme--danger{color:var(--vxe-ui-status-danger-color)}[class*=vxe-icon-].theme--error{color:var(--vxe-ui-status-error-color)}.vxe-icon{-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-icon.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-icon.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-icon.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-icon-no-drop:before{content:"\\e658"}.vxe-icon-rich-text:before{content:"\\e7d3"}.vxe-icon-slider:before{content:"\\e632"}.vxe-icon-empty:before{content:"\\e668"}.vxe-icon-notice-right-fill:before{content:"\\e639"}.vxe-icon-notice-left-fill:before{content:"\\f29a"}.vxe-icon-github-fill:before{content:"\\e885"}.vxe-icon-gitee-fill:before{content:"\\e688"}.vxe-icon-language-switch:before{content:"\\e6e6"}.vxe-icon-carousel:before{content:"\\e627"}.vxe-icon-menu-unfold:before{content:"\\e686"}.vxe-icon-menu-fold:before{content:"\\f299"}.vxe-icon-arrows-right:before{content:"\\e60f"}.vxe-icon-arrows-left:before{content:"\\f296"}.vxe-icon-arrows-up:before{content:"\\f297"}.vxe-icon-arrows-down:before{content:"\\f298"}.vxe-icon-add-sub:before{content:"\\e6bc"}.vxe-icon-tree-select:before{content:"\\e6b2"}.vxe-icon-align-left:before{content:"\\e6bb"}.vxe-icon-align-right:before{content:"\\e6b9"}.vxe-icon-rmb:before{content:"\\e66b"}.vxe-icon-usd:before{content:"\\eb1a"}.vxe-icon-recover:before{content:"\\e642"}.vxe-icon-drag-handle:before{content:"\\e64e"}.vxe-icon-print-batch:before{content:"\\e783"}.vxe-icon-pct-full:before{content:"\\ec13"}.vxe-icon-rotate-right:before{content:"\\e631"}.vxe-icon-rotate-left:before{content:"\\e62f"}.vxe-icon-search-zoom-out:before{content:"\\e667"}.vxe-icon-pct-1-1:before{content:"\\e65b"}.vxe-icon-radio-checked:before{content:"\\e75b"}.vxe-icon-checkbox-checked:before{content:"\\e685"}.vxe-icon-mobile:before{content:"\\e638"}.vxe-icon-align-center:before{content:"\\e610"}.vxe-icon-pc:before{content:"\\e65a"}.vxe-icon-layout:before{content:"\\e80f"}.vxe-icon-click-button:before{content:"\\e609"}.vxe-icon-select:before{content:"\\e7a4"}.vxe-icon-textarea:before{content:"\\e6e7"}.vxe-icon-file:before{content:"\\e88a"}.vxe-icon-signature:before{content:"\\e6b1"}.vxe-icon-input:before{content:"\\e62a"}.vxe-icon-text:before{content:"\\e659"}.vxe-icon-switch:before{content:"\\e60d"}.vxe-icon-add-user:before{content:"\\e60b"}.vxe-icon-row-col:before{content:"\\e695"}.vxe-icon-tabs:before{content:"\\e60e"}.vxe-icon-subtable:before{content:"\\e678"}.vxe-icon-add-users:before{content:"\\e7dd"}.vxe-icon-number:before{content:"\\e761"}.vxe-icon-association-form:before{content:"\\e903"}.vxe-icon-sort:before{content:"\\e93e"}.vxe-icon-sort-desc:before{content:"\\e60a"}.vxe-icon-sort-asc:before{content:"\\f295"}.vxe-icon-end-page:before{content:"\\e607"}.vxe-icon-home-page:before{content:"\\f294"}.vxe-icon-time:before{content:"\\e64d"}.vxe-icon-feedback:before{content:"\\e738"}.vxe-icon-lightning:before{content:"\\e76d"}.vxe-icon-cloudy:before{content:"\\e608"}.vxe-icon-heavy-rain:before{content:"\\e7c4"}.vxe-icon-moon:before{content:"\\e68d"}.vxe-icon-sunny:before{content:"\\e684"}.vxe-icon-location:before{content:"\\e790"}.vxe-icon-location-fill:before{content:"\\e868"}.vxe-icon-microphone-fill:before{content:"\\e900"}.vxe-icon-microphone:before{content:"\\e7bf"}.vxe-icon-share:before{content:"\\e68c"}.vxe-icon-share-fill:before{content:"\\e86f"}.vxe-icon-flag:before{content:"\\e827"}.vxe-icon-flag-fill:before{content:"\\e687"}.vxe-icon-platform:before{content:"\\e67a"}.vxe-icon-goods-fill:before{content:"\\e778"}.vxe-icon-goods:before{content:"\\e7e4"}.vxe-icon-funnel-clear:before{content:"\\e6ca"}.vxe-icon-envelope:before{content:"\\ea99"}.vxe-icon-envelope-open-fill:before{content:"\\efaf"}.vxe-icon-envelope-open:before{content:"\\f28f"}.vxe-icon-envelope-fill:before{content:"\\e606"}.vxe-icon-message-fill:before{content:"\\e710"}.vxe-icon-chat:before{content:"\\e641"}.vxe-icon-chat-fill:before{content:"\\e69a"}.vxe-icon-send:before{content:"\\e61f"}.vxe-icon-send-fill:before{content:"\\e630"}.vxe-icon-user:before{content:"\\e8c8"}.vxe-icon-user-fill:before{content:"\\e8c9"}.vxe-icon-wechat:before{content:"\\e605"}.vxe-icon-alipay:before{content:"\\e612"}.vxe-icon-indicator:before{content:"\\e646"}.vxe-icon-file-excel:before{content:"\\e7b7"}.vxe-icon-file-pdf:before{content:"\\e7b8"}.vxe-icon-file-image:before{content:"\\e7ba"}.vxe-icon-file-markdown:before{content:"\\e7bb"}.vxe-icon-file-ppt:before{content:"\\e7bc"}.vxe-icon-file-word:before{content:"\\e7bd"}.vxe-icon-file-zip:before{content:"\\e7be"}.vxe-icon-file-txt:before{content:"\\e616"}.vxe-icon-refresh:before{content:"\\e647"}.vxe-icon-checkbox-unchecked:before{content:"\\e727"}.vxe-icon-information:before{content:"\\e7b9"}.vxe-icon-info-circle-fill:before{content:"\\e697"}.vxe-icon-info-circle:before{content:"\\e618"}.vxe-icon-chart-radar:before{content:"\\e7dc"}.vxe-icon-chart-bar-x:before{content:"\\e60c"}.vxe-icon-repeat:before{content:"\\ea4a"}.vxe-icon-voice-fill:before{content:"\\e7c3"}.vxe-icon-voice:before{content:"\\e6be"}.vxe-icon-flow-branch:before{content:"\\e604"}.vxe-icon-comment:before{content:"\\e70c"}.vxe-icon-folder:before{content:"\\e7d1"}.vxe-icon-folder-open:before{content:"\\e7d2"}.vxe-icon-picture:before{content:"\\ea13"}.vxe-icon-picture-fill:before{content:"\\e653"}.vxe-icon-bell:before{content:"\\e680"}.vxe-icon-bell-fill:before{content:"\\e681"}.vxe-icon-undo:before{content:"\\e739"}.vxe-icon-home:before{content:"\\e7c6"}.vxe-icon-home-fill:before{content:"\\e867"}.vxe-icon-checkbox-checked-fill:before{content:"\\e67d"}.vxe-icon-checkbox-indeterminate-fill:before{content:"\\e8c4"}.vxe-icon-fullscreen:before{content:"\\e70e"}.vxe-icon-minimize:before{content:"\\e749"}.vxe-icon-print:before{content:"\\eba0"}.vxe-icon-upload:before{content:"\\e683"}.vxe-icon-download:before{content:"\\e61a"}.vxe-icon-cloud-upload:before{content:"\\e603"}.vxe-icon-cloud-download:before{content:"\\e63a"}.vxe-icon-spinner:before{content:"\\e601"}.vxe-icon-close:before{content:"\\e6e9"}.vxe-icon-custom-column:before{content:"\\e62d"}.vxe-icon-edit:before{content:"\\e66e"}.vxe-icon-zoom-in:before{content:"\\e826"}.vxe-icon-caret-down:before{content:"\\e8ed"}.vxe-icon-caret-up:before{content:"\\e8ee"}.vxe-icon-caret-right:before{content:"\\e8ef"}.vxe-icon-caret-left:before{content:"\\e8f0"}.vxe-icon-square-checked-fill:before{content:"\\e6d4"}.vxe-icon-square-close:before{content:"\\e793"}.vxe-icon-square-down:before{content:"\\e794"}.vxe-icon-square-left:before{content:"\\e796"}.vxe-icon-square-caret-right:before{content:"\\e797"}.vxe-icon-square-minus:before{content:"\\e798"}.vxe-icon-square-plus:before{content:"\\e799"}.vxe-icon-square-right:before{content:"\\e79a"}.vxe-icon-square-up:before{content:"\\e79b"}.vxe-icon-square-checked:before{content:"\\e7a8"}.vxe-icon-square-down-fill:before{content:"\\e84b"}.vxe-icon-square-minus-fill:before{content:"\\e84c"}.vxe-icon-square-close-fill:before{content:"\\e84d"}.vxe-icon-square-left-fill:before{content:"\\e84f"}.vxe-icon-square-caret-right-fill:before{content:"\\e850"}.vxe-icon-square-up-fill:before{content:"\\e851"}.vxe-icon-square-right-fill:before{content:"\\e853"}.vxe-icon-square-plus-fill:before{content:"\\e854"}.vxe-icon-square-plus-square:before{content:"\\e87e"}.vxe-icon-square-fill:before{content:"\\e8d9"}.vxe-icon-square-square:before{content:"\\e6a1"}.vxe-icon-sort-alpha-desc:before{content:"\\e852"}.vxe-icon-sort-alpha-asc:before{content:"\\e7d5"}.vxe-icon-sort-numeric-asc:before{content:"\\e800"}.vxe-icon-sort-numeric-desc:before{content:"\\e801"}.vxe-icon-star-fill:before{content:"\\e69e"}.vxe-icon-star:before{content:"\\e69f"}.vxe-icon-star-half:before{content:"\\e6b6"}.vxe-icon-lock-fill:before{content:"\\e6d1"}.vxe-icon-unlock-fill:before{content:"\\e92c"}.vxe-icon-question:before{content:"\\e72e"}.vxe-icon-exclamation:before{content:"\\e617"}.vxe-icon-ellipsis-h:before{content:"\\e636"}.vxe-icon-ellipsis-v:before{content:"\\e637"}.vxe-icon-save:before{content:"\\e67c"}.vxe-icon-setting:before{content:"\\e8b8"}.vxe-icon-setting-fill:before{content:"\\e795"}.vxe-icon-link:before{content:"\\e6c8"}.vxe-icon-chart-pie:before{content:"\\e902"}.vxe-icon-chart-line:before{content:"\\e904"}.vxe-icon-swap:before{content:"\\e7f3"}.vxe-icon-num-list:before{content:"\\e7f4"}.vxe-icon-copy:before{content:"\\ec7a"}.vxe-icon-company:before{content:"\\e602"}.vxe-icon-swap-right:before{content:"\\e8f1"}.vxe-icon-swap-left:before{content:"\\e8f2"}.vxe-icon-table:before{content:"\\e920"}.vxe-icon-merge-cells:before{content:"\\e901"}.vxe-icon-paste:before{content:"\\e70b"}.vxe-icon-cut:before{content:"\\e70d"}.vxe-icon-lock:before{content:"\\e676"}.vxe-icon-unlock:before{content:"\\e682"}.vxe-icon-chart-bar-y:before{content:"\\e84e"}.vxe-icon-fixed-left-fill:before{content:"\\e9b9"}.vxe-icon-fixed-left:before{content:"\\e9ba"}.vxe-icon-fixed-right-fill:before{content:"\\f290"}.vxe-icon-fixed-right:before{content:"\\f291"}.vxe-icon-swap-down:before{content:"\\f292"}.vxe-icon-swap-up:before{content:"\\f293"}.vxe-icon-square:before{content:"\\e6d5"}.vxe-icon-check:before{content:"\\e645"}.vxe-icon-question-circle-fill:before{content:"\\e690"}.vxe-icon-error-circle-fill:before{content:"\\e62b"}.vxe-icon-delete:before{content:"\\e69d"}.vxe-icon-dot:before{content:"\\e63f"}.vxe-icon-success-circle:before{content:"\\e6d9"}.vxe-icon-delete-fill:before{content:"\\e634"}.vxe-icon-minus:before{content:"\\e6ba"}.vxe-icon-maximize:before{content:"\\e600"}.vxe-icon-question-circle:before{content:"\\e782"}.vxe-icon-warning-circle:before{content:"\\e785"}.vxe-icon-warning-circle-fill:before{content:"\\e848"}.vxe-icon-eye-fill:before{content:"\\e869"}.vxe-icon-search:before{content:"\\e741"}.vxe-icon-funnel:before{content:"\\e8ec"}.vxe-icon-eye-fill-close:before{content:"\\e8ff"}.vxe-icon-search-zoom-in:before{content:"\\e6a5"}.vxe-icon-arrow-right:before{content:"\\e743"}.vxe-icon-arrow-left:before{content:"\\e744"}.vxe-icon-arrow-up:before{content:"\\e745"}.vxe-icon-calendar:before{content:"\\e746"}.vxe-icon-arrow-down:before{content:"\\e7b2"}.vxe-icon-warning-triangle:before{content:"\\e67f"}.vxe-icon-add:before{content:"\\e664"}.vxe-icon-arrow-double-left:before{content:"\\e665"}.vxe-icon-arrow-double-right:before{content:"\\e666"}.vxe-icon-menu:before{content:"\\e677"}.vxe-icon-warning-triangle-fill:before{content:"\\e68b"}.vxe-icon-error-circle:before{content:"\\e613"}.vxe-icon-zoom-out:before{content:"\\e65d"}.vxe-icon-success-circle-fill:before{content:"\\e67e"}.vxe-icon-radio-checked-fill:before{content:"\\e763"}.vxe-icon-radio-unchecked:before{content:"\\e7c9"}.vxe-ico-picker{background-color:var(--vxe-ui-layout-background-color);border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);color:var(--vxe-ui-font-color);display:inline-block;position:relative;width:100px}.vxe-ico-picker.show--clear:hover .vxe-ico-picker--clear-icon{display:block}.vxe-ico-picker.is--active{border-color:var(--vxe-ui-font-primary-color)}.vxe-ico-picker--inner{display:flex;flex-direction:row;padding:0 .5em;width:100%}.vxe-ico-picker--input{border:0;height:1px;outline:0;position:absolute;width:1px;z-index:-1}.vxe-ico-picker--icon{align-items:center;display:inline-flex;flex-direction:row;flex-grow:1;justify-content:left;padding:0 .5em}.vxe-ico-picker--placeholder{color:var(--vxe-ui-input-placeholder-color);flex-grow:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vxe-ico-picker--suffix{color:var(--vxe-ui-input-placeholder-color);cursor:pointer;display:flex;flex-direction:row;flex-shrink:0}.vxe-ico-picker--suffix .vxe-ico-picker--suffix-icon>i{display:inline-block;transition:transform .2s ease-in-out}.vxe-ico-picker--readonly{color:var(--vxe-ui-font-color);display:inline-flex}.vxe-ico-picker--clear-icon{color:var(--vxe-ui-input-placeholder-color);cursor:pointer;display:none;height:100%;padding-right:.5em}.vxe-ico-picker--clear-icon:hover{color:var(--vxe-ui-font-color)}.vxe-ico-picker--clear-icon:active{color:var(--vxe-ui-font-primary-color)}.vxe-ico-picker--list-wrapper{max-height:22.3em;overflow-x:hidden;overflow-y:auto;padding:var(--vxe-ui-layout-padding-qtr)}.vxe-ico-picker--list{display:flex;flex-direction:row}.vxe-ico-picker--item{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);cursor:pointer;display:flex;flex-direction:column;margin:var(--vxe-ui-layout-padding-half);padding:.2em;width:4.8em}.vxe-ico-picker--item:hover{background-color:var(--vxe-ui-base-hover-background-color)}.vxe-ico-picker--item.is--selected{border-color:var(--vxe-ui-font-primary-color);color:var(--vxe-ui-font-primary-color)}.vxe-ico-picker--item-icon{align-items:center;display:flex;flex-direction:row;flex-grow:1;font-size:1.4em;height:1.5em;justify-content:center}.vxe-ico-picker--item-title{flex-shrink:0;font-size:.9em;line-height:1.3em;overflow:hidden;padding:0 .2em;text-align:center;text-overflow:ellipsis;white-space:nowrap}.vxe-ico-picker--item-icon,.vxe-ico-picker--item-title{width:100%}.vxe-ico-picker--panel-wrapper{background-color:var(--vxe-ui-layout-background-color);border:1px solid var(--vxe-ui-base-popup-border-color);border-radius:var(--vxe-ui-base-border-radius);box-shadow:var(--vxe-ui-base-popup-box-shadow);position:relative}.vxe-ico-picker--panel{color:var(--vxe-ui-font-color);display:none;left:0;padding:4px 0;position:absolute;text-align:left}.vxe-ico-picker--panel:not(.is--transfer){min-width:100%}.vxe-ico-picker--panel.is--transfer{position:fixed}.vxe-ico-picker--panel.ani--leave{backface-visibility:hidden;display:block;opacity:0;transform:scaleY(.5);transform-origin:center top;transition:transform .3s cubic-bezier(.23,1,.32,1),opacity .3s cubic-bezier(.23,1,.32,1)}.vxe-ico-picker--panel.ani--leave[placement=top]{transform-origin:center bottom}.vxe-ico-picker--panel.ani--enter{opacity:1;transform:scaleY(1)}.vxe-ico-picker{height:var(--vxe-ui-input-height-default);line-height:var(--vxe-ui-input-height-default)}.vxe-ico-picker.size--medium{height:var(--vxe-ui-input-height-medium);line-height:var(--vxe-ui-input-height-medium)}.vxe-ico-picker.size--small{height:var(--vxe-ui-input-height-small);line-height:var(--vxe-ui-input-height-small)}.vxe-ico-picker.size--mini{height:var(--vxe-ui-input-height-mini);line-height:var(--vxe-ui-input-height-mini)}.vxe-ico-picker,.vxe-ico-picker--panel{font-size:var(--vxe-ui-font-size-default)}.vxe-ico-picker--panel.size--medium,.vxe-ico-picker.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-ico-picker--panel.size--small,.vxe-ico-picker.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-ico-picker--panel.size--mini,.vxe-ico-picker.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-image-group{display:inline-block}.vxe-image-preview{height:100%;overflow:hidden;position:relative;width:100%}.vxe-image-preview:not(.is--pct11) .vxe-image-preview--img-item{max-height:100%;max-width:100%}.vxe-image-preview:not(.is--move) .vxe-image-preview--img-item{transition:transform .3s ease-in-out}.vxe-image-preview:hover .vxe-image-preview--close-wrapper,.vxe-image-preview:hover .vxe-image-preview--next-btn,.vxe-image-preview:hover .vxe-image-preview--operation-info,.vxe-image-preview:hover .vxe-image-preview--operation-wrapper,.vxe-image-preview:hover .vxe-image-preview--previous-btn{opacity:1}.vxe-image-preview:hover .vxe-image-preview--operation-info{transform:translate(0)}.vxe-image-preview:hover .vxe-image-preview--next-btn,.vxe-image-preview:hover .vxe-image-preview--previous-btn{transform:translateY(-50%)}.vxe-image-preview:hover .vxe-image-preview--next-btn:hover,.vxe-image-preview:hover .vxe-image-preview--previous-btn:hover{color:var(--vxe-ui-font-primary-color);transform:translateY(-50%) scale(1.2)}.vxe-image-preview:hover .vxe-image-preview--next-btn:active,.vxe-image-preview:hover .vxe-image-preview--previous-btn:active{transform:translateY(-50%) scale(.9)}.vxe-image-preview:hover .vxe-image-preview--operation-wrapper{transform:translate(-50%)}.vxe-image-preview:hover .vxe-image-preview--operation-wrapper:hover{transform:translate(-50%) scale(1.1)}.vxe-image-preview--img-list{align-items:center;display:flex;flex-direction:row;height:100%;justify-content:center;width:100%}.vxe-image-preview--img-item{cursor:grabbing;display:none}.vxe-image-preview--img-item.is--active{display:block}.vxe-image-preview--close-btn{border-radius:50%;cursor:pointer;font-size:1.5em;padding:1em;right:0;top:0;transform:scale(1);transition:all .2s ease-in-out;z-index:99}.vxe-image-preview--close-bg{background-color:#000000b3;color:var(--vxe-ui-status-error-color);cursor:pointer;height:10em;position:absolute;right:-12em;top:-7em;transform:rotate(45deg);transition:all .2s ease-in-out;width:30em;z-index:99;z-index:88}.vxe-image-preview--close-wrapper{opacity:0;transition:all .2s ease-in-out}.vxe-image-preview--close-wrapper:hover .vxe-image-preview--close-btn{color:var(--vxe-ui-status-error-color);right:.2em;top:.2em;transform:scale(1.2)}.vxe-image-preview--close-wrapper:hover .vxe-image-preview--close-bg{top:-5em}.vxe-image-preview--close-btn,.vxe-image-preview--next-btn,.vxe-image-preview--operation-info,.vxe-image-preview--operation-wrapper,.vxe-image-preview--previous-btn{position:absolute;z-index:99}.vxe-image-preview--next-btn,.vxe-image-preview--previous-btn{align-items:center;background-color:#000000b3;border-radius:50%;cursor:pointer;display:flex;flex-direction:row;font-size:1.6em;height:2.2em;justify-content:center;line-height:2.2em;opacity:0;top:50%;transition:all .1s ease-in-out;width:2.2em}.vxe-image-preview--previous-btn{left:1vw;transform:translate(-2em,-50%)}.vxe-image-preview--next-btn{right:1vw;transform:translate(2em,-50%)}.vxe-image-preview--operation-info{background-color:#000000b3;border-radius:var(--vxe-ui-base-border-radius);bottom:.2em;font-size:1em;opacity:0;padding:.3em 0;right:.2em;text-align:center;transform:translate(2em,2em);transition:all .2s ease-in-out;width:4.6em}.vxe-image-preview--operation-wrapper{background-color:#000000b3;border-radius:3em;bottom:3vh;display:flex;flex-direction:row;left:50%;opacity:0;padding:0 1.5em;transform:translate(-50%,3em);transition:all .2s ease-in-out}.vxe-image-preview--operation-active-count{align-items:center;display:flex;flex-direction:row;font-size:1.2em;justify-content:center;min-width:2.5em}.vxe-image-preview--operation-active-count .vxe-image-preview--operation-active-current,.vxe-image-preview--operation-active-count .vxe-image-preview--operation-active-total{display:inline-block;height:1.4em}.vxe-image-preview--operation-active-count .vxe-image-preview--operation-active-current{font-size:2em;font-weight:700;line-height:1.2em;min-width:1.4em;padding-right:.1em;text-align:right}.vxe-image-preview--operation-btn{cursor:pointer;font-size:1.6em;padding:.5em;transition:all .1s ease-in-out}.vxe-image-preview--operation-btn:hover{color:var(--vxe-ui-font-primary-color);transform:scale(1.2)}.vxe-image-preview--operation-btn:active{transform:scale(.9)}.vxe-image-preview-popup-wrapper{-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-image-preview-popup-wrapper.vxe-modal--wrapper.type--modal .vxe-modal--box{background-color:#0000001a;border:0;box-shadow:none}.vxe-image-preview-popup-wrapper.vxe-modal--wrapper.type--modal .vxe-modal--content{padding:0}.vxe-input--readonly{color:var(--vxe-ui-font-color);display:inline-flex}.vxe-input--wrapper{flex-grow:1;overflow:hidden}.vxe-input--inner{background-color:inherit;border:0;border-radius:var(--vxe-ui-base-border-radius);box-shadow:none;color:var(--vxe-ui-font-color);display:block;font-family:inherit;font-size:inherit;height:100%;line-height:inherit;margin:0;outline:0;padding:0 .5em;width:100%}.vxe-input{background-color:var(--vxe-ui-layout-background-color)}.vxe-input .vxe-input--inner::-moz-placeholder{color:var(--vxe-ui-input-placeholder-color)}.vxe-input .vxe-input--inner::placeholder{color:var(--vxe-ui-input-placeholder-color)}.vxe-input .vxe-input--inner::-webkit-autofill{background-color:var(--vxe-ui-layout-background-color)}.vxe-input .vxe-input--inner[type=number]{-webkit-appearance:none;appearance:none;-moz-appearance:textfield}.vxe-input .vxe-input--inner[type=number]::-webkit-inner-spin-button,.vxe-input .vxe-input--inner[type=number]::-webkit-outer-spin-button,.vxe-input .vxe-input--inner[type=search],.vxe-input .vxe-input--inner[type=search]::-webkit-search-cancel-button{-webkit-appearance:none;appearance:none}.vxe-input .vxe-input--inner[disabled]{color:var(--vxe-ui-font-disabled-color);cursor:not-allowed}.vxe-input .vxe-input--inner[disabled],.vxe-input.is--disabled{background-color:var(--vxe-ui-input-disabled-background-color)}.vxe-input.is--disabled .vxe-input--clear-icon,.vxe-input.is--disabled .vxe-input--control-icon,.vxe-input.is--disabled .vxe-input--prefix,.vxe-input.is--disabled .vxe-input--suffix{cursor:not-allowed}.vxe-input.is--disabled .vxe-input--prefix,.vxe-input.is--disabled .vxe-input--suffix{background-color:var(--vxe-ui-input-disabled-background-color)}.vxe-input{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);display:inline-flex;flex-direction:row;position:relative;width:180px}.vxe-input.is--active{border:1px solid var(--vxe-ui-font-primary-color)}.vxe-input.show--clear:hover .vxe-input--clear-icon{display:block}.vxe-input--prefix{border-radius:var(--vxe-ui-base-border-radius) 0 0 var(--vxe-ui-base-border-radius)}.vxe-input--suffix{border-radius:0 var(--vxe-ui-base-border-radius) var(--vxe-ui-base-border-radius) 0}.vxe-input--prefix,.vxe-input--suffix{align-items:center;background-color:var(--vxe-ui-layout-background-color);display:flex;flex-direction:row;flex-shrink:0}.vxe-input--prefix-icon{padding-left:.5em}.vxe-input--clear-icon,.vxe-input--control-icon,.vxe-input--suffix-icon{padding-right:.5em}.vxe-input--prefix-icon,.vxe-input--suffix-icon{color:var(--vxe-ui-input-placeholder-color)}.vxe-input--clear-icon,.vxe-input--control-icon{color:var(--vxe-ui-input-placeholder-color);cursor:pointer;height:100%}.vxe-input--clear-icon{display:none}.vxe-input--clear-icon:hover{color:var(--vxe-ui-font-color)}.vxe-input--clear-icon:active{color:var(--vxe-ui-font-primary-color)}.vxe-input--number-btn{align-items:center;display:flex;height:50%;justify-content:center}.vxe-input--number-btn:hover{color:var(--vxe-ui-font-color)}.vxe-input--number-btn:active{color:var(--vxe-ui-font-primary-color)}.vxe-input--number-icon{display:flex;flex-direction:column;height:100%}.vxe-input--number-icon .vxe-input--number-btn.is--disabled{color:var(--vxe-ui-font-disabled-color);cursor:no-drop}.vxe-input--count{background-color:var(--vxe-ui-layout-background-color);color:var(--vxe-ui-input-count-color);flex-shrink:0;padding-right:.6em}.vxe-input--count.is--error{color:var(--vxe-ui-input-count-error-color)}.vxe-input.is--left .vxe-input--inner{text-align:left}.vxe-input.is--center .vxe-input--inner{text-align:center}.vxe-input.is--right .vxe-input--inner{text-align:right}.vxe-input--panel{color:var(--vxe-ui-font-color);display:none;left:0;padding:4px 0;position:absolute;text-align:left}.vxe-input--panel.is--transfer{position:fixed}.vxe-input--panel.ani--leave{backface-visibility:hidden;display:block;opacity:0;transform:scaleY(.5);transform-origin:center top;transform-style:preserve-3d;transition:transform .3s cubic-bezier(.23,1,.32,1),opacity .3s cubic-bezier(.23,1,.32,1)}.vxe-input--panel.ani--leave[placement=top]{transform-origin:center bottom}.vxe-input--panel.ani--enter{opacity:1;transform:scaleY(1)}.vxe-input--panel{pointer-events:none}.vxe-input--panel-layout-wrapper,.vxe-input--panel-wrapper{background-color:var(--vxe-ui-layout-background-color);border:1px solid var(--vxe-ui-base-popup-border-color);border-radius:var(--vxe-ui-base-border-radius);box-shadow:0 0 6px 2px #0000001a;pointer-events:auto}.vxe-input--panel-wrapper{overflow-x:hidden;overflow-y:auto}.vxe-input--panel-layout-wrapper{display:inline-flex;flex-direction:row}.vxe-input--panel.type--date,.vxe-input--panel.type--month,.vxe-input--panel.type--quarter,.vxe-input--panel.type--week,.vxe-input--panel.type--year{-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-input--panel.type--datetime .vxe-input--panel-right-wrapper{border-left:1px solid var(--vxe-ui-input-border-color);display:flex;flex-direction:column}.vxe-input--panel.type--date .vxe-input--date-picker-body th,.vxe-input--panel.type--datetime .vxe-input--date-picker-body th{width:14.28571%}.vxe-input--panel.type--week .vxe-input--date-picker-body table th{width:12%}.vxe-input--panel.type--week .vxe-input--date-picker-body table th:first-child{width:14%}.vxe-input--panel.type--quarter .vxe-input--date-picker-body table th{width:50%}.vxe-input--panel.type--month .vxe-input--date-picker-body td,.vxe-input--panel.type--year .vxe-input--date-picker-body td{width:25%}.vxe-input--time-picker-title{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);flex-grow:1;margin-right:.5em;padding:0 .1em;text-align:center}.vxe-input--time-picker-btn{flex-shrink:0}.vxe-input--date-picker-confirm,.vxe-input--time-picker-confirm{background-color:var(--vxe-ui-font-primary-color);border:1px solid var(--vxe-ui-input-border-color);border-color:var(--vxe-ui-font-primary-color);border-radius:var(--vxe-ui-base-border-radius);color:var(--vxe-ui-input-date-time-confirm-button-color);cursor:pointer;outline:0;padding:0 .5em}.vxe-input--date-picker-confirm:hover,.vxe-input--time-picker-confirm:hover{background-color:var(--vxe-ui-font-primary-lighten-color);border-color:var(--vxe-ui-font-primary-lighten-color)}.vxe-input--date-picker-confirm:active,.vxe-input--time-picker-confirm:active{background-color:var(--vxe-ui-font-primary-darken-color);border-color:var(--vxe-ui-font-primary-darken-color)}.vxe-input--time-picker-header{display:flex;flex-direction:row;flex-shrink:0;position:relative}.vxe-input--date-picker-header{display:flex;flex-direction:row;-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-input--date-picker-header .vxe-input--date-picker-type-wrapper{flex-grow:1}.vxe-input--date-picker-header .vxe-input--date-picker-btn-wrapper{flex-shrink:0;text-align:center}.vxe-input--date-picker-type-wrapper .vxe-input--date-picker-btn,.vxe-input--date-picker-type-wrapper .vxe-input--date-picker-label{display:inline-block}.vxe-input--date-picker-btn-wrapper{display:flex;flex-direction:row}.vxe-input--date-picker-btn,.vxe-input--date-picker-label{align-items:center;background-color:var(--vxe-ui-layout-background-color);display:flex;justify-content:center}.vxe-input--date-picker-btn.is--disabled{color:var(--vxe-ui-font-disabled-color);cursor:no-drop}.vxe-input--date-picker-btn:not(.is--disabled){cursor:pointer}.vxe-input--date-picker-btn:not(.is--disabled):active,.vxe-input--date-picker-btn:not(.is--disabled):hover{background-color:#fff}.vxe-input--date-picker-body{border:1px solid var(--vxe-ui-base-popup-border-color);border-radius:var(--vxe-ui-base-border-radius);-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-input--date-picker-body table{border:0;border-collapse:separate;border-spacing:0;table-layout:fixed;text-align:center;width:100%}.vxe-input--date-picker-body td,.vxe-input--date-picker-body th{font-weight:400}.vxe-input--date-picker-body th{box-shadow:inset 0 -1px 0 0 var(--vxe-ui-base-popup-border-color)}.vxe-input--date-picker-body td.is--next,.vxe-input--date-picker-body td.is--next .vxe-input--date-festival,.vxe-input--date-picker-body td.is--next .vxe-input--date-label,.vxe-input--date-picker-body td.is--prev,.vxe-input--date-picker-body td.is--prev .vxe-input--date-festival,.vxe-input--date-picker-body td.is--prev .vxe-input--date-label{color:var(--vxe-ui-font-disabled-color)}.vxe-input--date-picker-body td.is--now{box-shadow:inset 0 0 0 1px var(--vxe-ui-base-popup-border-color)}.vxe-input--date-picker-body td.is--now:not(.is--selected).is--current,.vxe-input--date-picker-body td.is--now:not(.is--selected).is--current .vxe-input--date-festival,.vxe-input--date-picker-body td.is--now:not(.is--selected).is--current .vxe-input--date-label{color:var(--vxe-ui-font-primary-color)}.vxe-input--date-picker-body td.is--hover{background-color:var(--vxe-ui-input-date-picker-hover-background-color)}.vxe-input--date-picker-body td.is--selected{background-color:var(--vxe-ui-font-primary-color);color:var(--vxe-ui-input-date-picker-selected-color)}.vxe-input--date-picker-body td.is--selected.is--next,.vxe-input--date-picker-body td.is--selected.is--prev{background-color:var(--vxe-ui-font-primary-lighten-color)}.vxe-input--date-picker-body td.is--selected .vxe-input--date-festival,.vxe-input--date-picker-body td.is--selected .vxe-input--date-label{color:var(--vxe-ui-input-date-picker-festival-selected-color)}.vxe-input--date-picker-body td.is--selected .vxe-input--date-label.is-notice:before{background-color:var(--vxe-ui-input-date-picker-notice-selected-background-color)}.vxe-input--date-picker-body td:not(.is--disabled){cursor:pointer}.vxe-input--date-picker-body td.is--disabled{background-color:var(--vxe-ui-input-disabled-background-color);color:var(--vxe-ui-input-disabled-color);cursor:no-drop}.vxe-input--date-picker-body td.is--disabled .vxe-input--date-festival,.vxe-input--date-picker-body td.is--disabled .vxe-input--date-label{color:var(--vxe-ui-input-disabled-color)}.vxe-input--date-week-view th:first-child{box-shadow:inset -1px -1px 0 0 var(--vxe-ui-base-popup-border-color)}.vxe-input--date-week-view td:first-child{box-shadow:inset -1px 0 0 0 var(--vxe-ui-base-popup-border-color)}.vxe-input--date-festival,.vxe-input--date-label{display:block;overflow:hidden}.vxe-input--date-label{position:relative}.vxe-input--date-label.is-notice:before{background-color:var(--vxe-ui-input-date-notice-background-color);border-radius:100%;content:"";height:4px;left:.8em;position:absolute;top:.1em;transform:translate(-50%);width:4px}.vxe-input--date-label--extra{color:var(--vxe-ui-input-date-extra-color);font-size:12px;line-height:12px;position:absolute;right:.1em;top:-.2em;transform:scale(.7)}.vxe-input--date-label--extra.is-important{color:var(--vxe-ui-input-date-extra-important-color)}.vxe-input--date-festival{color:var(--vxe-ui-input-date-festival-color);height:14px;line-height:1;overflow:hidden}.vxe-input--date-festival.is-important{color:var(--vxe-ui-input-date-festival-important-color)}.vxe-input--date-festival--label{display:block;font-size:12px;transform:scale(.8)}.vxe-input--date-festival--overlap{display:block;font-size:12px}.vxe-input--date-festival--overlap.overlap--2{animation:f 6s ease-in-out infinite}.vxe-input--date-festival--overlap.overlap--3{animation:g 9s ease-in-out infinite}.vxe-input--date-festival--overlap>span{display:block;height:14px;transform:scale(.8)}.vxe-input--time-picker-body{border:1px solid var(--vxe-ui-base-popup-border-color);border-radius:var(--vxe-ui-base-border-radius);display:flex;flex-direction:row;flex-grow:1;position:relative;-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-input--time-picker-body>ul{height:100%;margin:0;overflow:hidden;padding:0}.vxe-input--time-picker-body>ul:after,.vxe-input--time-picker-body>ul:before{content:" ";display:block}.vxe-input--time-picker-body>ul:hover{overflow-y:auto}.vxe-input--time-picker-body>ul>li{display:block}.vxe-input--time-picker-body>ul>li:hover{background-color:var(--vxe-ui-input-date-picker-hover-background-color);cursor:pointer}.vxe-input--time-picker-body>ul>li.is--selected{color:var(--vxe-ui-font-primary-color);font-weight:700}.vxe-input--time-picker-body .vxe-input--time-picker-minute-list,.vxe-input--time-picker-body .vxe-input--time-picker-second-list{border-left:1px solid var(--vxe-ui-base-popup-border-color)}.vxe-input{font-size:var(--vxe-ui-font-size-default);height:var(--vxe-ui-input-height-default);line-height:var(--vxe-ui-input-height-default)}.vxe-input .vxe-input--inner[type=date]::-webkit-inner-spin-button,.vxe-input .vxe-input--inner[type=month]::-webkit-inner-spin-button,.vxe-input .vxe-input--inner[type=week]::-webkit-inner-spin-button{margin-top:6px}.vxe-input .vxe-input--inner[type=date]::-webkit-inner-spin-button,.vxe-input .vxe-input--inner[type=month]::-webkit-inner-spin-button,.vxe-input .vxe-input--inner[type=number]::-webkit-inner-spin-button,.vxe-input .vxe-input--inner[type=week]::-webkit-inner-spin-button{height:24px}.vxe-input.size--medium{font-size:var(--vxe-ui-font-size-medium);height:var(--vxe-ui-input-height-medium);line-height:var(--vxe-ui-input-height-medium)}.vxe-input.size--medium .vxe-input--inner[type=date]::-webkit-inner-spin-button,.vxe-input.size--medium .vxe-input--inner[type=month]::-webkit-inner-spin-button,.vxe-input.size--medium .vxe-input--inner[type=week]::-webkit-inner-spin-button{margin-top:4px}.vxe-input.size--small{font-size:var(--vxe-ui-font-size-small);height:var(--vxe-ui-input-height-small);line-height:var(--vxe-ui-input-height-small)}.vxe-input.size--small .vxe-input--inner[type=date]::-webkit-inner-spin-button,.vxe-input.size--small .vxe-input--inner[type=month]::-webkit-inner-spin-button,.vxe-input.size--small .vxe-input--inner[type=week]::-webkit-inner-spin-button{margin-top:2px}.vxe-input.size--mini{font-size:var(--vxe-ui-font-size-mini);height:var(--vxe-ui-input-height-mini);line-height:var(--vxe-ui-input-height-mini)}.vxe-input.size--mini .vxe-input--inner[type=date]::-webkit-inner-spin-button,.vxe-input.size--mini .vxe-input--inner[type=month]::-webkit-inner-spin-button,.vxe-input.size--mini .vxe-input--inner[type=week]::-webkit-inner-spin-button{margin-top:0}.vxe-input--panel{font-size:var(--vxe-ui-font-size-default)}.vxe-input--panel .vxe-input--panel-wrapper{max-height:380px}.vxe-input--panel.type--date .vxe-input--panel-wrapper,.vxe-input--panel.type--month .vxe-input--panel-wrapper,.vxe-input--panel.type--quarter .vxe-input--panel-wrapper,.vxe-input--panel.type--time .vxe-input--panel-wrapper,.vxe-input--panel.type--week .vxe-input--panel-wrapper,.vxe-input--panel.type--year .vxe-input--panel-wrapper{padding:11px}.vxe-input--panel.type--date .vxe-input--panel-wrapper,.vxe-input--panel.type--month .vxe-input--panel-wrapper,.vxe-input--panel.type--quarter .vxe-input--panel-wrapper,.vxe-input--panel.type--year .vxe-input--panel-wrapper{width:336px}.vxe-input--panel.type--week .vxe-input--panel-wrapper{width:380px}.vxe-input--panel.type--time .vxe-input--panel-wrapper{display:inline-flex;flex-direction:column}.vxe-input--panel.type--datetime .vxe-input--panel-left-wrapper{width:336px}.vxe-input--panel.type--datetime .vxe-input--panel-left-wrapper,.vxe-input--panel.type--datetime .vxe-input--panel-right-wrapper{padding:11px}.vxe-input--panel .vxe-input--date-picker-btn,.vxe-input--panel .vxe-input--date-picker-label,.vxe-input--panel .vxe-input--time-picker-title{height:30px;line-height:30px}.vxe-input--panel .vxe-input--date-picker-btn-wrapper .vxe-input--date-picker-btn{margin-left:8px}.vxe-input--panel .vxe-input--date-picker-btn-wrapper .vxe-input--date-picker-current-btn,.vxe-input--panel .vxe-input--date-picker-btn-wrapper .vxe-input--date-picker-next-btn,.vxe-input--panel .vxe-input--date-picker-btn-wrapper .vxe-input--date-picker-prev-btn{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);width:30px}.vxe-input--panel .vxe-input--date-picker-type-wrapper .vxe-input--date-picker-btn,.vxe-input--panel .vxe-input--date-picker-type-wrapper .vxe-input--date-picker-label{padding:0 9px}.vxe-input--panel .vxe-input--date-picker-header,.vxe-input--panel .vxe-input--time-picker-header{padding-bottom:8px}.vxe-input--panel .vxe-input--date-picker-body table,.vxe-input--panel .vxe-input--time-picker-body{height:calc(var(--vxe-ui-input-date-time-week-row-height-default)*6 + var(--vxe-ui-input-date-title-height-default))}.vxe-input--panel .vxe-input--time-picker-body>ul{width:48px}.vxe-input--panel .vxe-input--time-picker-body>ul:after,.vxe-input--panel .vxe-input--time-picker-body>ul:before{height:120px}.vxe-input--panel .vxe-input--time-picker-body>ul>li{height:26px;padding-left:9px}.vxe-input--panel .vxe-input--time-picker-body .vxe-input--time-picker-minute-list{left:48px}.vxe-input--panel .vxe-input--time-picker-body .vxe-input--time-picker-second-list{left:96px}.vxe-input--panel .vxe-input--date-day-view td,.vxe-input--panel .vxe-input--date-week-view td{height:var(--vxe-ui-input-date-time-week-row-height-default)}.vxe-input--panel .vxe-input--date-quarter-view td{height:var(--vxe-ui-input-date-quarter-row-height-default)}.vxe-input--panel .vxe-input--date-month-view td,.vxe-input--panel .vxe-input--date-year-view td{height:var(--vxe-ui-input-date-month-year-row-height-default)}.vxe-input--panel .vxe-input--date-picker-body th{height:var(--vxe-ui-input-date-title-height-default)}.vxe-input--panel .vxe-input--date-picker-confirm,.vxe-input--panel .vxe-input--time-picker-confirm{height:30px}.vxe-input--panel .vxe-input--date-label{line-height:calc(var(--vxe-ui-font-size-default) + 1px)}.vxe-input--panel.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-input--panel.size--medium .vxe-input--panel-wrapper{max-height:360px}.vxe-input--panel.size--medium.type--date .vxe-input--panel-wrapper,.vxe-input--panel.size--medium.type--month .vxe-input--panel-wrapper,.vxe-input--panel.size--medium.type--quarter .vxe-input--panel-wrapper,.vxe-input--panel.size--medium.type--time .vxe-input--panel-wrapper,.vxe-input--panel.size--medium.type--week .vxe-input--panel-wrapper,.vxe-input--panel.size--medium.type--year .vxe-input--panel-wrapper{padding:10px}.vxe-input--panel.size--medium.type--date .vxe-input--panel-wrapper,.vxe-input--panel.size--medium.type--month .vxe-input--panel-wrapper,.vxe-input--panel.size--medium.type--quarter .vxe-input--panel-wrapper,.vxe-input--panel.size--medium.type--year .vxe-input--panel-wrapper{width:336px}.vxe-input--panel.size--medium.type--week .vxe-input--panel-wrapper{width:380px}.vxe-input--panel.size--medium.type--time .vxe-input--panel-wrapper{display:inline-flex;flex-direction:column}.vxe-input--panel.size--medium.type--datetime .vxe-input--panel-left-wrapper{width:336px}.vxe-input--panel.size--medium.type--datetime .vxe-input--panel-left-wrapper,.vxe-input--panel.size--medium.type--datetime .vxe-input--panel-right-wrapper{padding:10px}.vxe-input--panel.size--medium .vxe-input--date-picker-btn,.vxe-input--panel.size--medium .vxe-input--date-picker-label,.vxe-input--panel.size--medium .vxe-input--time-picker-title{height:29px;line-height:29px}.vxe-input--panel.size--medium .vxe-input--date-picker-btn-wrapper .vxe-input--date-picker-btn{margin-left:7px}.vxe-input--panel.size--medium .vxe-input--date-picker-btn-wrapper .vxe-input--date-picker-current-btn,.vxe-input--panel.size--medium .vxe-input--date-picker-btn-wrapper .vxe-input--date-picker-next-btn,.vxe-input--panel.size--medium .vxe-input--date-picker-btn-wrapper .vxe-input--date-picker-prev-btn{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);width:29px}.vxe-input--panel.size--medium .vxe-input--date-picker-type-wrapper .vxe-input--date-picker-btn,.vxe-input--panel.size--medium .vxe-input--date-picker-type-wrapper .vxe-input--date-picker-label{padding:0 8px}.vxe-input--panel.size--medium .vxe-input--date-picker-header,.vxe-input--panel.size--medium .vxe-input--time-picker-header{padding-bottom:7px}.vxe-input--panel.size--medium .vxe-input--date-picker-body table,.vxe-input--panel.size--medium .vxe-input--time-picker-body{height:calc(var(--vxe-ui-input-date-time-week-row-height-medium)*6 + var(--vxe-ui-input-date-title-height-medium))}.vxe-input--panel.size--medium .vxe-input--time-picker-body>ul{width:48px}.vxe-input--panel.size--medium .vxe-input--time-picker-body>ul:after,.vxe-input--panel.size--medium .vxe-input--time-picker-body>ul:before{height:120px}.vxe-input--panel.size--medium .vxe-input--time-picker-body>ul>li{height:26px;padding-left:8px}.vxe-input--panel.size--medium .vxe-input--time-picker-body .vxe-input--time-picker-minute-list{left:48px}.vxe-input--panel.size--medium .vxe-input--time-picker-body .vxe-input--time-picker-second-list{left:96px}.vxe-input--panel.size--medium .vxe-input--date-day-view td,.vxe-input--panel.size--medium .vxe-input--date-week-view td{height:var(--vxe-ui-input-date-time-week-row-height-medium)}.vxe-input--panel.size--medium .vxe-input--date-quarter-view td{height:var(--vxe-ui-input-date-quarter-row-height-medium)}.vxe-input--panel.size--medium .vxe-input--date-month-view td,.vxe-input--panel.size--medium .vxe-input--date-year-view td{height:var(--vxe-ui-input-date-month-year-row-height-medium)}.vxe-input--panel.size--medium .vxe-input--date-picker-body th{height:var(--vxe-ui-input-date-title-height-medium)}.vxe-input--panel.size--medium .vxe-input--date-picker-confirm,.vxe-input--panel.size--medium .vxe-input--time-picker-confirm{height:29px}.vxe-input--panel.size--medium .vxe-input--date-label{line-height:calc(var(--vxe-ui-font-size-medium) + 1px)}.vxe-input--panel.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-input--panel.size--small .vxe-input--panel-wrapper{max-height:340px}.vxe-input--panel.size--small.type--date .vxe-input--panel-wrapper,.vxe-input--panel.size--small.type--month .vxe-input--panel-wrapper,.vxe-input--panel.size--small.type--quarter .vxe-input--panel-wrapper,.vxe-input--panel.size--small.type--time .vxe-input--panel-wrapper,.vxe-input--panel.size--small.type--week .vxe-input--panel-wrapper,.vxe-input--panel.size--small.type--year .vxe-input--panel-wrapper{padding:9px}.vxe-input--panel.size--small.type--date .vxe-input--panel-wrapper,.vxe-input--panel.size--small.type--month .vxe-input--panel-wrapper,.vxe-input--panel.size--small.type--quarter .vxe-input--panel-wrapper,.vxe-input--panel.size--small.type--year .vxe-input--panel-wrapper{width:312px}.vxe-input--panel.size--small.type--week .vxe-input--panel-wrapper{width:354px}.vxe-input--panel.size--small.type--time .vxe-input--panel-wrapper{display:inline-flex;flex-direction:column}.vxe-input--panel.size--small.type--datetime .vxe-input--panel-left-wrapper{width:312px}.vxe-input--panel.size--small.type--datetime .vxe-input--panel-left-wrapper,.vxe-input--panel.size--small.type--datetime .vxe-input--panel-right-wrapper{padding:9px}.vxe-input--panel.size--small .vxe-input--date-picker-btn,.vxe-input--panel.size--small .vxe-input--date-picker-label,.vxe-input--panel.size--small .vxe-input--time-picker-title{height:28px;line-height:28px}.vxe-input--panel.size--small .vxe-input--date-picker-btn-wrapper .vxe-input--date-picker-btn{margin-left:6px}.vxe-input--panel.size--small .vxe-input--date-picker-btn-wrapper .vxe-input--date-picker-current-btn,.vxe-input--panel.size--small .vxe-input--date-picker-btn-wrapper .vxe-input--date-picker-next-btn,.vxe-input--panel.size--small .vxe-input--date-picker-btn-wrapper .vxe-input--date-picker-prev-btn{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);width:28px}.vxe-input--panel.size--small .vxe-input--date-picker-type-wrapper .vxe-input--date-picker-btn,.vxe-input--panel.size--small .vxe-input--date-picker-type-wrapper .vxe-input--date-picker-label{padding:0 7px}.vxe-input--panel.size--small .vxe-input--date-picker-header,.vxe-input--panel.size--small .vxe-input--time-picker-header{padding-bottom:6px}.vxe-input--panel.size--small .vxe-input--date-picker-body table,.vxe-input--panel.size--small .vxe-input--time-picker-body{height:calc(var(--vxe-ui-input-date-time-week-row-height-small)*6 + var(--vxe-ui-input-date-title-height-small))}.vxe-input--panel.size--small .vxe-input--time-picker-body>ul{width:44px}.vxe-input--panel.size--small .vxe-input--time-picker-body>ul:after,.vxe-input--panel.size--small .vxe-input--time-picker-body>ul:before{height:110px}.vxe-input--panel.size--small .vxe-input--time-picker-body>ul>li{height:26px;padding-left:7px}.vxe-input--panel.size--small .vxe-input--time-picker-body .vxe-input--time-picker-minute-list{left:44px}.vxe-input--panel.size--small .vxe-input--time-picker-body .vxe-input--time-picker-second-list{left:88px}.vxe-input--panel.size--small .vxe-input--date-day-view td,.vxe-input--panel.size--small .vxe-input--date-week-view td{height:var(--vxe-ui-input-date-time-week-row-height-small)}.vxe-input--panel.size--small .vxe-input--date-quarter-view td{height:var(--vxe-ui-input-date-quarter-row-height-small)}.vxe-input--panel.size--small .vxe-input--date-month-view td,.vxe-input--panel.size--small .vxe-input--date-year-view td{height:var(--vxe-ui-input-date-month-year-row-height-small)}.vxe-input--panel.size--small .vxe-input--date-picker-body th{height:var(--vxe-ui-input-date-title-height-small)}.vxe-input--panel.size--small .vxe-input--date-picker-confirm,.vxe-input--panel.size--small .vxe-input--time-picker-confirm{height:28px}.vxe-input--panel.size--small .vxe-input--date-label{line-height:calc(var(--vxe-ui-font-size-small) + 1px)}.vxe-input--panel.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-input--panel.size--mini .vxe-input--panel-wrapper{max-height:320px}.vxe-input--panel.size--mini.type--date .vxe-input--panel-wrapper,.vxe-input--panel.size--mini.type--month .vxe-input--panel-wrapper,.vxe-input--panel.size--mini.type--quarter .vxe-input--panel-wrapper,.vxe-input--panel.size--mini.type--time .vxe-input--panel-wrapper,.vxe-input--panel.size--mini.type--week .vxe-input--panel-wrapper,.vxe-input--panel.size--mini.type--year .vxe-input--panel-wrapper{padding:8px}.vxe-input--panel.size--mini.type--date .vxe-input--panel-wrapper,.vxe-input--panel.size--mini.type--month .vxe-input--panel-wrapper,.vxe-input--panel.size--mini.type--quarter .vxe-input--panel-wrapper,.vxe-input--panel.size--mini.type--year .vxe-input--panel-wrapper{width:288px}.vxe-input--panel.size--mini.type--week .vxe-input--panel-wrapper{width:326px}.vxe-input--panel.size--mini.type--time .vxe-input--panel-wrapper{display:inline-flex;flex-direction:column}.vxe-input--panel.size--mini.type--datetime .vxe-input--panel-left-wrapper{width:288px}.vxe-input--panel.size--mini.type--datetime .vxe-input--panel-left-wrapper,.vxe-input--panel.size--mini.type--datetime .vxe-input--panel-right-wrapper{padding:8px}.vxe-input--panel.size--mini .vxe-input--date-picker-btn,.vxe-input--panel.size--mini .vxe-input--date-picker-label,.vxe-input--panel.size--mini .vxe-input--time-picker-title{height:27px;line-height:27px}.vxe-input--panel.size--mini .vxe-input--date-picker-btn-wrapper .vxe-input--date-picker-btn{margin-left:5px}.vxe-input--panel.size--mini .vxe-input--date-picker-btn-wrapper .vxe-input--date-picker-current-btn,.vxe-input--panel.size--mini .vxe-input--date-picker-btn-wrapper .vxe-input--date-picker-next-btn,.vxe-input--panel.size--mini .vxe-input--date-picker-btn-wrapper .vxe-input--date-picker-prev-btn{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);width:27px}.vxe-input--panel.size--mini .vxe-input--date-picker-type-wrapper .vxe-input--date-picker-btn,.vxe-input--panel.size--mini .vxe-input--date-picker-type-wrapper .vxe-input--date-picker-label{padding:0 6px}.vxe-input--panel.size--mini .vxe-input--date-picker-header,.vxe-input--panel.size--mini .vxe-input--time-picker-header{padding-bottom:5px}.vxe-input--panel.size--mini .vxe-input--date-picker-body table,.vxe-input--panel.size--mini .vxe-input--time-picker-body{height:calc(var(--vxe-ui-input-date-time-week-row-height-mini)*6 + var(--vxe-ui-input-date-title-height-mini))}.vxe-input--panel.size--mini .vxe-input--time-picker-body>ul{width:42px}.vxe-input--panel.size--mini .vxe-input--time-picker-body>ul:after,.vxe-input--panel.size--mini .vxe-input--time-picker-body>ul:before{height:100px}.vxe-input--panel.size--mini .vxe-input--time-picker-body>ul>li{height:26px;padding-left:6px}.vxe-input--panel.size--mini .vxe-input--time-picker-body .vxe-input--time-picker-minute-list{left:42px}.vxe-input--panel.size--mini .vxe-input--time-picker-body .vxe-input--time-picker-second-list{left:84px}.vxe-input--panel.size--mini .vxe-input--date-day-view td,.vxe-input--panel.size--mini .vxe-input--date-week-view td{height:var(--vxe-ui-input-date-time-week-row-height-mini)}.vxe-input--panel.size--mini .vxe-input--date-quarter-view td{height:var(--vxe-ui-input-date-quarter-row-height-mini)}.vxe-input--panel.size--mini .vxe-input--date-month-view td,.vxe-input--panel.size--mini .vxe-input--date-year-view td{height:var(--vxe-ui-input-date-month-year-row-height-mini)}.vxe-input--panel.size--mini .vxe-input--date-picker-body th{height:var(--vxe-ui-input-date-title-height-mini)}.vxe-input--panel.size--mini .vxe-input--date-picker-confirm,.vxe-input--panel.size--mini .vxe-input--time-picker-confirm{height:27px}.vxe-input--panel.size--mini .vxe-input--date-label{line-height:calc(var(--vxe-ui-font-size-mini) + 1px)}.vxe-layout-aside{display:flex;flex-direction:column;flex-shrink:0;overflow:hidden;position:relative;transition:width .3s}.vxe-layout-aside.is--default-width{width:var(--vxe-ui-layout-aside-default-width)}.vxe-layout-aside.is--collapse{width:var(--vxe-ui-layout-aside-collapse-width)}.vxe-layout-aside.is--padding{padding:var(--vxe-ui-layout-padding-default)}.vxe-layout-aside--inner{flex-grow:1;outline:0;overflow-x:hidden;overflow-y:auto}.vxe-layout-body{display:flex;flex-direction:column;flex-grow:1;overflow:hidden;position:relative}.vxe-layout-body.is--padding{padding:var(--vxe-ui-layout-padding-double)}.vxe-layout-body--inner,.vxe-layout-container{flex-grow:1;outline:0;overflow:auto}.vxe-layout-container{background-color:var(--vxe-ui-layout-background-color);color:var(--vxe-ui-font-color);display:flex;flex-direction:row;font-family:var(--vxe-ui-font-family);height:100%}.vxe-layout-container.is--vertical{flex-direction:column}.vxe-layout-footer{background-color:var(--vxe-ui-layout-background-color);flex-shrink:0;outline:0}.vxe-layout-footer.is--fixed{bottom:0;left:0;position:sticky;z-index:9}.vxe-layout-footer.align--center{text-align:center}.vxe-layout-header{background-color:var(--vxe-ui-layout-background-color);flex-shrink:0;outline:0}.vxe-layout-header.is--fixed{left:0;position:sticky;top:0;z-index:9}.vxe-link{text-decoration:none}.vxe-link:not(.is--disabled){color:var(--vxe-ui-font-color);cursor:pointer}.vxe-link:not(.is--disabled):hover{color:var(--vxe-ui-font-primary-color)}.vxe-link.is--underline:not(.is--disabled):hover .vxe-link--content{text-decoration:underline}.vxe-link.theme--primary{color:var(--vxe-ui-font-primary-color)}.vxe-link.theme--primary:not(.is--disabled):focus{color:var(--vxe-ui-font-primary-darken-color)}.vxe-link.theme--primary:not(.is--disabled):hover{color:var(--vxe-ui-font-primary-lighten-color)}.vxe-link.theme--primary.is--disabled{color:var(--vxe-ui-font-primary-disabled-color)}.vxe-link.theme--success{color:var(--vxe-ui-status-success-color)}.vxe-link.theme--success:not(.is--disabled):focus{color:var(--vxe-ui-status-success-darken-color)}.vxe-link.theme--success:not(.is--disabled):hover{color:var(--vxe-ui-status-success-lighten-color)}.vxe-link.theme--success.is--disabled{color:var(--vxe-ui-status-success-disabled-color)}.vxe-link.theme--info{color:var(--vxe-ui-status-info-color)}.vxe-link.theme--info:not(.is--disabled):focus{color:var(--vxe-ui-status-info-darken-color)}.vxe-link.theme--info:not(.is--disabled):hover{color:var(--vxe-ui-status-info-lighten-color)}.vxe-link.theme--info.is--disabled{color:var(--vxe-ui-status-info-disabled-color)}.vxe-link.theme--warning{color:var(--vxe-ui-status-warning-color)}.vxe-link.theme--warning:not(.is--disabled):focus{color:var(--vxe-ui-status-warning-darken-color)}.vxe-link.theme--warning:not(.is--disabled):hover{color:var(--vxe-ui-status-warning-lighten-color)}.vxe-link.theme--warning.is--disabled{color:var(--vxe-ui-status-warning-disabled-color)}.vxe-link.theme--danger{color:var(--vxe-ui-status-danger-color)}.vxe-link.theme--danger:not(.is--disabled):focus{color:var(--vxe-ui-status-danger-darken-color)}.vxe-link.theme--danger:not(.is--disabled):hover{color:var(--vxe-ui-status-danger-lighten-color)}.vxe-link.theme--danger.is--disabled{color:var(--vxe-ui-status-danger-disabled-color)}.vxe-link.theme--error{color:var(--vxe-ui-status-error-color)}.vxe-link.theme--error:not(.is--disabled):focus{color:var(--vxe-ui-status-error-darken-color)}.vxe-link.theme--error:not(.is--disabled):hover{color:var(--vxe-ui-status-error-lighten-color)}.vxe-link.theme--error.is--disabled{color:var(--vxe-ui-status-error-disabled-color)}.vxe-link--content,.vxe-link--icon{padding:0 .1em}.vxe-link.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-link.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-link.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-list-design{color:var(--vxe-ui-font-color);display:flex;flex-direction:column;font-family:var(--vxe-ui-font-family);font-size:var(--vxe-ui-font-size-default);overflow:auto;position:relative}.vxe-list-design.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-list-design.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-list-design.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-list-design--body{display:flex;flex-direction:row;flex-grow:1;overflow:hidden}.vxe-list-design--header{flex-shrink:0;padding:0 var(--vxe-ui-layout-padding-default)}.vxe-list-design--setting{border-radius:var(--vxe-ui-base-border-radius);flex-shrink:0;overflow:auto;padding:var(--vxe-ui-layout-padding-default);width:300px}.vxe-list-design--preview{flex-grow:1;overflow:auto;padding:var(--vxe-ui-layout-padding-default) var(--vxe-ui-layout-padding-half)}.vxe-list-design--preview-wrapper{border-radius:var(--vxe-ui-base-border-radius);overflow:auto;padding:var(--vxe-ui-layout-padding-default) 0;width:100%}.vxe-list-design--preview-wrapper,.vxe-list-design--setting-form{background-color:var(--vxe-ui-layout-background-color);border:1px solid var(--vxe-ui-input-border-color);height:100%}.vxe-list-design--setting-form-tabs{height:100%}.vxe-list-design--preview-title{font-weight:700}.vxe-list-design--preview-search,.vxe-list-design--preview-table,.vxe-list-design--preview-title{padding:var(--vxe-ui-layout-padding-default)}.vxe-form-design--widget-form-item-devices-item{align-items:center;display:flex;flex-direction:row;margin-bottom:var(--vxe-ui-layout-padding-default)}.vxe-form-design--widget-form-item-devices-left{flex-shrink:0;padding:0 var(--vxe-ui-layout-padding-default);width:86px}.vxe-form-design--widget-form-item-devices-select{flex-grow:1}.vxe-form-design--widget-form-item-render-view-item{align-items:center;border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);display:flex;flex-direction:row;height:2.6em;padding:0 var(--vxe-ui-layout-padding-default)}.vxe-list-design--preview-search .vxe-form--item-content:after{content:"";height:100%;left:0;position:absolute;top:0;width:100%;z-index:1}.vxe-list-view{color:var(--vxe-ui-font-color);font-family:var(--vxe-ui-font-family);overflow:auto;position:relative}.vxe-list-view.is--loading .vxe-list-view--body{visibility:hidden}.vxe-list-view--body,.vxe-list-view--grid-wrapper{height:100%;overflow:auto}.vxe-list{color:var(--vxe-ui-font-color);direction:ltr;display:block;font-family:var(--vxe-ui-font-family);padding:0;position:relative}.vxe-list .vxe-list--virtual-wrapper{outline:0;overflow:auto;position:relative}.vxe-list .vxe-list--y-space{float:left;width:0}.vxe-list .vxe-list--body,.vxe-list .vxe-list--virtual-wrapper{border:0;margin:0;outline:0;padding:0}.vxe-list--virtual-wrapper{height:100px}.vxe-loading{background-color:var(--vxe-ui-loading-background-color);color:var(--vxe-ui-loading-color);display:none;height:100%;left:0;position:absolute;top:0;-webkit-user-select:none;-moz-user-select:none;user-select:none;width:100%;z-index:99}.vxe-loading .vxe-loading--spinner:after,.vxe-loading .vxe-loading--spinner:before{background-color:var(--vxe-ui-font-primary-color)}.vxe-loading.theme--primary{color:var(--vxe-ui-font-primary-color)}.vxe-loading.theme--primary,.vxe-loading.theme--primary .vxe-loading--spinner:after,.vxe-loading.theme--primary .vxe-loading--spinner:before{background-color:var(--vxe-ui-font-primary-tinge-color)}.vxe-loading.theme--success{color:var(--vxe-ui-status-success-color)}.vxe-loading.theme--success,.vxe-loading.theme--success .vxe-loading--spinner:after,.vxe-loading.theme--success .vxe-loading--spinner:before{background-color:var(--vxe-ui-status-success-tinge-color)}.vxe-loading.theme--info{color:var(--vxe-ui-status-info-color)}.vxe-loading.theme--info,.vxe-loading.theme--info .vxe-loading--spinner:after,.vxe-loading.theme--info .vxe-loading--spinner:before{background-color:var(--vxe-ui-status-info-tinge-color)}.vxe-loading.theme--warning{color:var(--vxe-ui-status-warning-color)}.vxe-loading.theme--warning,.vxe-loading.theme--warning .vxe-loading--spinner:after,.vxe-loading.theme--warning .vxe-loading--spinner:before{background-color:var(--vxe-ui-status-warning-tinge-color)}.vxe-loading.theme--danger{color:var(--vxe-ui-status-danger-color)}.vxe-loading.theme--danger,.vxe-loading.theme--danger .vxe-loading--spinner:after,.vxe-loading.theme--danger .vxe-loading--spinner:before{background-color:var(--vxe-ui-status-danger-tinge-color)}.vxe-loading.theme--error{color:var(--vxe-ui-status-error-color)}.vxe-loading.theme--error,.vxe-loading.theme--error .vxe-loading--spinner:after,.vxe-loading.theme--error .vxe-loading--spinner:before{background-color:var(--vxe-ui-status-error-tinge-color)}.vxe-loading.is--visible{display:block}.vxe-loading>.vxe-loading--chunk,.vxe-loading>.vxe-loading--wrapper{left:0;position:absolute;text-align:center;top:50%;transform:translateY(-50%);width:100%}.vxe-loading .vxe-loading--default-icon{font-size:1.4em}.vxe-loading .vxe-loading--text{padding:.4em 0}.vxe-loading .vxe-loading--spinner{display:inline-block;height:56px;position:relative;width:56px}.vxe-loading .vxe-loading--spinner:after,.vxe-loading .vxe-loading--spinner:before{animation:c 2s ease-in-out infinite;border-radius:50%;content:"";height:100%;left:0;opacity:.6;position:absolute;top:0;width:100%}.vxe-loading .vxe-loading--spinner:after{animation-delay:-1s}@keyframes c{0%,to{transform:scale(0)}50%{transform:scale(1)}}.size--mini .vxe-loading .vxe-loading--spinner{height:38px;width:38px}.size--small .vxe-loading .vxe-loading--spinner{height:44px;width:44px}.size--medium .vxe-loading .vxe-loading--spinner{height:50px;width:50px}.vxe-menu{position:relative}.vxe-menu.is--collapsed .vxe-menu--item-link-collapse,.vxe-menu.is--collapsed .vxe-menu--item-link-title{display:none}.vxe-menu.is--loading{min-height:4em}.vxe-menu,.vxe-menu--collapse-wrapper{background-color:var(--vxe-ui-layout-background-color);color:var(--vxe-ui-font-color);font-family:var(--vxe-ui-font-family);font-size:var(--vxe-ui-font-size-default)}.vxe-menu--collapse-wrapper{display:none;overflow:auto;position:absolute}.vxe-menu--collapse-wrapper.is--collapsed{display:block;transition:all .25s ease-in-out}.vxe-menu--collapse-wrapper:not(.is--enter) .vxe-menu--item-link-collapse,.vxe-menu--collapse-wrapper:not(.is--enter) .vxe-menu--item-link-title{display:none}.vxe-menu--collapse-wrapper.is--enter{box-shadow:var(--vxe-ui-menu-collapse-wrapper-box-shadow)}.vxe-menu--item-link{align-items:center;color:var(--vxe-ui-font-color);display:flex;flex-direction:row;height:var(--vxe-ui-menu-item-height);text-decoration:none;-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-menu--item-link:hover{background-color:var(--vxe-ui-base-hover-background-color);color:var(--vxe-ui-menu-item-hover-color)}.vxe-menu--item-link,.vxe-menu--item-link-title{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vxe-menu--item-link-icon{flex-shrink:0;text-align:center;width:var(--vxe-ui-menu-icon-width)}.vxe-menu--item-link-title{flex-grow:1;padding-left:.2em}.vxe-menu--item-link-collapse{flex-shrink:0;padding:.5em}.vxe-menu--item-link-collapse i{display:inline-block;transition:transform .25s ease-in-out}.vxe-menu--item-wrapper.vxe-menu--item-level1>.vxe-menu--item-link{padding:0 var(--vxe-ui-layout-padding-double) 0 calc(var(--vxe-ui-layout-padding-double)*1)}.vxe-menu--item-wrapper.vxe-menu--item-level2>.vxe-menu--item-link{padding:0 var(--vxe-ui-layout-padding-double) 0 calc(var(--vxe-ui-layout-padding-double)*2)}.vxe-menu--item-wrapper.vxe-menu--item-level3>.vxe-menu--item-link{padding:0 var(--vxe-ui-layout-padding-double) 0 calc(var(--vxe-ui-layout-padding-double)*3)}.vxe-menu--item-wrapper.vxe-menu--item-level4>.vxe-menu--item-link{padding:0 var(--vxe-ui-layout-padding-double) 0 calc(var(--vxe-ui-layout-padding-double)*4)}.vxe-menu--item-wrapper.vxe-menu--item-level5>.vxe-menu--item-link{padding:0 var(--vxe-ui-layout-padding-double) 0 calc(var(--vxe-ui-layout-padding-double)*5)}.vxe-menu--item-wrapper.vxe-menu--item-level6>.vxe-menu--item-link{padding:0 var(--vxe-ui-layout-padding-double) 0 calc(var(--vxe-ui-layout-padding-double)*6)}.vxe-menu--item-wrapper.vxe-menu--item-level7>.vxe-menu--item-link{padding:0 var(--vxe-ui-layout-padding-double) 0 calc(var(--vxe-ui-layout-padding-double)*7)}.vxe-menu--item-level3{font-size:13px}.vxe-menu--item-group{display:none}.vxe-menu--item-wrapper.is--active>.vxe-menu--item-link{font-weight:700}.vxe-menu--item-wrapper.is--exact-active>.vxe-menu--item-link{background-color:var(--vxe-ui-base-active-background-color);color:var(--vxe-ui-font-primary-color)}.vxe-menu--item-wrapper.is--expand>.vxe-menu--item-group{display:block}html[data-vxe-lock-scroll]{overflow:hidden}html[data-vxe-lock-scroll] body{overflow:hidden;width:var(--vxe-ui-modal-lock-scroll-view-width)}.vxe-modal--box{background-color:var(--vxe-ui-layout-background-color);border:1px solid var(--vxe-ui-base-popup-border-color);border-radius:var(--vxe-ui-base-border-radius);opacity:0;outline:0;pointer-events:auto;text-align:left;visibility:hidden;width:420px}.vxe-modal--box.is--drag{cursor:move}.vxe-modal--box.is--drag .vxe-modal--body:after,.vxe-modal--box.is--drag .vxe-modal--footer:after{content:"";height:100%;left:0;position:absolute;top:0;width:100%}.vxe-modal--box.is--drag .vxe-modal--body,.vxe-modal--box.is--drag .vxe-modal--body .vxe-modal--content{overflow:hidden}.vxe-modal--aside{flex-shrink:0;overflow:auto}.vxe-modal--container{display:flex;flex-direction:column;flex-grow:1;overflow:hidden}.vxe-modal--status-wrapper{align-items:center;display:flex;flex-shrink:0;font-size:1.6em}.vxe-modal--content{flex-grow:1;white-space:pre-line}.vxe-modal--body,.vxe-modal--footer,.vxe-modal--header{position:relative}.vxe-modal--body{display:flex;flex-direction:row;flex-grow:1;outline:0}.vxe-modal--body-left,.vxe-modal--body-right{flex-shrink:0;outline:0;overflow:auto}.vxe-modal--body-default{display:flex;flex-grow:1;outline:0;overflow:auto}.vxe-modal--header{align-items:center;border-radius:var(--vxe-ui-base-border-radius) var(--vxe-ui-base-border-radius) 0 0;display:flex;flex-direction:row;flex-shrink:0;font-size:1.1em;font-weight:700;height:2.8em;-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-modal--header.is--ellipsis .vxe-modal--header-title{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vxe-modal--footer-wrapper{display:flex;flex-direction:row}.vxe-modal--footer-wrapper .vxe-modal--footer-left{flex-grow:1;text-align:left}.vxe-modal--footer-wrapper .vxe-modal--footer-right{flex-shrink:0}.vxe-modal--header-title{flex-grow:1;padding:.8em 0 .8em .6em}.vxe-modal--header-right{display:flex;flex-direction:row;flex-shrink:0;padding:0 .6em 0 0}.vxe-modal--close-btn,.vxe-modal--zoom-btn{align-items:center;cursor:pointer;display:inline-flex;height:1.6em;justify-content:center;margin-left:.5em;width:1.6em}.vxe-modal--close-btn:hover,.vxe-modal--zoom-btn:hover{color:var(--vxe-ui-font-primary-color)}.vxe-modal--footer{flex-shrink:0;padding:.4em 1em .8em;text-align:right}.vxe-modal--resize .sb-resize,.vxe-modal--resize .selb-resize,.vxe-modal--resize .sest-resize,.vxe-modal--resize .st-resize,.vxe-modal--resize .swlb-resize,.vxe-modal--resize .swst-resize,.vxe-modal--resize .wl-resize,.vxe-modal--resize .wr-resize{position:absolute;z-index:100}.vxe-modal--resize .wl-resize,.vxe-modal--resize .wr-resize{cursor:w-resize;height:100%;top:0;width:8px}.vxe-modal--resize .wl-resize{left:-5px}.vxe-modal--resize .wr-resize{right:-5px}.vxe-modal--resize .selb-resize,.vxe-modal--resize .sest-resize,.vxe-modal--resize .swlb-resize,.vxe-modal--resize .swst-resize{height:10px;width:10px;z-index:101}.vxe-modal--resize .sest-resize,.vxe-modal--resize .swst-resize{top:-8px}.vxe-modal--resize .selb-resize,.vxe-modal--resize .swlb-resize{bottom:-8px}.vxe-modal--resize .sest-resize,.vxe-modal--resize .swlb-resize{cursor:sw-resize}.vxe-modal--resize .selb-resize,.vxe-modal--resize .swst-resize{cursor:se-resize}.vxe-modal--resize .swlb-resize,.vxe-modal--resize .swst-resize{left:-8px}.vxe-modal--resize .selb-resize,.vxe-modal--resize .sest-resize{right:-8px}.vxe-modal--resize .sb-resize,.vxe-modal--resize .st-resize{cursor:s-resize;height:8px;left:0;width:100%}.vxe-modal--resize .st-resize{top:-5px}.vxe-modal--resize .sb-resize{bottom:-5px}.vxe-modal--wrapper{color:var(--vxe-ui-font-color);display:none;font-family:var(--vxe-ui-font-family);height:calc(100% + 18px);left:0;line-height:1.5;outline:0;position:fixed;top:0;width:calc(100% + 18px)}.vxe-modal--wrapper.is--active{display:block}.vxe-modal--wrapper.is--visible.is--mask:before{background-color:#00000080}.vxe-modal--wrapper.is--visible .vxe-modal--box{opacity:1;visibility:visible}.vxe-modal--wrapper:not(.lock--view){pointer-events:none}.vxe-modal--wrapper.is--draggable.zoom--minimize .vxe-modal--header-title,.vxe-modal--wrapper.is--draggable.zoom--revert .vxe-modal--header-title{cursor:move}.vxe-modal--wrapper.zoom--maximize>.vxe-modal--box>.vxe-modal--container>.vxe-modal--resize .sb-resize,.vxe-modal--wrapper.zoom--maximize>.vxe-modal--box>.vxe-modal--container>.vxe-modal--resize .selb-resize,.vxe-modal--wrapper.zoom--maximize>.vxe-modal--box>.vxe-modal--container>.vxe-modal--resize .sest-resize,.vxe-modal--wrapper.zoom--maximize>.vxe-modal--box>.vxe-modal--container>.vxe-modal--resize .st-resize,.vxe-modal--wrapper.zoom--maximize>.vxe-modal--box>.vxe-modal--container>.vxe-modal--resize .swlb-resize,.vxe-modal--wrapper.zoom--maximize>.vxe-modal--box>.vxe-modal--container>.vxe-modal--resize .swst-resize,.vxe-modal--wrapper.zoom--maximize>.vxe-modal--box>.vxe-modal--container>.vxe-modal--resize .wl-resize,.vxe-modal--wrapper.zoom--maximize>.vxe-modal--box>.vxe-modal--container>.vxe-modal--resize .wr-resize,.vxe-modal--wrapper.zoom--minimize>.vxe-modal--box>.vxe-modal--container>.vxe-modal--resize .sb-resize,.vxe-modal--wrapper.zoom--minimize>.vxe-modal--box>.vxe-modal--container>.vxe-modal--resize .selb-resize,.vxe-modal--wrapper.zoom--minimize>.vxe-modal--box>.vxe-modal--container>.vxe-modal--resize .sest-resize,.vxe-modal--wrapper.zoom--minimize>.vxe-modal--box>.vxe-modal--container>.vxe-modal--resize .st-resize,.vxe-modal--wrapper.zoom--minimize>.vxe-modal--box>.vxe-modal--container>.vxe-modal--resize .swlb-resize,.vxe-modal--wrapper.zoom--minimize>.vxe-modal--box>.vxe-modal--container>.vxe-modal--resize .swst-resize,.vxe-modal--wrapper.zoom--minimize>.vxe-modal--box>.vxe-modal--container>.vxe-modal--resize .wl-resize,.vxe-modal--wrapper.zoom--minimize>.vxe-modal--box>.vxe-modal--container>.vxe-modal--resize .wr-resize{display:none}.vxe-modal--wrapper.zoom--maximize>.vxe-modal--box{border-radius:0}.vxe-modal--wrapper.zoom--maximize>.vxe-modal--box>.vxe-modal--container>.vxe-modal--header{border-radius:0;cursor:default}.vxe-modal--wrapper.zoom--minimize>.vxe-modal--box>.vxe-modal--container>.vxe-modal--body,.vxe-modal--wrapper.zoom--minimize>.vxe-modal--box>.vxe-modal--container>.vxe-modal--footer{display:none}.vxe-modal--wrapper.type--alert.lock--scroll,.vxe-modal--wrapper.type--confirm.lock--scroll,.vxe-modal--wrapper.type--modal.lock--scroll{overflow:hidden}.vxe-modal--wrapper.type--alert:not(.lock--scroll),.vxe-modal--wrapper.type--confirm:not(.lock--scroll),.vxe-modal--wrapper.type--modal:not(.lock--scroll){overflow:auto}.vxe-modal--wrapper.is--mask:before,.vxe-modal--wrapper.lock--view:before{content:"";height:100%;left:0;pointer-events:auto;position:fixed;top:0;width:100%;z-index:-1}.vxe-modal--wrapper.is--mask:before{background-color:transparent}.vxe-modal--wrapper.is--animat.is--mask:before{transition:background-color .2s ease-in-out}.vxe-modal--wrapper.type--alert .vxe-modal--body,.vxe-modal--wrapper.type--confirm .vxe-modal--body,.vxe-modal--wrapper.type--message .vxe-modal--body,.vxe-modal--wrapper.type--notification .vxe-modal--body{white-space:normal;word-break:break-word}.vxe-modal--wrapper.type--message .vxe-modal--box{opacity:0;transform:translateY(-100%)}.vxe-modal--wrapper.type--message.is--visible .vxe-modal--box{opacity:1;transform:translate(0)}.vxe-modal--wrapper.type--notification.pos--top-right .vxe-modal--box{opacity:0;transform:translate(100%)}.vxe-modal--wrapper.type--notification.pos--top-right.is--visible .vxe-modal--box{opacity:1;transform:translate(0)}.vxe-modal--wrapper.type--message,.vxe-modal--wrapper.type--notification{height:100%;padding:0 var(--vxe-ui-layout-padding-double);text-align:center;transition:top .3s ease-in-out;width:100%}.vxe-modal--wrapper.type--message.pos--top-left,.vxe-modal--wrapper.type--notification.pos--top-left{text-align:left}.vxe-modal--wrapper.type--message.pos--top-right,.vxe-modal--wrapper.type--notification.pos--top-right{text-align:right}.vxe-modal--wrapper.type--message .vxe-modal--box,.vxe-modal--wrapper.type--notification .vxe-modal--box{box-shadow:0 0 8px #0000001a;display:inline-flex;flex-direction:row;margin-top:0;transition:all .3s ease-out;width:auto}.vxe-modal--wrapper.type--message .vxe-modal--box .vxe-modal--body:after,.vxe-modal--wrapper.type--notification .vxe-modal--box .vxe-modal--body:after{clear:both;content:"";display:block;height:0;overflow:hidden;visibility:hidden}.vxe-modal--wrapper.type--message .vxe-modal--box .vxe-modal--content,.vxe-modal--wrapper.type--notification .vxe-modal--box .vxe-modal--content{float:left;max-width:800px}.vxe-modal--wrapper.type--alert .vxe-modal--box,.vxe-modal--wrapper.type--confirm .vxe-modal--box,.vxe-modal--wrapper.type--modal .vxe-modal--box{box-shadow:var(--vxe-ui-base-popup-box-shadow);display:flex;flex-direction:row;left:50%;position:fixed;top:0}.vxe-modal--wrapper.type--alert .vxe-modal--header,.vxe-modal--wrapper.type--confirm .vxe-modal--header,.vxe-modal--wrapper.type--modal .vxe-modal--header{background-color:var(--vxe-ui-modal-header-background-color);border-bottom:1px solid var(--vxe-ui-input-border-color)}.vxe-modal--wrapper.type--alert .vxe-modal--body,.vxe-modal--wrapper.type--alert .vxe-modal--body .vxe-modal--content,.vxe-modal--wrapper.type--confirm .vxe-modal--body,.vxe-modal--wrapper.type--confirm .vxe-modal--body .vxe-modal--content,.vxe-modal--wrapper.type--modal .vxe-modal--body,.vxe-modal--wrapper.type--modal .vxe-modal--body .vxe-modal--content{overflow:auto}.vxe-modal--wrapper.status--info .vxe-modal--status-wrapper{color:var(--vxe-ui-status-info-color)}.vxe-modal--wrapper.status--question .vxe-modal--status-wrapper,.vxe-modal--wrapper.status--warning .vxe-modal--status-wrapper{color:var(--vxe-ui-status-warning-color)}.vxe-modal--wrapper.status--success .vxe-modal--status-wrapper{color:var(--vxe-ui-status-success-color)}.vxe-modal--wrapper.status--error .vxe-modal--status-wrapper{color:var(--vxe-ui-status-danger-color)}.vxe-modal--wrapper.status--loading .vxe-modal--status-wrapper{color:var(--vxe-ui-font-disabled-color)}.vxe-modal--wrapper.is--padding .vxe-modal--aside,.vxe-modal--wrapper.is--padding .vxe-modal--body-default{padding:.8em .6em}.vxe-modal--wrapper.is--padding .vxe-modal--body-default .vxe-modal--status-wrapper{padding-right:.6em}.vxe-modal--wrapper.is--padding.type--notification .vxe-modal--body-default{padding-top:0}.vxe-modal--wrapper.type--message .vxe-modal--body-default{padding-right:1.2em}.vxe-modal--wrapper{font-size:var(--vxe-ui-font-size-default)}.vxe-modal--wrapper.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-modal--wrapper.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-modal--wrapper.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-notice-bar{color:var(--vxe-ui-font-color);display:flex;flex-direction:row;font-family:var(--vxe-ui-font-family);font-size:var(--vxe-ui-font-size-default)}.vxe-notice-bar--prefix,.vxe-notice-bar--suffix{flex-shrink:0}.vxe-notice-bar--content{flex-grow:1;overflow:hidden;padding:0 .2em}.vxe-notice-bar--inner{overflow:hidden}.vxe-notice-bar--wrapper{display:inline-block;white-space:nowrap}.vxe-notice-bar.is--horizontal.dir--left .vxe-notice-bar--wrapper{animation:e 15s linear 0s infinite normal none running;padding-left:100%}.vxe-notice-bar.is--horizontal.dir--right .vxe-notice-bar--wrapper{animation:d 15s linear 0s infinite normal none running;padding-left:100%}.vxe-notice-bar.is--horizontal .vxe-notice-bar--wrapper:hover{animation-play-state:paused}@keyframes d{0%{transform:translate(-100%)}to{transform:translate(0)}}@keyframes e{0%{transform:translate(0)}to{transform:translate(-100%)}}.vxe-notice-bar.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-notice-bar.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-notice-bar.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-number-input--readonly{color:var(--vxe-ui-font-color);display:inline-flex}.vxe-number-input--wrapper{flex-grow:1;overflow:hidden}.vxe-number-input--inner{background-color:var(--vxe-ui-layout-background-color);border:0;border-radius:var(--vxe-ui-base-border-radius);box-shadow:none;color:var(--vxe-ui-font-color);display:block;font-family:inherit;font-size:inherit;height:100%;line-height:inherit;margin:0;outline:0;padding:0 .5em;width:100%}.vxe-number-input--inner::-moz-placeholder{color:var(--vxe-ui-input-placeholder-color)}.vxe-number-input--inner::placeholder{color:var(--vxe-ui-input-placeholder-color)}.vxe-number-input--inner::-webkit-autofill{background-color:var(--vxe-ui-layout-background-color)}.vxe-number-input--inner[type=number]{-webkit-appearance:none;appearance:none;-moz-appearance:textfield}.vxe-number-input--inner[type=number]::-webkit-inner-spin-button,.vxe-number-input--inner[type=number]::-webkit-outer-spin-button,.vxe-number-input--inner[type=search],.vxe-number-input--inner[type=search]::-webkit-search-cancel-button{-webkit-appearance:none;appearance:none}.vxe-number-input--inner[disabled]{color:var(--vxe-ui-font-disabled-color);cursor:not-allowed}.vxe-number-input--inner[disabled],.vxe-number-input.is--disabled{background-color:var(--vxe-ui-input-disabled-background-color)}.vxe-number-input.is--disabled .vxe-number-input--clear-icon,.vxe-number-input.is--disabled .vxe-number-input--control-icon,.vxe-number-input.is--disabled .vxe-number-input--prefix,.vxe-number-input.is--disabled .vxe-number-input--suffix{cursor:not-allowed}.vxe-number-input.is--disabled .vxe-number-input--prefix,.vxe-number-input.is--disabled .vxe-number-input--suffix{background-color:var(--vxe-ui-input-disabled-background-color)}.vxe-number-input{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);display:inline-flex;flex-direction:row;position:relative;width:180px}.vxe-number-input.is--active{border:1px solid var(--vxe-ui-font-primary-color)}.vxe-number-input.show--clear:hover .vxe-number-input--clear-icon{display:block}.vxe-number-input--prefix,.vxe-number-input--suffix{align-items:center;background-color:var(--vxe-ui-layout-background-color);display:flex;flex-direction:row;flex-shrink:0}.vxe-number-input--prefix-icon{padding-left:.5em}.vxe-number-input--clear-icon,.vxe-number-input--control-icon,.vxe-number-input--suffix-icon{padding-right:.5em}.vxe-number-input--clear-icon,.vxe-number-input--control-icon{color:var(--vxe-ui-input-placeholder-color);cursor:pointer;height:100%}.vxe-number-input--clear-icon{display:none}.vxe-number-input--clear-icon:hover{color:var(--vxe-ui-font-color)}.vxe-number-input--clear-icon:active{color:var(--vxe-ui-font-primary-color)}.vxe-number-input--number-btn{align-items:center;display:flex;height:50%;justify-content:center}.vxe-number-input--number-btn:hover{color:var(--vxe-ui-font-color)}.vxe-number-input--number-btn:active{color:var(--vxe-ui-font-primary-color)}.vxe-number-input--number-icon{display:flex;flex-direction:column;height:100%}.vxe-number-input--number-icon .vxe-number-input--number-btn.is--disabled{color:var(--vxe-ui-font-disabled-color);cursor:no-drop}.vxe-number-input--count{background-color:var(--vxe-ui-layout-background-color);color:var(--vxe-ui-input-count-color);flex-shrink:0;padding-right:.6em}.vxe-number-input--count.is--error{color:var(--vxe-ui-input-count-error-color)}.vxe-number-input.is--left .vxe-number-input--inner{text-align:left}.vxe-number-input.is--center .vxe-number-input--inner{text-align:center}.vxe-number-input.is--right .vxe-number-input--inner{text-align:right}.vxe-number-input--panel{color:var(--vxe-ui-font-color);display:none;left:0;padding:4px 0;position:absolute;text-align:left}.vxe-number-input--panel:not(.is--transfer){min-width:100%}.vxe-number-input--panel.is--transfer{position:fixed}.vxe-number-input--panel.ani--leave{backface-visibility:hidden;display:block;opacity:0;transform:scaleY(.5);transform-origin:center top;transform-style:preserve-3d;transition:transform .3s cubic-bezier(.23,1,.32,1),opacity .3s cubic-bezier(.23,1,.32,1)}.vxe-number-input--panel.ani--leave[placement=top]{transform-origin:center bottom}.vxe-number-input--panel.ani--enter{opacity:1;transform:scaleY(1)}.vxe-number-input--panel-layout-wrapper,.vxe-number-input--panel-wrapper{background-color:var(--vxe-ui-layout-background-color);border:1px solid var(--vxe-ui-base-popup-border-color);border-radius:var(--vxe-ui-base-border-radius);box-shadow:0 0 6px 2px #0000001a}.vxe-number-input--panel-wrapper{overflow-x:hidden;overflow-y:auto}.vxe-number-input--panel-layout-wrapper{display:flex;flex-direction:row}.vxe-number-input--panel.type--date,.vxe-number-input--panel.type--month,.vxe-number-input--panel.type--quarter,.vxe-number-input--panel.type--week,.vxe-number-input--panel.type--year{-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-number-input--panel.type--datetime .vxe-number-input--panel-right-wrapper{border-left:1px solid var(--vxe-ui-input-border-color);display:flex;flex-direction:column}.vxe-number-input--panel.type--date .vxe-number-input--date-picker-body th,.vxe-number-input--panel.type--datetime .vxe-number-input--date-picker-body th{width:14.28571%}.vxe-number-input--panel.type--week .vxe-number-input--date-picker-body table th{width:12%}.vxe-number-input--panel.type--week .vxe-number-input--date-picker-body table th:first-child{width:14%}.vxe-number-input--panel.type--quarter .vxe-number-input--date-picker-body table th{width:50%}.vxe-number-input--panel.type--month .vxe-number-input--date-picker-body td,.vxe-number-input--panel.type--year .vxe-number-input--date-picker-body td{width:25%}.vxe-number-input--time-picker-title{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);display:inline-block;text-align:center}.vxe-number-input--time-picker-confirm{position:absolute;right:0;top:0}.vxe-number-input--date-picker-confirm,.vxe-number-input--time-picker-confirm{background-color:var(--vxe-ui-font-primary-color);border:1px solid var(--vxe-ui-input-border-color);border-color:var(--vxe-ui-font-primary-color);border-radius:var(--vxe-ui-base-border-radius);color:var(--vxe-ui-input-date-time-confirm-button-color);cursor:pointer;outline:0}.vxe-number-input--date-picker-confirm:hover,.vxe-number-input--time-picker-confirm:hover{background-color:var(--vxe-ui-font-primary-lighten-color);border-color:var(--vxe-ui-font-primary-lighten-color)}.vxe-number-input--date-picker-confirm:active,.vxe-number-input--time-picker-confirm:active{background-color:var(--vxe-ui-font-primary-darken-color);border-color:var(--vxe-ui-font-primary-darken-color)}.vxe-number-input--time-picker-header{display:flex;flex-shrink:0;position:relative}.vxe-number-input--date-picker-header{display:flex;flex-direction:row;-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-number-input--date-picker-header .vxe-number-input--date-picker-type-wrapper{flex-grow:1}.vxe-number-input--date-picker-header .vxe-number-input--date-picker-btn-wrapper{flex-shrink:0;text-align:center}.vxe-number-input--date-picker-type-wrapper .vxe-number-input--date-picker-btn,.vxe-number-input--date-picker-type-wrapper .vxe-number-input--date-picker-label{display:inline-block}.vxe-number-input--date-picker-btn-wrapper{display:flex;flex-direction:row}.vxe-number-input--date-picker-btn,.vxe-number-input--date-picker-label{align-items:center;background-color:var(--vxe-ui-layout-background-color);display:flex;justify-content:center}.vxe-number-input--date-picker-btn.is--disabled{color:var(--vxe-ui-font-disabled-color);cursor:no-drop}.vxe-number-input--date-picker-btn:not(.is--disabled){cursor:pointer}.vxe-number-input--date-picker-btn:not(.is--disabled):active,.vxe-number-input--date-picker-btn:not(.is--disabled):hover{background-color:#fff}.vxe-number-input--date-picker-body{border:1px solid var(--vxe-ui-base-popup-border-color);border-radius:var(--vxe-ui-base-border-radius);-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-number-input--date-picker-body table{border:0;border-collapse:separate;border-spacing:0;table-layout:fixed;text-align:center;width:100%}.vxe-number-input--date-picker-body td,.vxe-number-input--date-picker-body th{font-weight:400}.vxe-number-input--date-picker-body th{box-shadow:inset 0 -1px 0 0 var(--vxe-ui-base-popup-border-color)}.vxe-number-input--date-picker-body td.is--next,.vxe-number-input--date-picker-body td.is--next .vxe-number-input--date-festival,.vxe-number-input--date-picker-body td.is--next .vxe-number-input--date-label,.vxe-number-input--date-picker-body td.is--prev,.vxe-number-input--date-picker-body td.is--prev .vxe-number-input--date-festival,.vxe-number-input--date-picker-body td.is--prev .vxe-number-input--date-label{color:var(--vxe-ui-font-disabled-color)}.vxe-number-input--date-picker-body td.is--now{box-shadow:inset 0 0 0 1px var(--vxe-ui-base-popup-border-color)}.vxe-number-input--date-picker-body td.is--now:not(.is--selected).is--current,.vxe-number-input--date-picker-body td.is--now:not(.is--selected).is--current .vxe-number-input--date-festival,.vxe-number-input--date-picker-body td.is--now:not(.is--selected).is--current .vxe-number-input--date-label{color:var(--vxe-ui-font-primary-color)}.vxe-number-input--date-picker-body td.is--hover{background-color:var(--vxe-ui-input-date-picker-hover-background-color)}.vxe-number-input--date-picker-body td.is--selected{background-color:var(--vxe-ui-font-primary-color);color:var(--vxe-ui-input-date-picker-selected-color)}.vxe-number-input--date-picker-body td.is--selected.is--next,.vxe-number-input--date-picker-body td.is--selected.is--prev{background-color:var(--vxe-ui-font-primary-lighten-color)}.vxe-number-input--date-picker-body td.is--selected .vxe-number-input--date-festival,.vxe-number-input--date-picker-body td.is--selected .vxe-number-input--date-label{color:var(--vxe-ui-input-date-picker-festival-selected-color)}.vxe-number-input--date-picker-body td.is--selected .vxe-number-input--date-label.is-notice:before{background-color:var(--vxe-ui-input-date-picker-notice-selected-background-color)}.vxe-number-input--date-picker-body td:not(.is--disabled){cursor:pointer}.vxe-number-input--date-picker-body td.is--disabled{background-color:var(--vxe-ui-input-disabled-background-color);color:var(--vxe-ui-input-disabled-color);cursor:no-drop}.vxe-number-input--date-picker-body td.is--disabled .vxe-number-input--date-festival,.vxe-number-input--date-picker-body td.is--disabled .vxe-number-input--date-label{color:var(--vxe-ui-input-disabled-color)}.vxe-number-input--date-week-view th:first-child{box-shadow:inset -1px -1px 0 0 var(--vxe-ui-base-popup-border-color)}.vxe-number-input--date-week-view td:first-child{box-shadow:inset -1px 0 0 0 var(--vxe-ui-base-popup-border-color)}.vxe-number-input--date-festival,.vxe-number-input--date-label{display:block;overflow:hidden}.vxe-number-input--date-label{position:relative}.vxe-number-input--date-label.is-notice:before{background-color:var(--vxe-ui-input-date-notice-background-color);border-radius:100%;content:"";height:4px;left:.8em;position:absolute;top:.1em;transform:translate(-50%);width:4px}.vxe-number-input--date-label--extra{color:var(--vxe-ui-input-date-extra-color);font-size:12px;line-height:12px;position:absolute;right:.1em;top:-.2em;transform:scale(.7)}.vxe-number-input--date-label--extra.is-important{color:var(--vxe-ui-input-date-extra-important-color)}.vxe-number-input--date-festival{color:var(--vxe-ui-input-date-festival-color);height:14px;line-height:1;overflow:hidden}.vxe-number-input--date-festival.is-important{color:var(--vxe-ui-input-date-festival-important-color)}.vxe-number-input--date-festival--label{display:block;font-size:12px;transform:scale(.8)}@keyframes f{0%,45%,to{transform:translateY(0)}50%,95%{transform:translateY(-14px)}}@keyframes g{0%,20%,to{transform:translateY(0)}25%,45%,75%,95%{transform:translateY(-14px)}50%,70%{transform:translateY(-28px)}}.vxe-number-input--date-festival--overlap{display:block;font-size:12px}.vxe-number-input--date-festival--overlap.overlap--2{animation:f 6s ease-in-out infinite}.vxe-number-input--date-festival--overlap.overlap--3{animation:g 9s ease-in-out infinite}.vxe-number-input--date-festival--overlap>span{display:block;height:14px;transform:scale(.8)}.vxe-number-input--time-picker-body{border:1px solid var(--vxe-ui-base-popup-border-color);border-radius:var(--vxe-ui-base-border-radius);display:flex;flex-direction:row;flex-grow:1;position:relative;-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-number-input--time-picker-body>ul{height:100%;margin:0;overflow:hidden;padding:0}.vxe-number-input--time-picker-body>ul:after,.vxe-number-input--time-picker-body>ul:before{content:" ";display:block}.vxe-number-input--time-picker-body>ul:hover{overflow-y:auto}.vxe-number-input--time-picker-body>ul>li{display:block}.vxe-number-input--time-picker-body>ul>li:hover{background-color:var(--vxe-ui-input-date-picker-hover-background-color);cursor:pointer}.vxe-number-input--time-picker-body>ul>li.is--selected{color:var(--vxe-ui-font-primary-color);font-weight:700}.vxe-number-input--time-picker-body .vxe-number-input--time-picker-minute-list,.vxe-number-input--time-picker-body .vxe-number-input--time-picker-second-list{border-left:1px solid var(--vxe-ui-base-popup-border-color)}.vxe-number-input{font-size:var(--vxe-ui-font-size-default);height:var(--vxe-ui-input-height-default);line-height:var(--vxe-ui-input-height-default)}.vxe-number-input .vxe-number-input--inner[type=date]::-webkit-inner-spin-button,.vxe-number-input .vxe-number-input--inner[type=month]::-webkit-inner-spin-button,.vxe-number-input .vxe-number-input--inner[type=week]::-webkit-inner-spin-button{margin-top:6px}.vxe-number-input .vxe-number-input--inner[type=date]::-webkit-inner-spin-button,.vxe-number-input .vxe-number-input--inner[type=month]::-webkit-inner-spin-button,.vxe-number-input .vxe-number-input--inner[type=number]::-webkit-inner-spin-button,.vxe-number-input .vxe-number-input--inner[type=week]::-webkit-inner-spin-button{height:24px}.vxe-number-input.size--medium{font-size:var(--vxe-ui-font-size-medium);height:var(--vxe-ui-input-height-medium);line-height:var(--vxe-ui-input-height-medium)}.vxe-number-input.size--medium .vxe-number-input--inner[type=date]::-webkit-inner-spin-button,.vxe-number-input.size--medium .vxe-number-input--inner[type=month]::-webkit-inner-spin-button,.vxe-number-input.size--medium .vxe-number-input--inner[type=week]::-webkit-inner-spin-button{margin-top:4px}.vxe-number-input.size--small{font-size:var(--vxe-ui-font-size-small);height:var(--vxe-ui-input-height-small);line-height:var(--vxe-ui-input-height-small)}.vxe-number-input.size--small .vxe-number-input--inner[type=date]::-webkit-inner-spin-button,.vxe-number-input.size--small .vxe-number-input--inner[type=month]::-webkit-inner-spin-button,.vxe-number-input.size--small .vxe-number-input--inner[type=week]::-webkit-inner-spin-button{margin-top:2px}.vxe-number-input.size--mini{font-size:var(--vxe-ui-font-size-mini);height:var(--vxe-ui-input-height-mini);line-height:var(--vxe-ui-input-height-mini)}.vxe-number-input.size--mini .vxe-number-input--inner[type=date]::-webkit-inner-spin-button,.vxe-number-input.size--mini .vxe-number-input--inner[type=month]::-webkit-inner-spin-button,.vxe-number-input.size--mini .vxe-number-input--inner[type=week]::-webkit-inner-spin-button{margin-top:0}.vxe-number-input--panel{font-size:var(--vxe-ui-font-size-default)}.vxe-number-input--panel .vxe-number-input--panel-wrapper{max-height:380px}.vxe-number-input--panel.type--date .vxe-number-input--panel-wrapper,.vxe-number-input--panel.type--month .vxe-number-input--panel-wrapper,.vxe-number-input--panel.type--quarter .vxe-number-input--panel-wrapper,.vxe-number-input--panel.type--time .vxe-number-input--panel-wrapper,.vxe-number-input--panel.type--week .vxe-number-input--panel-wrapper,.vxe-number-input--panel.type--year .vxe-number-input--panel-wrapper{padding:11px}.vxe-number-input--panel.type--date .vxe-number-input--panel-wrapper,.vxe-number-input--panel.type--month .vxe-number-input--panel-wrapper,.vxe-number-input--panel.type--quarter .vxe-number-input--panel-wrapper,.vxe-number-input--panel.type--year .vxe-number-input--panel-wrapper{width:336px}.vxe-number-input--panel.type--week .vxe-number-input--panel-wrapper{width:380px}.vxe-number-input--panel.type--time .vxe-number-input--panel-wrapper{width:170px}.vxe-number-input--panel.type--datetime .vxe-number-input--panel-left-wrapper{width:336px}.vxe-number-input--panel.type--datetime .vxe-number-input--panel-left-wrapper,.vxe-number-input--panel.type--datetime .vxe-number-input--panel-right-wrapper{padding:11px}.vxe-number-input--panel .vxe-number-input--time-picker-title{height:30px;line-height:30px;padding:0 11px}.vxe-number-input--panel .vxe-number-input--date-picker-btn,.vxe-number-input--panel .vxe-number-input--date-picker-label{height:30px;line-height:30px}.vxe-number-input--panel .vxe-number-input--date-picker-btn-wrapper .vxe-number-input--date-picker-btn{margin-left:8px}.vxe-number-input--panel .vxe-number-input--date-picker-btn-wrapper .vxe-number-input--date-picker-current-btn,.vxe-number-input--panel .vxe-number-input--date-picker-btn-wrapper .vxe-number-input--date-picker-next-btn,.vxe-number-input--panel .vxe-number-input--date-picker-btn-wrapper .vxe-number-input--date-picker-prev-btn{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);width:30px}.vxe-number-input--panel .vxe-number-input--date-picker-type-wrapper .vxe-number-input--date-picker-btn,.vxe-number-input--panel .vxe-number-input--date-picker-type-wrapper .vxe-number-input--date-picker-label{padding:0 9px}.vxe-number-input--panel .vxe-number-input--date-picker-header,.vxe-number-input--panel .vxe-number-input--time-picker-header{padding-bottom:8px}.vxe-number-input--panel .vxe-number-input--date-picker-body table,.vxe-number-input--panel .vxe-number-input--time-picker-body{height:calc(var(--vxe-ui-input-date-time-week-row-height-default)*6 + var(--vxe-ui-input-date-title-height-default))}.vxe-number-input--panel .vxe-number-input--time-picker-body>ul{width:48px}.vxe-number-input--panel .vxe-number-input--time-picker-body>ul:after,.vxe-number-input--panel .vxe-number-input--time-picker-body>ul:before{height:120px}.vxe-number-input--panel .vxe-number-input--time-picker-body>ul>li{height:26px;padding-left:9px}.vxe-number-input--panel .vxe-number-input--time-picker-body .vxe-number-input--time-picker-minute-list{left:48px}.vxe-number-input--panel .vxe-number-input--time-picker-body .vxe-number-input--time-picker-second-list{left:96px}.vxe-number-input--panel .vxe-number-input--date-day-view td,.vxe-number-input--panel .vxe-number-input--date-week-view td{height:var(--vxe-ui-input-date-time-week-row-height-default)}.vxe-number-input--panel .vxe-number-input--date-quarter-view td{height:var(--vxe-ui-input-date-quarter-row-height-default)}.vxe-number-input--panel .vxe-number-input--date-month-view td,.vxe-number-input--panel .vxe-number-input--date-year-view td{height:var(--vxe-ui-input-date-month-year-row-height-default)}.vxe-number-input--panel .vxe-number-input--date-picker-body th{height:var(--vxe-ui-input-date-title-height-default)}.vxe-number-input--panel .vxe-number-input--date-picker-confirm,.vxe-number-input--panel .vxe-number-input--time-picker-confirm{height:30px;padding:0 9px}.vxe-number-input--panel .vxe-number-input--date-label{line-height:calc(var(--vxe-ui-font-size-default) + 1px)}.vxe-number-input--panel.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-number-input--panel.size--medium .vxe-number-input--panel-wrapper{max-height:360px}.vxe-number-input--panel.size--medium.type--date .vxe-number-input--panel-wrapper,.vxe-number-input--panel.size--medium.type--month .vxe-number-input--panel-wrapper,.vxe-number-input--panel.size--medium.type--quarter .vxe-number-input--panel-wrapper,.vxe-number-input--panel.size--medium.type--time .vxe-number-input--panel-wrapper,.vxe-number-input--panel.size--medium.type--week .vxe-number-input--panel-wrapper,.vxe-number-input--panel.size--medium.type--year .vxe-number-input--panel-wrapper{padding:10px}.vxe-number-input--panel.size--medium.type--date .vxe-number-input--panel-wrapper,.vxe-number-input--panel.size--medium.type--month .vxe-number-input--panel-wrapper,.vxe-number-input--panel.size--medium.type--quarter .vxe-number-input--panel-wrapper,.vxe-number-input--panel.size--medium.type--year .vxe-number-input--panel-wrapper{width:336px}.vxe-number-input--panel.size--medium.type--week .vxe-number-input--panel-wrapper{width:380px}.vxe-number-input--panel.size--medium.type--time .vxe-number-input--panel-wrapper{width:168px}.vxe-number-input--panel.size--medium.type--datetime .vxe-number-input--panel-left-wrapper{width:336px}.vxe-number-input--panel.size--medium.type--datetime .vxe-number-input--panel-left-wrapper,.vxe-number-input--panel.size--medium.type--datetime .vxe-number-input--panel-right-wrapper{padding:10px}.vxe-number-input--panel.size--medium .vxe-number-input--time-picker-title{height:29px;line-height:29px;padding:0 10px}.vxe-number-input--panel.size--medium .vxe-number-input--date-picker-btn,.vxe-number-input--panel.size--medium .vxe-number-input--date-picker-label{height:29px;line-height:29px}.vxe-number-input--panel.size--medium .vxe-number-input--date-picker-btn-wrapper .vxe-number-input--date-picker-btn{margin-left:7px}.vxe-number-input--panel.size--medium .vxe-number-input--date-picker-btn-wrapper .vxe-number-input--date-picker-current-btn,.vxe-number-input--panel.size--medium .vxe-number-input--date-picker-btn-wrapper .vxe-number-input--date-picker-next-btn,.vxe-number-input--panel.size--medium .vxe-number-input--date-picker-btn-wrapper .vxe-number-input--date-picker-prev-btn{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);width:29px}.vxe-number-input--panel.size--medium .vxe-number-input--date-picker-type-wrapper .vxe-number-input--date-picker-btn,.vxe-number-input--panel.size--medium .vxe-number-input--date-picker-type-wrapper .vxe-number-input--date-picker-label{padding:0 8px}.vxe-number-input--panel.size--medium .vxe-number-input--date-picker-header,.vxe-number-input--panel.size--medium .vxe-number-input--time-picker-header{padding-bottom:7px}.vxe-number-input--panel.size--medium .vxe-number-input--date-picker-body table,.vxe-number-input--panel.size--medium .vxe-number-input--time-picker-body{height:calc(var(--vxe-ui-input-date-time-week-row-height-medium)*6 + var(--vxe-ui-input-date-title-height-medium))}.vxe-number-input--panel.size--medium .vxe-number-input--time-picker-body>ul{width:48px}.vxe-number-input--panel.size--medium .vxe-number-input--time-picker-body>ul:after,.vxe-number-input--panel.size--medium .vxe-number-input--time-picker-body>ul:before{height:120px}.vxe-number-input--panel.size--medium .vxe-number-input--time-picker-body>ul>li{height:26px;padding-left:8px}.vxe-number-input--panel.size--medium .vxe-number-input--time-picker-body .vxe-number-input--time-picker-minute-list{left:48px}.vxe-number-input--panel.size--medium .vxe-number-input--time-picker-body .vxe-number-input--time-picker-second-list{left:96px}.vxe-number-input--panel.size--medium .vxe-number-input--date-day-view td,.vxe-number-input--panel.size--medium .vxe-number-input--date-week-view td{height:var(--vxe-ui-input-date-time-week-row-height-medium)}.vxe-number-input--panel.size--medium .vxe-number-input--date-quarter-view td{height:var(--vxe-ui-input-date-quarter-row-height-medium)}.vxe-number-input--panel.size--medium .vxe-number-input--date-month-view td,.vxe-number-input--panel.size--medium .vxe-number-input--date-year-view td{height:var(--vxe-ui-input-date-month-year-row-height-medium)}.vxe-number-input--panel.size--medium .vxe-number-input--date-picker-body th{height:var(--vxe-ui-input-date-title-height-medium)}.vxe-number-input--panel.size--medium .vxe-number-input--date-picker-confirm,.vxe-number-input--panel.size--medium .vxe-number-input--time-picker-confirm{height:29px;padding:0 8px}.vxe-number-input--panel.size--medium .vxe-number-input--date-label{line-height:calc(var(--vxe-ui-font-size-medium) + 1px)}.vxe-number-input--panel.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-number-input--panel.size--small .vxe-number-input--panel-wrapper{max-height:340px}.vxe-number-input--panel.size--small.type--date .vxe-number-input--panel-wrapper,.vxe-number-input--panel.size--small.type--month .vxe-number-input--panel-wrapper,.vxe-number-input--panel.size--small.type--quarter .vxe-number-input--panel-wrapper,.vxe-number-input--panel.size--small.type--time .vxe-number-input--panel-wrapper,.vxe-number-input--panel.size--small.type--week .vxe-number-input--panel-wrapper,.vxe-number-input--panel.size--small.type--year .vxe-number-input--panel-wrapper{padding:9px}.vxe-number-input--panel.size--small.type--date .vxe-number-input--panel-wrapper,.vxe-number-input--panel.size--small.type--month .vxe-number-input--panel-wrapper,.vxe-number-input--panel.size--small.type--quarter .vxe-number-input--panel-wrapper,.vxe-number-input--panel.size--small.type--year .vxe-number-input--panel-wrapper{width:312px}.vxe-number-input--panel.size--small.type--week .vxe-number-input--panel-wrapper{width:354px}.vxe-number-input--panel.size--small.type--time .vxe-number-input--panel-wrapper{width:154px}.vxe-number-input--panel.size--small.type--datetime .vxe-number-input--panel-left-wrapper{width:312px}.vxe-number-input--panel.size--small.type--datetime .vxe-number-input--panel-left-wrapper,.vxe-number-input--panel.size--small.type--datetime .vxe-number-input--panel-right-wrapper{padding:9px}.vxe-number-input--panel.size--small .vxe-number-input--time-picker-title{height:28px;line-height:28px;padding:0 9px}.vxe-number-input--panel.size--small .vxe-number-input--date-picker-btn,.vxe-number-input--panel.size--small .vxe-number-input--date-picker-label{height:28px;line-height:28px}.vxe-number-input--panel.size--small .vxe-number-input--date-picker-btn-wrapper .vxe-number-input--date-picker-btn{margin-left:6px}.vxe-number-input--panel.size--small .vxe-number-input--date-picker-btn-wrapper .vxe-number-input--date-picker-current-btn,.vxe-number-input--panel.size--small .vxe-number-input--date-picker-btn-wrapper .vxe-number-input--date-picker-next-btn,.vxe-number-input--panel.size--small .vxe-number-input--date-picker-btn-wrapper .vxe-number-input--date-picker-prev-btn{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);width:28px}.vxe-number-input--panel.size--small .vxe-number-input--date-picker-type-wrapper .vxe-number-input--date-picker-btn,.vxe-number-input--panel.size--small .vxe-number-input--date-picker-type-wrapper .vxe-number-input--date-picker-label{padding:0 7px}.vxe-number-input--panel.size--small .vxe-number-input--date-picker-header,.vxe-number-input--panel.size--small .vxe-number-input--time-picker-header{padding-bottom:6px}.vxe-number-input--panel.size--small .vxe-number-input--date-picker-body table,.vxe-number-input--panel.size--small .vxe-number-input--time-picker-body{height:calc(var(--vxe-ui-input-date-time-week-row-height-small)*6 + var(--vxe-ui-input-date-title-height-small))}.vxe-number-input--panel.size--small .vxe-number-input--time-picker-body>ul{width:44px}.vxe-number-input--panel.size--small .vxe-number-input--time-picker-body>ul:after,.vxe-number-input--panel.size--small .vxe-number-input--time-picker-body>ul:before{height:110px}.vxe-number-input--panel.size--small .vxe-number-input--time-picker-body>ul>li{height:26px;padding-left:7px}.vxe-number-input--panel.size--small .vxe-number-input--time-picker-body .vxe-number-input--time-picker-minute-list{left:44px}.vxe-number-input--panel.size--small .vxe-number-input--time-picker-body .vxe-number-input--time-picker-second-list{left:88px}.vxe-number-input--panel.size--small .vxe-number-input--date-day-view td,.vxe-number-input--panel.size--small .vxe-number-input--date-week-view td{height:var(--vxe-ui-input-date-time-week-row-height-small)}.vxe-number-input--panel.size--small .vxe-number-input--date-quarter-view td{height:var(--vxe-ui-input-date-quarter-row-height-small)}.vxe-number-input--panel.size--small .vxe-number-input--date-month-view td,.vxe-number-input--panel.size--small .vxe-number-input--date-year-view td{height:var(--vxe-ui-input-date-month-year-row-height-small)}.vxe-number-input--panel.size--small .vxe-number-input--date-picker-body th{height:var(--vxe-ui-input-date-title-height-small)}.vxe-number-input--panel.size--small .vxe-number-input--date-picker-confirm,.vxe-number-input--panel.size--small .vxe-number-input--time-picker-confirm{height:28px;padding:0 7px}.vxe-number-input--panel.size--small .vxe-number-input--date-label{line-height:calc(var(--vxe-ui-font-size-small) + 1px)}.vxe-number-input--panel.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-number-input--panel.size--mini .vxe-number-input--panel-wrapper{max-height:320px}.vxe-number-input--panel.size--mini.type--date .vxe-number-input--panel-wrapper,.vxe-number-input--panel.size--mini.type--month .vxe-number-input--panel-wrapper,.vxe-number-input--panel.size--mini.type--quarter .vxe-number-input--panel-wrapper,.vxe-number-input--panel.size--mini.type--time .vxe-number-input--panel-wrapper,.vxe-number-input--panel.size--mini.type--week .vxe-number-input--panel-wrapper,.vxe-number-input--panel.size--mini.type--year .vxe-number-input--panel-wrapper{padding:8px}.vxe-number-input--panel.size--mini.type--date .vxe-number-input--panel-wrapper,.vxe-number-input--panel.size--mini.type--month .vxe-number-input--panel-wrapper,.vxe-number-input--panel.size--mini.type--quarter .vxe-number-input--panel-wrapper,.vxe-number-input--panel.size--mini.type--year .vxe-number-input--panel-wrapper{width:288px}.vxe-number-input--panel.size--mini.type--week .vxe-number-input--panel-wrapper{width:326px}.vxe-number-input--panel.size--mini.type--time .vxe-number-input--panel-wrapper{width:146px}.vxe-number-input--panel.size--mini.type--datetime .vxe-number-input--panel-left-wrapper{width:288px}.vxe-number-input--panel.size--mini.type--datetime .vxe-number-input--panel-left-wrapper,.vxe-number-input--panel.size--mini.type--datetime .vxe-number-input--panel-right-wrapper{padding:8px}.vxe-number-input--panel.size--mini .vxe-number-input--time-picker-title{height:27px;line-height:27px;padding:0 8px}.vxe-number-input--panel.size--mini .vxe-number-input--date-picker-btn,.vxe-number-input--panel.size--mini .vxe-number-input--date-picker-label{height:27px;line-height:27px}.vxe-number-input--panel.size--mini .vxe-number-input--date-picker-btn-wrapper .vxe-number-input--date-picker-btn{margin-left:5px}.vxe-number-input--panel.size--mini .vxe-number-input--date-picker-btn-wrapper .vxe-number-input--date-picker-current-btn,.vxe-number-input--panel.size--mini .vxe-number-input--date-picker-btn-wrapper .vxe-number-input--date-picker-next-btn,.vxe-number-input--panel.size--mini .vxe-number-input--date-picker-btn-wrapper .vxe-number-input--date-picker-prev-btn{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);width:27px}.vxe-number-input--panel.size--mini .vxe-number-input--date-picker-type-wrapper .vxe-number-input--date-picker-btn,.vxe-number-input--panel.size--mini .vxe-number-input--date-picker-type-wrapper .vxe-number-input--date-picker-label{padding:0 6px}.vxe-number-input--panel.size--mini .vxe-number-input--date-picker-header,.vxe-number-input--panel.size--mini .vxe-number-input--time-picker-header{padding-bottom:5px}.vxe-number-input--panel.size--mini .vxe-number-input--date-picker-body table,.vxe-number-input--panel.size--mini .vxe-number-input--time-picker-body{height:calc(var(--vxe-ui-input-date-time-week-row-height-mini)*6 + var(--vxe-ui-input-date-title-height-mini))}.vxe-number-input--panel.size--mini .vxe-number-input--time-picker-body>ul{width:42px}.vxe-number-input--panel.size--mini .vxe-number-input--time-picker-body>ul:after,.vxe-number-input--panel.size--mini .vxe-number-input--time-picker-body>ul:before{height:100px}.vxe-number-input--panel.size--mini .vxe-number-input--time-picker-body>ul>li{height:26px;padding-left:6px}.vxe-number-input--panel.size--mini .vxe-number-input--time-picker-body .vxe-number-input--time-picker-minute-list{left:42px}.vxe-number-input--panel.size--mini .vxe-number-input--time-picker-body .vxe-number-input--time-picker-second-list{left:84px}.vxe-number-input--panel.size--mini .vxe-number-input--date-day-view td,.vxe-number-input--panel.size--mini .vxe-number-input--date-week-view td{height:var(--vxe-ui-input-date-time-week-row-height-mini)}.vxe-number-input--panel.size--mini .vxe-number-input--date-quarter-view td{height:var(--vxe-ui-input-date-quarter-row-height-mini)}.vxe-number-input--panel.size--mini .vxe-number-input--date-month-view td,.vxe-number-input--panel.size--mini .vxe-number-input--date-year-view td{height:var(--vxe-ui-input-date-month-year-row-height-mini)}.vxe-number-input--panel.size--mini .vxe-number-input--date-picker-body th{height:var(--vxe-ui-input-date-title-height-mini)}.vxe-number-input--panel.size--mini .vxe-number-input--date-picker-confirm,.vxe-number-input--panel.size--mini .vxe-number-input--time-picker-confirm{height:27px;padding:0 6px}.vxe-number-input--panel.size--mini .vxe-number-input--date-label{line-height:calc(var(--vxe-ui-font-size-mini) + 1px)}.vxe-pager{align-items:center;background-color:var(--vxe-ui-layout-background-color);color:var(--vxe-ui-font-color);display:flex;font-family:var(--vxe-ui-font-family);position:relative;text-align:right}.vxe-pager.is--hidden{display:none}.vxe-pager.align--left{text-align:left}.vxe-pager.align--center{text-align:center}.vxe-pager.is--loading:after{background-color:var(--vxe-ui-loading-background-color);content:"";height:100%;left:0;position:absolute;top:0;-webkit-user-select:none;-moz-user-select:none;user-select:none;width:100%;z-index:999}.vxe-pager .vxe-pager--jump-next,.vxe-pager .vxe-pager--jump-prev,.vxe-pager .vxe-pager--next-btn,.vxe-pager .vxe-pager--num-btn,.vxe-pager .vxe-pager--prev-btn{border:1px solid transparent;color:inherit;font-size:inherit;outline:0;padding:0}.vxe-pager .vxe-pager--jump-next:not(.is--disabled):focus,.vxe-pager .vxe-pager--jump-prev:not(.is--disabled):focus,.vxe-pager .vxe-pager--next-btn:not(.is--disabled):focus,.vxe-pager .vxe-pager--num-btn:not(.is--disabled):focus,.vxe-pager .vxe-pager--prev-btn:not(.is--disabled):focus{box-shadow:0 0 .25em 0 var(--vxe-ui-font-primary-color)}.vxe-pager .vxe-pager--jump-next:not(.is--disabled):active,.vxe-pager .vxe-pager--jump-prev:not(.is--disabled):active,.vxe-pager .vxe-pager--next-btn:not(.is--disabled):active,.vxe-pager .vxe-pager--num-btn:not(.is--disabled):active,.vxe-pager .vxe-pager--prev-btn:not(.is--disabled):active{background-color:#fff}.vxe-pager.is--border:not(.is--background) .vxe-pager--jump-next,.vxe-pager.is--border:not(.is--background) .vxe-pager--jump-prev,.vxe-pager.is--border:not(.is--background) .vxe-pager--next-btn,.vxe-pager.is--border:not(.is--background) .vxe-pager--num-btn,.vxe-pager.is--border:not(.is--background) .vxe-pager--prev-btn,.vxe-pager.is--perfect:not(.is--background) .vxe-pager--jump-next,.vxe-pager.is--perfect:not(.is--background) .vxe-pager--jump-prev,.vxe-pager.is--perfect:not(.is--background) .vxe-pager--next-btn,.vxe-pager.is--perfect:not(.is--background) .vxe-pager--num-btn,.vxe-pager.is--perfect:not(.is--background) .vxe-pager--prev-btn{border-color:var(--vxe-ui-input-border-color)}.vxe-pager.is--background .vxe-pager--jump-next,.vxe-pager.is--background .vxe-pager--jump-prev,.vxe-pager.is--background .vxe-pager--next-btn,.vxe-pager.is--background .vxe-pager--num-btn,.vxe-pager.is--background .vxe-pager--prev-btn,.vxe-pager.is--perfect .vxe-pager--jump-next,.vxe-pager.is--perfect .vxe-pager--jump-prev,.vxe-pager.is--perfect .vxe-pager--next-btn,.vxe-pager.is--perfect .vxe-pager--num-btn,.vxe-pager.is--perfect .vxe-pager--prev-btn{background-color:var(--vxe-ui-layout-background-color)}.vxe-pager.is--background .vxe-pager--jump-next:not(.is--disabled).is--active,.vxe-pager.is--background .vxe-pager--jump-prev:not(.is--disabled).is--active,.vxe-pager.is--background .vxe-pager--num-btn:not(.is--disabled).is--active,.vxe-pager.is--perfect .vxe-pager--jump-next:not(.is--disabled).is--active,.vxe-pager.is--perfect .vxe-pager--jump-prev:not(.is--disabled).is--active,.vxe-pager.is--perfect .vxe-pager--num-btn:not(.is--disabled).is--active{background-color:var(--vxe-ui-font-primary-color);color:#fff}.vxe-pager.is--background .vxe-pager--jump-next:not(.is--disabled).is--active:hover,.vxe-pager.is--background .vxe-pager--jump-prev:not(.is--disabled).is--active:hover,.vxe-pager.is--background .vxe-pager--num-btn:not(.is--disabled).is--active:hover,.vxe-pager.is--perfect .vxe-pager--jump-next:not(.is--disabled).is--active:hover,.vxe-pager.is--perfect .vxe-pager--jump-prev:not(.is--disabled).is--active:hover,.vxe-pager.is--perfect .vxe-pager--num-btn:not(.is--disabled).is--active:hover{background-color:var(--vxe-ui-font-primary-lighten-color)}.vxe-pager.is--background .vxe-pager--jump-next:not(.is--disabled).is--active:focus,.vxe-pager.is--background .vxe-pager--jump-prev:not(.is--disabled).is--active:focus,.vxe-pager.is--background .vxe-pager--num-btn:not(.is--disabled).is--active:focus,.vxe-pager.is--perfect .vxe-pager--jump-next:not(.is--disabled).is--active:focus,.vxe-pager.is--perfect .vxe-pager--jump-prev:not(.is--disabled).is--active:focus,.vxe-pager.is--perfect .vxe-pager--num-btn:not(.is--disabled).is--active:focus{border-color:var(--vxe-ui-font-primary-color)}.vxe-pager.is--background .vxe-pager--jump-next:not(.is--disabled).is--active:active,.vxe-pager.is--background .vxe-pager--jump-prev:not(.is--disabled).is--active:active,.vxe-pager.is--background .vxe-pager--num-btn:not(.is--disabled).is--active:active,.vxe-pager.is--perfect .vxe-pager--jump-next:not(.is--disabled).is--active:active,.vxe-pager.is--perfect .vxe-pager--jump-prev:not(.is--disabled).is--active:active,.vxe-pager.is--perfect .vxe-pager--num-btn:not(.is--disabled).is--active:active{background-color:var(--vxe-ui-font-primary-darken-color);border-color:var(--vxe-ui-font-primary-darken-color)}.vxe-pager.is--perfect{background-color:var(--vxe-ui-layout-background-color);border-top-width:1px;border:1px solid var(--vxe-ui-input-border-color);border-top:0 solid var(--vxe-ui-input-border-color)}.vxe-pager.is--border .vxe-pager--num-btn.is--active{border-color:var(--vxe-ui-font-primary-color)}.vxe-pager .vxe-pager--wrapper{flex-grow:1}.vxe-pager .vxe-pager--btn-icon,.vxe-pager .vxe-pager--jump-icon{left:50%;position:absolute;top:50%;transform:translate(-50%,-50%)}.vxe-pager .vxe-pager--count,.vxe-pager .vxe-pager--jump,.vxe-pager .vxe-pager--jump-next,.vxe-pager .vxe-pager--jump-prev,.vxe-pager .vxe-pager--left-wrapper,.vxe-pager .vxe-pager--next-btn,.vxe-pager .vxe-pager--prev-btn,.vxe-pager .vxe-pager--right-wrapper,.vxe-pager .vxe-pager--sizes,.vxe-pager .vxe-pager--total{display:inline-block;margin:0 .4em;vertical-align:middle}.vxe-pager .vxe-pager--jump-next,.vxe-pager .vxe-pager--jump-prev,.vxe-pager .vxe-pager--next-btn,.vxe-pager .vxe-pager--num-btn,.vxe-pager .vxe-pager--prev-btn{cursor:pointer;position:relative}.vxe-pager .vxe-pager--count,.vxe-pager .vxe-pager--jump-next,.vxe-pager .vxe-pager--jump-prev,.vxe-pager .vxe-pager--left-wrapper,.vxe-pager .vxe-pager--next-btn,.vxe-pager .vxe-pager--num-btn,.vxe-pager .vxe-pager--prev-btn,.vxe-pager .vxe-pager--right-wrapper{display:inline-block;height:2.15em;line-height:2em}.vxe-pager .vxe-pager--sizes>.vxe-select--panel .vxe-select-option{text-align:center}.vxe-pager .vxe-pager--count,.vxe-pager .vxe-pager--jump-next,.vxe-pager .vxe-pager--jump-prev,.vxe-pager .vxe-pager--next-btn,.vxe-pager .vxe-pager--num-btn,.vxe-pager .vxe-pager--prev-btn{min-width:2.15em}.vxe-pager .vxe-pager--btn-wrapper{display:inline-block;margin:0;padding:0;text-align:center}.vxe-pager .vxe-pager--btn-wrapper .vxe-pager--jump-next:hover .vxe-pager--jump-more-icon,.vxe-pager .vxe-pager--btn-wrapper .vxe-pager--jump-prev:hover .vxe-pager--jump-more-icon{display:none}.vxe-pager .vxe-pager--btn-wrapper .vxe-pager--jump-next:hover .vxe-pager--jump-icon,.vxe-pager .vxe-pager--btn-wrapper .vxe-pager--jump-prev:hover .vxe-pager--jump-icon{display:inline-block}.vxe-pager .vxe-pager--btn-wrapper .vxe-pager--jump-icon{display:none}.vxe-pager .vxe-pager--jump-next,.vxe-pager .vxe-pager--jump-prev,.vxe-pager .vxe-pager--next-btn,.vxe-pager .vxe-pager--num-btn,.vxe-pager .vxe-pager--prev-btn{background-color:var(--vxe-ui-layout-background-color);border-radius:var(--vxe-ui-base-border-radius);margin:0 .25em;text-align:center;-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-pager .vxe-pager--jump-next:not(.is--disabled):hover,.vxe-pager .vxe-pager--jump-prev:not(.is--disabled):hover,.vxe-pager .vxe-pager--next-btn:not(.is--disabled):hover,.vxe-pager .vxe-pager--num-btn:not(.is--disabled):hover,.vxe-pager .vxe-pager--prev-btn:not(.is--disabled):hover{color:var(--vxe-ui-font-primary-lighten-color)}.vxe-pager .vxe-pager--jump-next:not(.is--disabled).is--active,.vxe-pager .vxe-pager--jump-next:not(.is--disabled):focus,.vxe-pager .vxe-pager--jump-prev:not(.is--disabled).is--active,.vxe-pager .vxe-pager--jump-prev:not(.is--disabled):focus,.vxe-pager .vxe-pager--next-btn:not(.is--disabled).is--active,.vxe-pager .vxe-pager--next-btn:not(.is--disabled):focus,.vxe-pager .vxe-pager--num-btn:not(.is--disabled).is--active,.vxe-pager .vxe-pager--num-btn:not(.is--disabled):focus,.vxe-pager .vxe-pager--prev-btn:not(.is--disabled).is--active,.vxe-pager .vxe-pager--prev-btn:not(.is--disabled):focus{color:var(--vxe-ui-font-primary-color)}.vxe-pager .vxe-pager--jump-next:not(.is--disabled):active,.vxe-pager .vxe-pager--jump-prev:not(.is--disabled):active,.vxe-pager .vxe-pager--next-btn:not(.is--disabled):active,.vxe-pager .vxe-pager--num-btn:not(.is--disabled):active,.vxe-pager .vxe-pager--prev-btn:not(.is--disabled):active{color:var(--vxe-ui-font-primary-darken-color)}.vxe-pager .vxe-pager--jump-next.is--disabled,.vxe-pager .vxe-pager--jump-prev.is--disabled,.vxe-pager .vxe-pager--next-btn.is--disabled,.vxe-pager .vxe-pager--num-btn.is--disabled,.vxe-pager .vxe-pager--prev-btn.is--disabled{color:var(--vxe-ui-font-disabled-color);cursor:no-drop}.vxe-pager .vxe-pager--jump-next.is--disabled:hover,.vxe-pager .vxe-pager--jump-prev.is--disabled:hover,.vxe-pager .vxe-pager--next-btn.is--disabled:hover,.vxe-pager .vxe-pager--num-btn.is--disabled:hover,.vxe-pager .vxe-pager--prev-btn.is--disabled:hover{color:var(--vxe-ui-font-disabled-color)}.vxe-pager .vxe-pager--num-btn{vertical-align:middle}.vxe-pager .vxe-pager--num-btn.is--active{font-weight:700}.vxe-pager .vxe-pager--sizes{cursor:pointer;text-align:center;width:7em}.vxe-pager .vxe-pager--count,.vxe-pager .vxe-pager--sizes .vxe-input--inner{text-align:center}.vxe-pager .vxe-pager--count>span{vertical-align:middle}.vxe-pager .vxe-pager--count .vxe-pager--separator{margin-right:.2em}.vxe-pager .vxe-pager--count .vxe-pager--separator:before{content:"/"}.vxe-pager .vxe-pager--jump .vxe-pager--goto-text{margin-right:.25em}.vxe-pager .vxe-pager--jump .vxe-pager--classifier-text{margin-left:.25em}.vxe-pager .vxe-pager--jump .vxe-pager--goto{width:4em}.vxe-pager{font-size:var(--vxe-ui-font-size-default);height:48px}.vxe-pager.size--medium{font-size:var(--vxe-ui-font-size-medium);height:44px}.vxe-pager.size--small{font-size:var(--vxe-ui-font-size-small);height:40px}.vxe-pager.size--mini{font-size:var(--vxe-ui-font-size-mini);height:36px}.vxe-password-input--wrapper{flex-grow:1;overflow:hidden}.vxe-password-input--inner{background-color:var(--vxe-ui-layout-background-color);border:0;border-radius:var(--vxe-ui-base-border-radius);box-shadow:none;color:var(--vxe-ui-font-color);display:block;font-family:inherit;font-size:inherit;height:100%;line-height:inherit;margin:0;outline:0;padding:0 .5em;width:100%}.vxe-password-input--inner::-moz-placeholder{color:var(--vxe-ui-input-placeholder-color)}.vxe-password-input--inner::placeholder{color:var(--vxe-ui-input-placeholder-color)}.vxe-password-input--inner::-webkit-autofill{background-color:var(--vxe-ui-layout-background-color)}.vxe-password-input--inner[type=number]{-webkit-appearance:none;appearance:none;-moz-appearance:textfield}.vxe-password-input--inner[type=number]::-webkit-inner-spin-button,.vxe-password-input--inner[type=number]::-webkit-outer-spin-button,.vxe-password-input--inner[type=search],.vxe-password-input--inner[type=search]::-webkit-search-cancel-button{-webkit-appearance:none;appearance:none}.vxe-password-input--inner[disabled]{color:var(--vxe-ui-font-disabled-color);cursor:not-allowed}.vxe-password-input--inner[disabled],.vxe-password-input.is--disabled{background-color:var(--vxe-ui-input-disabled-background-color)}.vxe-password-input.is--disabled .vxe-password-input--clear-icon,.vxe-password-input.is--disabled .vxe-password-input--control-icon,.vxe-password-input.is--disabled .vxe-password-input--prefix,.vxe-password-input.is--disabled .vxe-password-input--suffix{cursor:not-allowed}.vxe-password-input.is--disabled .vxe-password-input--prefix,.vxe-password-input.is--disabled .vxe-password-input--suffix{background-color:var(--vxe-ui-input-disabled-background-color)}.vxe-password-input{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);display:inline-flex;flex-direction:row;position:relative;width:180px}.vxe-password-input.is--active{border:1px solid var(--vxe-ui-font-primary-color)}.vxe-password-input.show--clear:hover .vxe-password-input--clear-icon{display:block}.vxe-password-input--prefix,.vxe-password-input--suffix{align-items:center;background-color:var(--vxe-ui-layout-background-color);display:flex;flex-direction:row;flex-shrink:0}.vxe-password-input--prefix-icon{padding-left:.5em}.vxe-password-input--clear-icon,.vxe-password-input--control-icon,.vxe-password-input--suffix-icon{padding-right:.5em}.vxe-password-input--clear-icon,.vxe-password-input--control-icon{color:var(--vxe-ui-input-placeholder-color);cursor:pointer;height:100%}.vxe-password-input--clear-icon{display:none}.vxe-password-input--clear-icon:hover{color:var(--vxe-ui-font-color)}.vxe-password-input--clear-icon:active{color:var(--vxe-ui-font-primary-color)}.vxe-password-input--number-btn{align-items:center;display:flex;height:50%;justify-content:center}.vxe-password-input--number-btn:hover{color:var(--vxe-ui-font-color)}.vxe-password-input--number-btn:active{color:var(--vxe-ui-font-primary-color)}.vxe-password-input--number-icon{display:flex;flex-direction:column;height:100%}.vxe-password-input--number-icon .vxe-password-input--number-btn.is--disabled{color:var(--vxe-ui-font-disabled-color);cursor:no-drop}.vxe-password-input--count{background-color:var(--vxe-ui-layout-background-color);color:var(--vxe-ui-input-count-color);flex-shrink:0;padding-right:.6em}.vxe-password-input--count.is--error{color:var(--vxe-ui-input-count-error-color)}.vxe-password-input.is--left .vxe-password-input--inner{text-align:left}.vxe-password-input.is--center .vxe-password-input--inner{text-align:center}.vxe-password-input.is--right .vxe-password-input--inner{text-align:right}.vxe-password-input--panel{color:var(--vxe-ui-font-color);display:none;left:0;padding:4px 0;position:absolute;text-align:left}.vxe-password-input--panel:not(.is--transfer){min-width:100%}.vxe-password-input--panel.is--transfer{position:fixed}.vxe-password-input--panel.ani--leave{backface-visibility:hidden;display:block;opacity:0;transform:scaleY(.5);transform-origin:center top;transform-style:preserve-3d;transition:transform .3s cubic-bezier(.23,1,.32,1),opacity .3s cubic-bezier(.23,1,.32,1)}.vxe-password-input--panel.ani--leave[placement=top]{transform-origin:center bottom}.vxe-password-input--panel.ani--enter{opacity:1;transform:scaleY(1)}.vxe-password-input{font-size:var(--vxe-ui-font-size-default);height:var(--vxe-ui-input-height-default);line-height:var(--vxe-ui-input-height-default)}.vxe-password-input .vxe-password-input--inner[type=date]::-webkit-inner-spin-button,.vxe-password-input .vxe-password-input--inner[type=month]::-webkit-inner-spin-button,.vxe-password-input .vxe-password-input--inner[type=week]::-webkit-inner-spin-button{margin-top:6px}.vxe-password-input .vxe-password-input--inner[type=date]::-webkit-inner-spin-button,.vxe-password-input .vxe-password-input--inner[type=month]::-webkit-inner-spin-button,.vxe-password-input .vxe-password-input--inner[type=number]::-webkit-inner-spin-button,.vxe-password-input .vxe-password-input--inner[type=week]::-webkit-inner-spin-button{height:24px}.vxe-password-input.size--medium{font-size:var(--vxe-ui-font-size-medium);height:var(--vxe-ui-input-height-medium);line-height:var(--vxe-ui-input-height-medium)}.vxe-password-input.size--medium .vxe-password-input--inner[type=date]::-webkit-inner-spin-button,.vxe-password-input.size--medium .vxe-password-input--inner[type=month]::-webkit-inner-spin-button,.vxe-password-input.size--medium .vxe-password-input--inner[type=week]::-webkit-inner-spin-button{margin-top:4px}.vxe-password-input.size--small{font-size:var(--vxe-ui-font-size-small);height:var(--vxe-ui-input-height-small);line-height:var(--vxe-ui-input-height-small)}.vxe-password-input.size--small .vxe-password-input--inner[type=date]::-webkit-inner-spin-button,.vxe-password-input.size--small .vxe-password-input--inner[type=month]::-webkit-inner-spin-button,.vxe-password-input.size--small .vxe-password-input--inner[type=week]::-webkit-inner-spin-button{margin-top:2px}.vxe-password-input.size--mini{font-size:var(--vxe-ui-font-size-mini);height:var(--vxe-ui-input-height-mini);line-height:var(--vxe-ui-input-height-mini)}.vxe-password-input.size--mini .vxe-password-input--inner[type=date]::-webkit-inner-spin-button,.vxe-password-input.size--mini .vxe-password-input--inner[type=month]::-webkit-inner-spin-button,.vxe-password-input.size--mini .vxe-password-input--inner[type=week]::-webkit-inner-spin-button{margin-top:0}.vxe-password-input--panel{font-size:var(--vxe-ui-font-size-default)}.vxe-password-input--panel .vxe-password-input--panel-wrapper{max-height:380px}.vxe-password-input--panel.type--date .vxe-password-input--panel-wrapper,.vxe-password-input--panel.type--month .vxe-password-input--panel-wrapper,.vxe-password-input--panel.type--quarter .vxe-password-input--panel-wrapper,.vxe-password-input--panel.type--time .vxe-password-input--panel-wrapper,.vxe-password-input--panel.type--week .vxe-password-input--panel-wrapper,.vxe-password-input--panel.type--year .vxe-password-input--panel-wrapper{padding:11px}.vxe-password-input--panel.type--date .vxe-password-input--panel-wrapper,.vxe-password-input--panel.type--month .vxe-password-input--panel-wrapper,.vxe-password-input--panel.type--quarter .vxe-password-input--panel-wrapper,.vxe-password-input--panel.type--year .vxe-password-input--panel-wrapper{width:336px}.vxe-password-input--panel.type--week .vxe-password-input--panel-wrapper{width:380px}.vxe-password-input--panel.type--time .vxe-password-input--panel-wrapper{width:170px}.vxe-password-input--panel.type--datetime .vxe-password-input--panel-left-wrapper{width:336px}.vxe-password-input--panel.type--datetime .vxe-password-input--panel-left-wrapper,.vxe-password-input--panel.type--datetime .vxe-password-input--panel-right-wrapper{padding:11px}.vxe-password-input--panel .vxe-password-input--time-picker-title{height:30px;line-height:30px;padding:0 11px}.vxe-password-input--panel .vxe-password-input--date-picker-btn,.vxe-password-input--panel .vxe-password-input--date-picker-label{height:30px;line-height:30px}.vxe-password-input--panel .vxe-password-input--date-picker-btn-wrapper .vxe-password-input--date-picker-btn{margin-left:8px}.vxe-password-input--panel .vxe-password-input--date-picker-btn-wrapper .vxe-password-input--date-picker-current-btn,.vxe-password-input--panel .vxe-password-input--date-picker-btn-wrapper .vxe-password-input--date-picker-next-btn,.vxe-password-input--panel .vxe-password-input--date-picker-btn-wrapper .vxe-password-input--date-picker-prev-btn{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);width:30px}.vxe-password-input--panel .vxe-password-input--date-picker-type-wrapper .vxe-password-input--date-picker-btn,.vxe-password-input--panel .vxe-password-input--date-picker-type-wrapper .vxe-password-input--date-picker-label{padding:0 9px}.vxe-password-input--panel .vxe-password-input--date-picker-header,.vxe-password-input--panel .vxe-password-input--time-picker-header{padding-bottom:8px}.vxe-password-input--panel .vxe-password-input--date-picker-body table,.vxe-password-input--panel .vxe-password-input--time-picker-body{height:calc(var(--vxe-ui-input-date-time-week-row-height-default)*6 + var(--vxe-ui-input-date-title-height-default))}.vxe-password-input--panel .vxe-password-input--time-picker-body>ul{width:48px}.vxe-password-input--panel .vxe-password-input--time-picker-body>ul:after,.vxe-password-input--panel .vxe-password-input--time-picker-body>ul:before{height:120px}.vxe-password-input--panel .vxe-password-input--time-picker-body>ul>li{height:26px;padding-left:9px}.vxe-password-input--panel .vxe-password-input--time-picker-body .vxe-password-input--time-picker-minute-list{left:48px}.vxe-password-input--panel .vxe-password-input--time-picker-body .vxe-password-input--time-picker-second-list{left:96px}.vxe-password-input--panel .vxe-password-input--date-day-view td,.vxe-password-input--panel .vxe-password-input--date-week-view td{height:var(--vxe-ui-input-date-time-week-row-height-default)}.vxe-password-input--panel .vxe-password-input--date-quarter-view td{height:var(--vxe-ui-input-date-quarter-row-height-default)}.vxe-password-input--panel .vxe-password-input--date-month-view td,.vxe-password-input--panel .vxe-password-input--date-year-view td{height:var(--vxe-ui-input-date-month-year-row-height-default)}.vxe-password-input--panel .vxe-password-input--date-picker-body th{height:var(--vxe-ui-input-date-title-height-default)}.vxe-password-input--panel .vxe-password-input--date-picker-confirm,.vxe-password-input--panel .vxe-password-input--time-picker-confirm{height:30px;padding:0 9px}.vxe-password-input--panel .vxe-password-input--date-label{line-height:calc(var(--vxe-ui-font-size-default) + 1px)}.vxe-password-input--panel.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-password-input--panel.size--medium .vxe-password-input--panel-wrapper{max-height:360px}.vxe-password-input--panel.size--medium.type--date .vxe-password-input--panel-wrapper,.vxe-password-input--panel.size--medium.type--month .vxe-password-input--panel-wrapper,.vxe-password-input--panel.size--medium.type--quarter .vxe-password-input--panel-wrapper,.vxe-password-input--panel.size--medium.type--time .vxe-password-input--panel-wrapper,.vxe-password-input--panel.size--medium.type--week .vxe-password-input--panel-wrapper,.vxe-password-input--panel.size--medium.type--year .vxe-password-input--panel-wrapper{padding:10px}.vxe-password-input--panel.size--medium.type--date .vxe-password-input--panel-wrapper,.vxe-password-input--panel.size--medium.type--month .vxe-password-input--panel-wrapper,.vxe-password-input--panel.size--medium.type--quarter .vxe-password-input--panel-wrapper,.vxe-password-input--panel.size--medium.type--year .vxe-password-input--panel-wrapper{width:336px}.vxe-password-input--panel.size--medium.type--week .vxe-password-input--panel-wrapper{width:380px}.vxe-password-input--panel.size--medium.type--time .vxe-password-input--panel-wrapper{width:168px}.vxe-password-input--panel.size--medium.type--datetime .vxe-password-input--panel-left-wrapper{width:336px}.vxe-password-input--panel.size--medium.type--datetime .vxe-password-input--panel-left-wrapper,.vxe-password-input--panel.size--medium.type--datetime .vxe-password-input--panel-right-wrapper{padding:10px}.vxe-password-input--panel.size--medium .vxe-password-input--time-picker-title{height:29px;line-height:29px;padding:0 10px}.vxe-password-input--panel.size--medium .vxe-password-input--date-picker-btn,.vxe-password-input--panel.size--medium .vxe-password-input--date-picker-label{height:29px;line-height:29px}.vxe-password-input--panel.size--medium .vxe-password-input--date-picker-btn-wrapper .vxe-password-input--date-picker-btn{margin-left:7px}.vxe-password-input--panel.size--medium .vxe-password-input--date-picker-btn-wrapper .vxe-password-input--date-picker-current-btn,.vxe-password-input--panel.size--medium .vxe-password-input--date-picker-btn-wrapper .vxe-password-input--date-picker-next-btn,.vxe-password-input--panel.size--medium .vxe-password-input--date-picker-btn-wrapper .vxe-password-input--date-picker-prev-btn{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);width:29px}.vxe-password-input--panel.size--medium .vxe-password-input--date-picker-type-wrapper .vxe-password-input--date-picker-btn,.vxe-password-input--panel.size--medium .vxe-password-input--date-picker-type-wrapper .vxe-password-input--date-picker-label{padding:0 8px}.vxe-password-input--panel.size--medium .vxe-password-input--date-picker-header,.vxe-password-input--panel.size--medium .vxe-password-input--time-picker-header{padding-bottom:7px}.vxe-password-input--panel.size--medium .vxe-password-input--date-picker-body table,.vxe-password-input--panel.size--medium .vxe-password-input--time-picker-body{height:calc(var(--vxe-ui-input-date-time-week-row-height-medium)*6 + var(--vxe-ui-input-date-title-height-medium))}.vxe-password-input--panel.size--medium .vxe-password-input--time-picker-body>ul{width:48px}.vxe-password-input--panel.size--medium .vxe-password-input--time-picker-body>ul:after,.vxe-password-input--panel.size--medium .vxe-password-input--time-picker-body>ul:before{height:120px}.vxe-password-input--panel.size--medium .vxe-password-input--time-picker-body>ul>li{height:26px;padding-left:8px}.vxe-password-input--panel.size--medium .vxe-password-input--time-picker-body .vxe-password-input--time-picker-minute-list{left:48px}.vxe-password-input--panel.size--medium .vxe-password-input--time-picker-body .vxe-password-input--time-picker-second-list{left:96px}.vxe-password-input--panel.size--medium .vxe-password-input--date-day-view td,.vxe-password-input--panel.size--medium .vxe-password-input--date-week-view td{height:var(--vxe-ui-input-date-time-week-row-height-medium)}.vxe-password-input--panel.size--medium .vxe-password-input--date-quarter-view td{height:var(--vxe-ui-input-date-quarter-row-height-medium)}.vxe-password-input--panel.size--medium .vxe-password-input--date-month-view td,.vxe-password-input--panel.size--medium .vxe-password-input--date-year-view td{height:var(--vxe-ui-input-date-month-year-row-height-medium)}.vxe-password-input--panel.size--medium .vxe-password-input--date-picker-body th{height:var(--vxe-ui-input-date-title-height-medium)}.vxe-password-input--panel.size--medium .vxe-password-input--date-picker-confirm,.vxe-password-input--panel.size--medium .vxe-password-input--time-picker-confirm{height:29px;padding:0 8px}.vxe-password-input--panel.size--medium .vxe-password-input--date-label{line-height:calc(var(--vxe-ui-font-size-medium) + 1px)}.vxe-password-input--panel.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-password-input--panel.size--small .vxe-password-input--panel-wrapper{max-height:340px}.vxe-password-input--panel.size--small.type--date .vxe-password-input--panel-wrapper,.vxe-password-input--panel.size--small.type--month .vxe-password-input--panel-wrapper,.vxe-password-input--panel.size--small.type--quarter .vxe-password-input--panel-wrapper,.vxe-password-input--panel.size--small.type--time .vxe-password-input--panel-wrapper,.vxe-password-input--panel.size--small.type--week .vxe-password-input--panel-wrapper,.vxe-password-input--panel.size--small.type--year .vxe-password-input--panel-wrapper{padding:9px}.vxe-password-input--panel.size--small.type--date .vxe-password-input--panel-wrapper,.vxe-password-input--panel.size--small.type--month .vxe-password-input--panel-wrapper,.vxe-password-input--panel.size--small.type--quarter .vxe-password-input--panel-wrapper,.vxe-password-input--panel.size--small.type--year .vxe-password-input--panel-wrapper{width:312px}.vxe-password-input--panel.size--small.type--week .vxe-password-input--panel-wrapper{width:354px}.vxe-password-input--panel.size--small.type--time .vxe-password-input--panel-wrapper{width:154px}.vxe-password-input--panel.size--small.type--datetime .vxe-password-input--panel-left-wrapper{width:312px}.vxe-password-input--panel.size--small.type--datetime .vxe-password-input--panel-left-wrapper,.vxe-password-input--panel.size--small.type--datetime .vxe-password-input--panel-right-wrapper{padding:9px}.vxe-password-input--panel.size--small .vxe-password-input--time-picker-title{height:28px;line-height:28px;padding:0 9px}.vxe-password-input--panel.size--small .vxe-password-input--date-picker-btn,.vxe-password-input--panel.size--small .vxe-password-input--date-picker-label{height:28px;line-height:28px}.vxe-password-input--panel.size--small .vxe-password-input--date-picker-btn-wrapper .vxe-password-input--date-picker-btn{margin-left:6px}.vxe-password-input--panel.size--small .vxe-password-input--date-picker-btn-wrapper .vxe-password-input--date-picker-current-btn,.vxe-password-input--panel.size--small .vxe-password-input--date-picker-btn-wrapper .vxe-password-input--date-picker-next-btn,.vxe-password-input--panel.size--small .vxe-password-input--date-picker-btn-wrapper .vxe-password-input--date-picker-prev-btn{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);width:28px}.vxe-password-input--panel.size--small .vxe-password-input--date-picker-type-wrapper .vxe-password-input--date-picker-btn,.vxe-password-input--panel.size--small .vxe-password-input--date-picker-type-wrapper .vxe-password-input--date-picker-label{padding:0 7px}.vxe-password-input--panel.size--small .vxe-password-input--date-picker-header,.vxe-password-input--panel.size--small .vxe-password-input--time-picker-header{padding-bottom:6px}.vxe-password-input--panel.size--small .vxe-password-input--date-picker-body table,.vxe-password-input--panel.size--small .vxe-password-input--time-picker-body{height:calc(var(--vxe-ui-input-date-time-week-row-height-small)*6 + var(--vxe-ui-input-date-title-height-small))}.vxe-password-input--panel.size--small .vxe-password-input--time-picker-body>ul{width:44px}.vxe-password-input--panel.size--small .vxe-password-input--time-picker-body>ul:after,.vxe-password-input--panel.size--small .vxe-password-input--time-picker-body>ul:before{height:110px}.vxe-password-input--panel.size--small .vxe-password-input--time-picker-body>ul>li{height:26px;padding-left:7px}.vxe-password-input--panel.size--small .vxe-password-input--time-picker-body .vxe-password-input--time-picker-minute-list{left:44px}.vxe-password-input--panel.size--small .vxe-password-input--time-picker-body .vxe-password-input--time-picker-second-list{left:88px}.vxe-password-input--panel.size--small .vxe-password-input--date-day-view td,.vxe-password-input--panel.size--small .vxe-password-input--date-week-view td{height:var(--vxe-ui-input-date-time-week-row-height-small)}.vxe-password-input--panel.size--small .vxe-password-input--date-quarter-view td{height:var(--vxe-ui-input-date-quarter-row-height-small)}.vxe-password-input--panel.size--small .vxe-password-input--date-month-view td,.vxe-password-input--panel.size--small .vxe-password-input--date-year-view td{height:var(--vxe-ui-input-date-month-year-row-height-small)}.vxe-password-input--panel.size--small .vxe-password-input--date-picker-body th{height:var(--vxe-ui-input-date-title-height-small)}.vxe-password-input--panel.size--small .vxe-password-input--date-picker-confirm,.vxe-password-input--panel.size--small .vxe-password-input--time-picker-confirm{height:28px;padding:0 7px}.vxe-password-input--panel.size--small .vxe-password-input--date-label{line-height:calc(var(--vxe-ui-font-size-small) + 1px)}.vxe-password-input--panel.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-password-input--panel.size--mini .vxe-password-input--panel-wrapper{max-height:320px}.vxe-password-input--panel.size--mini.type--date .vxe-password-input--panel-wrapper,.vxe-password-input--panel.size--mini.type--month .vxe-password-input--panel-wrapper,.vxe-password-input--panel.size--mini.type--quarter .vxe-password-input--panel-wrapper,.vxe-password-input--panel.size--mini.type--time .vxe-password-input--panel-wrapper,.vxe-password-input--panel.size--mini.type--week .vxe-password-input--panel-wrapper,.vxe-password-input--panel.size--mini.type--year .vxe-password-input--panel-wrapper{padding:8px}.vxe-password-input--panel.size--mini.type--date .vxe-password-input--panel-wrapper,.vxe-password-input--panel.size--mini.type--month .vxe-password-input--panel-wrapper,.vxe-password-input--panel.size--mini.type--quarter .vxe-password-input--panel-wrapper,.vxe-password-input--panel.size--mini.type--year .vxe-password-input--panel-wrapper{width:288px}.vxe-password-input--panel.size--mini.type--week .vxe-password-input--panel-wrapper{width:326px}.vxe-password-input--panel.size--mini.type--time .vxe-password-input--panel-wrapper{width:146px}.vxe-password-input--panel.size--mini.type--datetime .vxe-password-input--panel-left-wrapper{width:288px}.vxe-password-input--panel.size--mini.type--datetime .vxe-password-input--panel-left-wrapper,.vxe-password-input--panel.size--mini.type--datetime .vxe-password-input--panel-right-wrapper{padding:8px}.vxe-password-input--panel.size--mini .vxe-password-input--time-picker-title{height:27px;line-height:27px;padding:0 8px}.vxe-password-input--panel.size--mini .vxe-password-input--date-picker-btn,.vxe-password-input--panel.size--mini .vxe-password-input--date-picker-label{height:27px;line-height:27px}.vxe-password-input--panel.size--mini .vxe-password-input--date-picker-btn-wrapper .vxe-password-input--date-picker-btn{margin-left:5px}.vxe-password-input--panel.size--mini .vxe-password-input--date-picker-btn-wrapper .vxe-password-input--date-picker-current-btn,.vxe-password-input--panel.size--mini .vxe-password-input--date-picker-btn-wrapper .vxe-password-input--date-picker-next-btn,.vxe-password-input--panel.size--mini .vxe-password-input--date-picker-btn-wrapper .vxe-password-input--date-picker-prev-btn{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);width:27px}.vxe-password-input--panel.size--mini .vxe-password-input--date-picker-type-wrapper .vxe-password-input--date-picker-btn,.vxe-password-input--panel.size--mini .vxe-password-input--date-picker-type-wrapper .vxe-password-input--date-picker-label{padding:0 6px}.vxe-password-input--panel.size--mini .vxe-password-input--date-picker-header,.vxe-password-input--panel.size--mini .vxe-password-input--time-picker-header{padding-bottom:5px}.vxe-password-input--panel.size--mini .vxe-password-input--date-picker-body table,.vxe-password-input--panel.size--mini .vxe-password-input--time-picker-body{height:calc(var(--vxe-ui-input-date-time-week-row-height-mini)*6 + var(--vxe-ui-input-date-title-height-mini))}.vxe-password-input--panel.size--mini .vxe-password-input--time-picker-body>ul{width:42px}.vxe-password-input--panel.size--mini .vxe-password-input--time-picker-body>ul:after,.vxe-password-input--panel.size--mini .vxe-password-input--time-picker-body>ul:before{height:100px}.vxe-password-input--panel.size--mini .vxe-password-input--time-picker-body>ul>li{height:26px;padding-left:6px}.vxe-password-input--panel.size--mini .vxe-password-input--time-picker-body .vxe-password-input--time-picker-minute-list{left:42px}.vxe-password-input--panel.size--mini .vxe-password-input--time-picker-body .vxe-password-input--time-picker-second-list{left:84px}.vxe-password-input--panel.size--mini .vxe-password-input--date-day-view td,.vxe-password-input--panel.size--mini .vxe-password-input--date-week-view td{height:var(--vxe-ui-input-date-time-week-row-height-mini)}.vxe-password-input--panel.size--mini .vxe-password-input--date-quarter-view td{height:var(--vxe-ui-input-date-quarter-row-height-mini)}.vxe-password-input--panel.size--mini .vxe-password-input--date-month-view td,.vxe-password-input--panel.size--mini .vxe-password-input--date-year-view td{height:var(--vxe-ui-input-date-month-year-row-height-mini)}.vxe-password-input--panel.size--mini .vxe-password-input--date-picker-body th{height:var(--vxe-ui-input-date-title-height-mini)}.vxe-password-input--panel.size--mini .vxe-password-input--date-picker-confirm,.vxe-password-input--panel.size--mini .vxe-password-input--time-picker-confirm{height:27px;padding:0 6px}.vxe-password-input--panel.size--mini .vxe-password-input--date-label{line-height:calc(var(--vxe-ui-font-size-mini) + 1px)}.vxe-print,.vxe-pulldown{color:var(--vxe-ui-font-color);font-family:var(--vxe-ui-font-family)}.vxe-pulldown{display:inline-block;position:relative;text-align:left}.vxe-pulldown--panel{color:var(--vxe-ui-font-color);display:none;left:0;outline:0;padding:4px 0;position:absolute;text-align:left}.vxe-pulldown--panel:not(.is--transfer){min-width:100%}.vxe-pulldown--panel.is--shadow .vxe-pulldown--panel-wrapper{box-shadow:var(--vxe-ui-base-popup-box-shadow)}.vxe-pulldown--panel.is--transfer{position:fixed}.vxe-pulldown--panel.ani--leave{backface-visibility:hidden;display:block;opacity:0;transform:scaleY(.5);transform-origin:center top;transition:transform .3s cubic-bezier(.23,1,.32,1),opacity .3s cubic-bezier(.23,1,.32,1)}.vxe-pulldown--panel.ani--leave[placement=top]{transform-origin:center bottom}.vxe-pulldown--panel.ani--enter{opacity:1;transform:scaleY(1)}.vxe-pulldown--panel-wrapper{background-color:var(--vxe-ui-layout-background-color)}.vxe-pulldown--panel-list .vxe-pulldown--panel-item{line-height:30px;max-width:50vw;overflow:hidden;padding:0 var(--vxe-ui-layout-padding-default);text-overflow:ellipsis;white-space:nowrap}.vxe-pulldown--panel-list .vxe-pulldown--panel-item:not(.is--disabled){cursor:pointer}.vxe-pulldown--panel-list .vxe-pulldown--panel-item:not(.is--disabled):hover{background-color:var(--vxe-ui-base-hover-background-color)}.vxe-pulldown--panel-list .vxe-pulldown--panel-item.is--disabled{color:var(--vxe-ui-font-disabled-color);cursor:no-drop}.vxe-pulldown,.vxe-pulldown--panel{font-size:var(--vxe-ui-font-size-default)}.vxe-pulldown--panel.size--medium,.vxe-pulldown.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-pulldown--panel.size--small,.vxe-pulldown.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-pulldown--panel.size--mini,.vxe-pulldown.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-pulldown--panel .vxe-pulldown--panel-item{height:var(--vxe-ui-pulldown-option-height-default)}.vxe-pulldown--panel.size--medium .vxe-pulldown--panel-item,.vxe-pulldown--panel.size--mini .vxe-pulldown--panel-item,.vxe-pulldown--panel.size--small .vxe-pulldown--panel-item{height:var(--vxe-ui-pulldown-option-height-medium)}.vxe-radio-group{display:inline-block;font-size:0;line-height:1;vertical-align:middle}.vxe-radio-group+.vxe-radio-group{margin-left:10px}.vxe-radio--readonly{color:var(--vxe-ui-font-color);display:inline-flex}.vxe-radio{cursor:pointer;display:inline-block;line-height:1;vertical-align:middle;white-space:nowrap}.vxe-radio .vxe-radio--icon{color:var(--vxe-ui-input-border-color);font-size:1.26em;font-weight:700;-webkit-user-select:none;-moz-user-select:none;user-select:none;vertical-align:middle}.vxe-radio.is--checked,.vxe-radio.is--checked .vxe-radio--icon{color:var(--vxe-ui-font-primary-color)}.vxe-radio:not(.is--disabled){cursor:pointer}.vxe-radio:not(.is--disabled):hover .vxe-radio--icon{color:var(--vxe-ui-font-primary-color)}.vxe-radio.is--disabled{color:var(--vxe-ui-font-disabled-color);cursor:not-allowed}.vxe-radio.is--disabled .vxe-radio--icon{color:var(--vxe-ui-input-disabled-color)}.vxe-radio .vxe-radio--label{padding-left:.5em}.vxe-radio>input[type=radio]{-webkit-appearance:none;-moz-appearance:none;appearance:none;border:0;height:0;position:absolute;width:0}.vxe-radio .vxe-radio--label{display:inline-block;max-width:50em;overflow:hidden;text-overflow:ellipsis;vertical-align:middle;white-space:nowrap}.vxe-radio:not(.is--disabled)>input:focus+.vxe-radio--icon{color:var(--vxe-ui-font-primary-color)}.vxe-radio:not(.vxe-radio-button)+.vxe-radio{margin-left:10px}.vxe-radio-button .vxe-radio--label{background-color:var(--vxe-ui-layout-background-color)}.vxe-radio-button:first-child .vxe-radio--label{border-left:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius) 0 0 var(--vxe-ui-base-border-radius)}.vxe-radio-button:last-child .vxe-radio--label{border-radius:0 var(--vxe-ui-base-border-radius) var(--vxe-ui-base-border-radius) 0}.vxe-radio-button>input:checked+.vxe-radio--label{background-color:var(--vxe-ui-font-primary-color);border-color:var(--vxe-ui-font-primary-color);color:#fff}.vxe-radio-button .vxe-radio--label{border-color:var(--vxe-ui-input-border-color);border-style:solid;border-width:1px 1px 1px 0;display:inline-block;line-height:calc(var(--vxe-ui-button-height-default) - 2px);max-width:50em;overflow:hidden;padding:0 1em;text-overflow:ellipsis;white-space:nowrap}.vxe-radio-button.is--disabled{cursor:not-allowed}.vxe-radio-button.is--disabled>input:not(:checked)+.vxe-radio--label{color:var(--vxe-ui-input-disabled-color)}.vxe-radio-button.is--disabled>input:checked+.vxe-radio--label{background-color:var(--vxe-ui-font-primary-lighten-color);border-color:var(--vxe-ui-font-primary-lighten-color)}.vxe-radio-button:not(.is--disabled)>input:focus+.vxe-radio--label{border-color:var(--vxe-ui-font-primary-color);box-shadow:0 0 .2em 0 var(--vxe-ui-font-primary-color)}.vxe-radio-button:not(.is--disabled):hover>input:not(:checked)+.vxe-radio--label{color:var(--vxe-ui-font-primary-color)}.vxe-radio-button.size--medium .vxe-radio--label{line-height:calc(var(--vxe-ui-button-height-medium) - 2px)}.vxe-radio-button.size--small .vxe-radio--label{line-height:calc(var(--vxe-ui-button-height-small) - 2px)}.vxe-radio-button.size--mini .vxe-radio--label{line-height:calc(var(--vxe-ui-button-height-mini) - 2px)}.vxe-radio{font-size:var(--vxe-ui-font-size-default)}.vxe-radio.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-radio.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-radio.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-rate{color:var(--vxe-ui-font-color);display:inline-flex;flex-direction:row}.vxe-rate.theme--primary .vxe-rte--item{color:var(--vxe-ui-font-primary-color)}.vxe-rate.theme--success .vxe-rte--item{color:var(--vxe-ui-status-success-color)}.vxe-rate.theme--info .vxe-rte--item{color:var(--vxe-ui-status-info-color)}.vxe-rate.theme--warning .vxe-rte--item{color:var(--vxe-ui-status-warning-color)}.vxe-rate.theme--danger .vxe-rte--item{color:var(--vxe-ui-status-danger-color)}.vxe-rate.theme--error .vxe-rte--item{color:var(--vxe-ui-status-error-color)}.vxe-rte--item{cursor:pointer;font-size:1.2em;margin-right:.25em}.vxe-rte--item:last-child{margin:0}.vxe-rte--item.is--checked{color:var(--vxe-ui-rate-item-color)}.vxe-rte--item.is--disabled{cursor:no-drop}.vxe-rate{font-size:var(--vxe-ui-font-size-default)}.vxe-rate.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-rate.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-rate.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-result{color:var(--vxe-ui-font-color);font-family:var(--vxe-ui-font-family);font-size:var(--vxe-ui-font-size-default);padding:3em 2em;position:relative;text-align:center}.vxe-result.theme--primary .vxe-result--icon-wrapper{color:var(--vxe-ui-font-primary-color)}.vxe-result.theme--success .vxe-result--icon-wrapper{color:var(--vxe-ui-status-success-color)}.vxe-result.theme--info .vxe-result--icon-wrapper{color:var(--vxe-ui-status-info-color)}.vxe-result.theme--warning .vxe-result--icon-wrapper{color:var(--vxe-ui-status-warning-color)}.vxe-result.theme--danger .vxe-result--icon-wrapper{color:var(--vxe-ui-status-danger-color)}.vxe-result.theme--error .vxe-result--icon-wrapper{color:var(--vxe-ui-status-error-color)}.vxe-result--inner{display:inline-block}.vxe-result--icon-wrapper{font-size:4.8em}.vxe-result--icon-wrapper>i{display:block}.vxe-result--img-wrapper>img{height:5.2em}.vxe-result--title-wrapper{font-size:1.74em;font-weight:700;margin-top:.6em;padding:.25em 0}.vxe-result--content-wrapper{color:var(--vxe-ui-font-lighten-color);padding:.25em 0}.vxe-result--extra-wrapper{margin-top:1em;padding:.25em 0}.vxe-result.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-result.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-result.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-row{display:flex;flex-direction:row;flex-grow:1;position:relative}.vxe-row.is--vertical{flex-direction:column}.vxe-row.is--wrap{flex-wrap:wrap}.vxe-select{color:var(--vxe-ui-font-color);display:inline-block;position:relative;text-align:left;width:180px}.vxe-select>.vxe-input .vxe-input--inner{cursor:pointer}.vxe-select.is--disabled>.vxe-input .vxe-input--inner{cursor:no-drop}.vxe-select.is--loading>.vxe-input .vxe-input--inner{cursor:progress}.vxe-select>.vxe-input{width:100%}.vxe-select>.vxe-input .vxe-input--suffix-icon>i{display:inline-block;transition:transform .2s ease-in-out}.vxe-select.is--active:not(.is--filter)>.vxe-input{border-color:var(--vxe-ui-font-primary-color)}.vxe-select--readonly{color:var(--vxe-ui-font-color);display:inline-flex}.vxe-select-slots{display:none}.vxe-select--panel{color:var(--vxe-ui-font-color);display:none;left:0;padding:4px 0;position:absolute;text-align:left}.vxe-select--panel:not(.is--transfer){min-width:100%}.vxe-select--panel.is--transfer{position:fixed}.vxe-select--panel.ani--leave{backface-visibility:hidden;display:block;opacity:0;transform:scaleY(.5);transform-origin:center top;transition:transform .3s cubic-bezier(.23,1,.32,1),opacity .3s cubic-bezier(.23,1,.32,1)}.vxe-select--panel.ani--leave[placement=top]{transform-origin:center bottom}.vxe-select--panel.ani--enter{opacity:1;transform:scaleY(1)}.vxe-select--panel-search{display:block;padding:var(--vxe-ui-layout-padding-default)}.vxe-select--panel-search .vxe-select-search--input{width:100%}.vxe-select--panel-wrapper{background-color:var(--vxe-ui-layout-background-color);border:1px solid var(--vxe-ui-base-popup-border-color);border-radius:var(--vxe-ui-base-border-radius);box-shadow:var(--vxe-ui-base-popup-box-shadow);position:relative}.vxe-select--panel-header{border-bottom:1px solid var(--vxe-ui-base-popup-border-color)}.vxe-select--panel-footer{border-top:1px solid var(--vxe-ui-base-popup-border-color)}.vxe-select--panel-footer,.vxe-select--panel-header{padding:4px 0}.vxe-select-option--wrapper{overflow-x:hidden;overflow-y:auto;position:relative}.vxe-select--y-space{float:left;width:0}.vxe-select--body,.vxe-select-option--wrapper{border:0;margin:0;outline:0;padding:0}.vxe-select-option--wrapper{max-height:18em}.vxe-select-option{cursor:pointer;max-width:600px;overflow:hidden;padding:0 .6em;text-overflow:ellipsis;-webkit-user-select:none;-moz-user-select:none;user-select:none;white-space:nowrap}.vxe-select-option.is--selected{color:var(--vxe-ui-font-primary-color)}.vxe-select-option:not(.is--disabled).is--hover{background-color:var(--vxe-ui-base-hover-background-color)}.vxe-select-option.is--disabled{color:var(--vxe-ui-font-disabled-color);cursor:no-drop}.vxe-select-optgroup{color:var(--vxe-ui-select-title-color);cursor:default;font-size:12px}.vxe-select--search-icon{margin-right:.5em}.vxe-select--empty-placeholder,.vxe-select--search-loading{color:var(--vxe-ui-select-empty-color);padding:0 .6em;text-align:center}.vxe-select,.vxe-select--panel{font-size:var(--vxe-ui-font-size-default)}.vxe-select--panel.size--medium,.vxe-select.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-select--panel.size--small,.vxe-select.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-select--panel.size--mini,.vxe-select.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-select--panel .vxe-select-option{height:var(--vxe-ui-select-option-height-default)}.vxe-select--panel .vxe-select--empty-placeholder,.vxe-select--panel .vxe-select--search-loading,.vxe-select--panel .vxe-select-option{line-height:var(--vxe-ui-select-option-height-default)}.vxe-select--panel.size--medium .vxe-select-option{height:var(--vxe-ui-select-option-height-medium)}.vxe-select--panel.size--medium .vxe-select--empty-placeholder,.vxe-select--panel.size--medium .vxe-select--search-loading,.vxe-select--panel.size--medium .vxe-select-option{line-height:var(--vxe-ui-select-option-height-medium)}.vxe-select--panel.size--small .vxe-select-option{height:var(--vxe-ui-select-option-height-small)}.vxe-select--panel.size--small .vxe-select--empty-placeholder,.vxe-select--panel.size--small .vxe-select--search-loading,.vxe-select--panel.size--small .vxe-select-option{line-height:var(--vxe-ui-select-option-height-small)}.vxe-select--panel.size--mini .vxe-select-option{height:var(--vxe-ui-select-option-height-mini)}.vxe-select--panel.size--mini .vxe-select--empty-placeholder,.vxe-select--panel.size--mini .vxe-select--search-loading,.vxe-select--panel.size--mini .vxe-select-option{line-height:var(--vxe-ui-select-option-height-mini)}.vxe-slider{display:block;padding:.5em 1em;position:relative}.vxe-slider.theme--primary .vxe-slider--bar-track{background-color:var(--vxe-ui-font-primary-color)}.vxe-slider.theme--primary .vxe-slider--bar-track:hover{background-color:var(--vxe-ui-font-primary-lighten-color);background-color:var(--vxe-ui-font-primary-darken-color)}.vxe-slider.theme--primary .vxe-slider--bar-btn{background-color:var(--vxe-ui-font-primary-color)}.vxe-slider.theme--success .vxe-slider--bar-track{background-color:var(--vxe-ui-status-success-color)}.vxe-slider.theme--success .vxe-slider--bar-track:hover{background-color:var(--vxe-ui-status-success-lighten-color);background-color:var(--vxe-ui-status-success-darken-color)}.vxe-slider.theme--success .vxe-slider--bar-btn{background-color:var(--vxe-ui-status-success-color)}.vxe-slider.theme--info .vxe-slider--bar-track{background-color:var(--vxe-ui-status-info-color)}.vxe-slider.theme--info .vxe-slider--bar-track:hover{background-color:var(--vxe-ui-status-info-lighten-color);background-color:var(--vxe-ui-status-info-darken-color)}.vxe-slider.theme--info .vxe-slider--bar-btn{background-color:var(--vxe-ui-status-info-color)}.vxe-slider.theme--warning .vxe-slider--bar-track{background-color:var(--vxe-ui-status-warning-color)}.vxe-slider.theme--warning .vxe-slider--bar-track:hover{background-color:var(--vxe-ui-status-warning-lighten-color);background-color:var(--vxe-ui-status-warning-darken-color)}.vxe-slider.theme--warning .vxe-slider--bar-btn{background-color:var(--vxe-ui-status-warning-color)}.vxe-slider.theme--danger .vxe-slider--bar-track{background-color:var(--vxe-ui-status-danger-color)}.vxe-slider.theme--danger .vxe-slider--bar-track:hover{background-color:var(--vxe-ui-status-danger-lighten-color);background-color:var(--vxe-ui-status-danger-darken-color)}.vxe-slider.theme--danger .vxe-slider--bar-btn{background-color:var(--vxe-ui-status-danger-color)}.vxe-slider.theme--error .vxe-slider--bar-track{background-color:var(--vxe-ui-status-error-color)}.vxe-slider.theme--error .vxe-slider--bar-track:hover{background-color:var(--vxe-ui-status-error-lighten-color);background-color:var(--vxe-ui-status-error-darken-color)}.vxe-slider.theme--error .vxe-slider--bar-btn{background-color:var(--vxe-ui-status-error-color)}.vxe-slider.is--disabled .vxe-slider--bar-btn{cursor:not-allowed}.vxe-slider:not(.is--disabled) .vxe-slider--bar-wrapper,.vxe-slider:not(.is--disabled) .vxe-slider--inner{cursor:pointer}.vxe-slider:not(.is--disabled) .vxe-slider--bar-btn:hover{transform:scale(1.2)}.vxe-slider:not(.is--disabled) .vxe-slider--bar-btn:active{transform:scale(1.1)}.vxe-slider.is--readonly .vxe-slider--bar-wrapper,.vxe-slider.is--readonly .vxe-slider--inner{cursor:default}.vxe-slider--inner{position:relative}.vxe-slider--bar-wrapper{background-color:#e4e7ed}.vxe-slider--bar-track{background-color:var(--vxe-ui-font-primary-color);left:0;position:absolute;top:0;z-index:1}.vxe-slider--bar-track:hover{background-color:var(--vxe-ui-font-primary-lighten-color)}.vxe-slider--bar-track:active{background-color:var(--vxe-ui-font-primary-darken-color)}.vxe-slider--bar-track,.vxe-slider--bar-wrapper{border-radius:var(--vxe-ui-base-border-radius);height:.3em}.vxe-slider--bar-btn{background-color:#fff;border:.15em solid var(--vxe-ui-font-primary-color);border-radius:50%;cursor:pointer;height:.9em;position:absolute;top:-.3em;transition:transform .1s ease-in-out;width:.9em;z-index:1}.vxe-slider--start-btn{left:-.45em}.vxe-slider--end-btn{right:-.45em}.vxe-switch{color:var(--vxe-ui-font-color);display:inline-block;padding:.4em;text-align:center;-webkit-user-select:none;-moz-user-select:none;user-select:none;vertical-align:middle}.vxe-switch.is--animat .vxe-switch--button{transition:border-color .3s,background-color .3s}.vxe-switch.is--animat .vxe-switch--icon{transition:all .3s}.vxe-switch.is--on .vxe-switch--button{background-color:var(--vxe-ui-switch-open-background-color);padding-right:1.7em}.vxe-switch.is--on .vxe-switch--icon{color:var(--vxe-primary-color);left:100%;transform:translate(-1.4em)}.vxe-switch.is--off .vxe-switch--button{background-color:var(--vxe-ui-switch-close-background-color);padding-left:1.7em}.vxe-switch.is--off .vxe-switch--icon{color:var(--vxe-switch-close-background-color);left:.2em;transform:translate(0)}.vxe-switch.is--off .vxe-switch--label-on,.vxe-switch.is--on .vxe-switch--label-off{height:0;overflow:hidden;visibility:hidden}.vxe-switch.is--off .vxe-switch--label,.vxe-switch.is--on .vxe-switch--label{opacity:1}.vxe-switch:not(.is--disabled) .vxe-switch--button{cursor:pointer}.vxe-switch:not(.is--disabled) .vxe-switch--button:focus{box-shadow:0 0 .4em 0 var(--vxe-ui-font-primary-color)}.vxe-switch.is--disabled .vxe-switch--button{cursor:no-drop}.vxe-switch.is--disabled.is--on .vxe-switch--button{background-color:var(--vxe-ui-font-primary-lighten-color)}.vxe-switch.is--disabled.is--on .vxe-switch--icon{color:var(--vxe-primary-lighten-color)}.vxe-switch.is--disabled.is--off .vxe-switch--button{background-color:var(--vxe-ui-switch-disabled-background-color)}.vxe-switch.is--disabled.is--off .vxe-switch--icon{color:var(--vxe-switch-disabled-background-color)}.vxe-switch .vxe-switch--button{border:0;border-radius:1em;display:block;height:1.6em;line-height:1;min-width:3.2em;outline:0;padding:0 .6em;position:relative}.vxe-switch .vxe-switch--label{color:var(--vxe-ui-switch-font-color);display:block;font-size:.8em;opacity:0}.vxe-switch .vxe-switch--icon{background-color:var(--vxe-ui-switch-icon-background-color);border-radius:50%;height:1.2em;left:0;line-height:1.4em;position:absolute;text-align:center;top:.2em;width:1.2em}.vxe-switch .vxe-switch--label-icon{margin-right:.25em}.vxe-switch{font-size:var(--vxe-ui-font-size-default)}.vxe-switch.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-switch.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-switch.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-table-select{color:var(--vxe-ui-font-color);display:inline-block;position:relative;text-align:left;width:180px}.vxe-table-select>.vxe-input .vxe-input--inner{cursor:pointer}.vxe-table-select.is--disabled>.vxe-input .vxe-input--inner{cursor:no-drop}.vxe-table-select.is--loading>.vxe-input .vxe-input--inner{cursor:progress}.vxe-table-select>.vxe-input{width:100%}.vxe-table-select>.vxe-input .vxe-input--suffix-icon>i{display:inline-block;transition:transform .2s ease-in-out}.vxe-table-select.is--active:not(.is--filter)>.vxe-input{border-color:var(--vxe-ui-font-primary-color)}.vxe-table-select--readonly{color:var(--vxe-ui-font-color);display:inline-flex}.vxe-table-select--panel{color:var(--vxe-ui-font-color);display:none;left:0;padding:4px 0;pointer-events:none;position:absolute;text-align:left}.vxe-table-select--panel:not(.is--transfer){min-width:100%}.vxe-table-select--panel.is--transfer{position:fixed}.vxe-table-select--panel.ani--leave{backface-visibility:hidden;display:block;opacity:0;transform:scaleY(.5);transform-origin:center top;transition:transform .3s cubic-bezier(.23,1,.32,1),opacity .3s cubic-bezier(.23,1,.32,1)}.vxe-table-select--panel.ani--leave[placement=top]{transform-origin:center bottom}.vxe-table-select--panel.ani--enter{opacity:1;transform:scaleY(1)}.vxe-table-select--panel-search{display:block}.vxe-table-select--panel-search .vxe-table-select-search--input{width:100%}.vxe-table-select--panel-wrapper{background-color:var(--vxe-ui-layout-background-color);border:1px solid var(--vxe-ui-base-popup-border-color);border-radius:var(--vxe-ui-base-border-radius);box-shadow:var(--vxe-ui-base-popup-box-shadow);display:inline-flex;pointer-events:auto;position:relative}.vxe-table-select--panel-header{border-bottom:1px solid var(--vxe-ui-base-popup-border-color)}.vxe-table-select--panel-footer{border-top:1px solid var(--vxe-ui-base-popup-border-color)}.vxe-table-select--panel-footer,.vxe-table-select--panel-header{padding:4px 0}.vxe-table-select-grid--wrapper{height:21em;outline:0;overflow:auto;padding:var(--vxe-ui-layout-padding-default);position:relative;width:36em}.vxe-table-select,.vxe-table-select--panel{font-size:var(--vxe-ui-font-size-default)}.vxe-table-select--panel.size--medium,.vxe-table-select.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-table-select--panel.size--small,.vxe-table-select.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-table-select--panel.size--mini,.vxe-table-select.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-tabs{color:var(--vxe-ui-font-color);display:flex;flex-direction:column;font-family:var(--vxe-ui-font-family)}.vxe-tabs.is--padding .vxe-tabs-pane--item{padding:var(--vxe-ui-layout-padding-default)}.vxe-tabs.trigger--default .vxe-tabs-header--item{cursor:pointer}.vxe-tabs.trigger--default .vxe-tabs-header--item:hover .vxe-tabs-header--item-name{color:var(--vxe-ui-font-primary-color)}.vxe-tabs-header,.vxe-tabs-header--bar{display:flex;flex-direction:row}.vxe-tabs-header--bar{align-items:center;border:1px solid var(--vxe-ui-input-border-color);cursor:pointer;flex-shrink:0;justify-content:center;position:relative;width:2em}.vxe-tabs-header--bar:after{background-color:var(--vxe-ui-input-border-color);content:"";height:100%;position:absolute;top:0;width:1px;z-index:3}.vxe-tabs-header--bar:focus{color:var(--vxe-ui-font-darken-color)}.vxe-tabs-header--bar:hover{background-color:var(--vxe-ui-font-tinge-color);color:var(--vxe-ui-font-primary-lighten-color)}.vxe-tabs-header--bar:active{color:var(--vxe-ui-font-primary-darken-color)}.vxe-tabs-header--left-bar{border-right:0;box-shadow:8px 0 10px -5px var(--vxe-ui-tabs-bar-scrolling-box-shadow-color)}.vxe-tabs-header--left-bar:after{right:-1px}.vxe-tabs-header--right-bar{border-left:0;box-shadow:-8px 0 10px -5px var(--vxe-ui-tabs-bar-scrolling-box-shadow-color)}.vxe-tabs-header--right-bar:after{left:-1px}.vxe-tabs-header--extra{align-items:center;border-bottom:1px solid var(--vxe-ui-input-border-color);display:flex;flex-direction:row;flex-shrink:0;justify-content:center}.vxe-tabs-header--wrapper{flex-grow:1;position:relative}.vxe-tabs-header--wrapper:after{background-color:var(--vxe-ui-input-border-color);bottom:0;content:"";height:1px;left:0;position:absolute;width:100%;z-index:0}.vxe-tabs-header--item-wrapper{display:flex;flex-direction:row;outline:0;overflow-x:auto;overflow-y:hidden;position:relative}.vxe-tabs-header--item{flex-shrink:0;padding:0 .5em;position:relative}.vxe-tabs-header--item.is--active .vxe-tabs-header--item-content{color:var(--vxe-ui-font-primary-color)}.vxe-tabs-header--item.align--left{text-align:left}.vxe-tabs-header--item.align--center{text-align:center}.vxe-tabs-header--item.align--right{text-align:right}.vxe-tabs-header--item-inner{align-items:center;display:flex;flex-direction:row}.vxe-tabs-header--item-content{flex-grow:1}.vxe-tabs-header--item-icon{padding:0 .6em}.vxe-tabs-header--item-icon+.vxe-tabs-header--item-name{padding-left:0}.vxe-tabs-header--item-name{padding:0 .6em}.vxe-tabs-header--close-btn,.vxe-tabs-header--refresh-btn{border-radius:50%;font-size:.8em;height:1.5em;line-height:1.5em;margin:0 .2em;text-align:center;width:1.5em}.vxe-tabs-header--close-btn:hover,.vxe-tabs-header--refresh-btn:hover{background:var(--vxe-ui-tabs-close-hover-background-color);color:var(--vxe-ui-font-color)}.vxe-tabs-header--close-btn:active,.vxe-tabs-header--refresh-btn:active{color:var(--vxe-ui-font-primary-color)}.vxe-tabs-header--close-btn>i,.vxe-tabs-header--refresh-btn>i{font-size:1em}.vxe-tabs-header--item-inner{transition:color .1s ease-in-out}.vxe-tabs-pane{flex-grow:1;overflow:hidden}.vxe-tabs-pane--item{display:none;height:100%;outline:0;overflow:auto}.vxe-tabs-pane--item.is--visible{display:block}.vxe-tabs-header--active-line{display:none}.vxe-tabs-header--active-line.type--default{background-color:var(--vxe-ui-font-primary-color);bottom:0;display:block;height:2px;left:0;position:absolute;transition:all .3s ease-in-out;width:4px;z-index:2}.vxe-tabs-header--active-line.type--card{border:1px solid var(--vxe-ui-font-primary-color);box-shadow:0 0 8px #0000001a;display:block;left:0;pointer-events:none;position:absolute;top:0;transition:color,left .3s ease-in-out;width:4px;z-index:1}.vxe-tabs-header--active-line.type--border-card{border-left:1px solid var(--vxe-ui-input-border-color);border-right:1px solid var(--vxe-ui-input-border-color);display:block;left:0;pointer-events:none;position:absolute;top:0;width:4px;z-index:1}.vxe-tabs--border-card,.vxe-tabs--card,.vxe-tabs--default,.vxe-tabs--round-card{background-color:var(--vxe-ui-layout-background-color);border-radius:var(--vxe-ui-base-border-radius) var(--vxe-ui-base-border-radius) 0 0}.vxe-tabs--default .vxe-tabs-header--item-inner{border-bottom:2px solid transparent}.vxe-tabs--card .vxe-tabs-header--bar{border-top:0}.vxe-tabs--card .vxe-tabs-header--left-bar{border-left:0}.vxe-tabs--card .vxe-tabs-header--right-bar{border-right:0}.vxe-tabs--card .vxe-tabs-header{border-left:1px solid var(--vxe-ui-input-border-color);border-right:1px solid var(--vxe-ui-input-border-color);border-top:1px solid var(--vxe-ui-input-border-color)}.vxe-tabs--card .vxe-tabs-header,.vxe-tabs--card .vxe-tabs-header .vxe-tabs-header--wrapper{border-radius:var(--vxe-ui-base-border-radius) var(--vxe-ui-base-border-radius) 0 0}.vxe-tabs--card .vxe-tabs-header--item{border-left:1px solid var(--vxe-ui-input-border-color)}.vxe-tabs--card .vxe-tabs-header--item:first-child{border-left:0}.vxe-tabs--card .vxe-tabs-header--item:last-child{border-right:1px solid var(--vxe-ui-input-border-color)}.vxe-tabs--border-card .vxe-tabs-header--item-wrapper{z-index:2}.vxe-tabs--border-card .vxe-tabs-header--bar{border-top:0}.vxe-tabs--border-card .vxe-tabs-header--left-bar{border-left:0}.vxe-tabs--border-card .vxe-tabs-header--right-bar{border-right:0}.vxe-tabs--border-card .vxe-tabs-pane--item.has--content,.vxe-tabs--border-card.is--height .vxe-tabs-pane--item,.vxe-tabs--border-card.is--padding .vxe-tabs-pane--item{border-bottom:1px solid var(--vxe-ui-input-border-color);border-left:1px solid var(--vxe-ui-input-border-color);border-right:1px solid var(--vxe-ui-input-border-color)}.vxe-tabs--border-card .vxe-tabs-header{background-color:var(--vxe-ui-tabs-card-header-background-color);border-left:1px solid var(--vxe-ui-input-border-color);border-right:1px solid var(--vxe-ui-input-border-color);border-top:1px solid var(--vxe-ui-input-border-color)}.vxe-tabs--border-card .vxe-tabs-header .vxe-tabs-header--wrapper{border-radius:var(--vxe-ui-base-border-radius) var(--vxe-ui-base-border-radius) 0 0}.vxe-tabs--border-card .vxe-tabs-header--item.is--active{background-color:var(--vxe-ui-layout-background-color)}.vxe-tabs--round-card .vxe-tabs-header--item-wrapper{z-index:2}.vxe-tabs--round-card .vxe-tabs-header--item{background-color:#00000005;border-left:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius) var(--vxe-ui-base-border-radius) 0 0;border-right:1px solid var(--vxe-ui-input-border-color);border-top:1px solid var(--vxe-ui-input-border-color);margin:0 2px;position:relative;transition:color .3s ease-in-out;z-index:2}.vxe-tabs--round-card .vxe-tabs-header--item.is--active{background-color:var(--vxe-ui-layout-background-color)}.vxe-tabs--round-card .vxe-tabs-header--item:first-child{margin-left:0}.vxe-tabs--round-card .vxe-tabs-header--item:last-child{margin-right:0}.vxe-tabs--round-card .vxe-tabs-pane--item.has--content,.vxe-tabs--round-card.is--height .vxe-tabs-pane--item,.vxe-tabs--round-card.is--padding .vxe-tabs-pane--item{border-bottom:1px solid var(--vxe-ui-input-border-color);border-left:1px solid var(--vxe-ui-input-border-color);border-right:1px solid var(--vxe-ui-input-border-color)}.vxe-tabs--round-card .vxe-tabs-pane{background-color:var(--vxe-ui-layout-background-color)}.vxe-tabs .vxe-tabs-header--wrapper{overflow:hidden}.vxe-tabs .vxe-tabs-header--item-inner,.vxe-tabs .vxe-tabs-header--wrapper{height:var(--vxe-ui-tabs-header-height-default)}.vxe-tabs .vxe-tabs-header--active-line.type--card{height:calc(var(--vxe-ui-tabs-header-height-default) - 1px)}.vxe-tabs .vxe-tabs-header--active-line.type--border-card{height:calc(var(--vxe-ui-tabs-header-height-default) + 1px);line-height:calc(var(--vxe-ui-tabs-header-height-default) + 1px)}.vxe-tag{border-radius:var(--vxe-ui-base-border-radius);color:var(--vxe-ui-font-color);padding:var(--vxe-ui-layout-padding-half) var(--vxe-ui-layout-padding-default)}.vxe-tag.theme--primary{background-color:var(--vxe-ui-font-primary-tinge-color);color:var(--vxe-ui-font-primary-color)}.vxe-tag.theme--success{background-color:var(--vxe-ui-status-success-tinge-color);color:var(--vxe-ui-status-success-color)}.vxe-tag.theme--info{background-color:var(--vxe-ui-status-info-tinge-color);color:var(--vxe-ui-status-info-color)}.vxe-tag.theme--warning{background-color:var(--vxe-ui-status-warning-tinge-color);color:var(--vxe-ui-status-warning-color)}.vxe-tag.theme--danger{background-color:var(--vxe-ui-status-danger-tinge-color);color:var(--vxe-ui-status-danger-color)}.vxe-tag.theme--error{background-color:var(--vxe-ui-status-error-tinge-color);color:var(--vxe-ui-status-error-color)}.vxe-tag+.vxe-tag{margin-left:8px}.vxe-tag--content,.vxe-tag--icon{padding:0 .1em}.vxe-tag.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-tag.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-tag.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-text-ellipsis{color:var(--vxe-ui-font-color);display:block;overflow:hidden;white-space:normal}.vxe-text-ellipsis.theme--primary{color:var(--vxe-ui-font-primary-color)}.vxe-text-ellipsis.theme--success{color:var(--vxe-ui-status-success-color)}.vxe-text-ellipsis.theme--info{color:var(--vxe-ui-status-info-color)}.vxe-text-ellipsis.theme--warning{color:var(--vxe-ui-status-warning-color)}.vxe-text-ellipsis.theme--danger{color:var(--vxe-ui-status-danger-color)}.vxe-text-ellipsis.theme--error{color:var(--vxe-ui-status-error-color)}.vxe-text-ellipsis.is--single{text-overflow:ellipsis;white-space:nowrap}.vxe-text-ellipsis.is--multi{word-wrap:break-word;word-break:break-all}.vxe-text-ellipsis.is--copy>.vxe-text-ellipsis--icon{cursor:pointer}.vxe-text-ellipsis.is--copy>.vxe-text-ellipsis--icon:focus{color:var(--vxe-ui-font-darken-color)}.vxe-text-ellipsis.is--copy>.vxe-text-ellipsis--icon:hover{color:var(--vxe-ui-font-primary-lighten-color)}.vxe-text-ellipsis.is--copy>.vxe-text-ellipsis--icon:active{color:var(--vxe-ui-font-primary-darken-color)}.vxe-text-ellipsis .vxe-text-ellipsis-reality{display:none;pointer-events:none;z-index:-1}.vxe-text-ellipsis--icon{padding:0 .1em;-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-text-ellipsis--content{padding:0 .1em}.vxe-text-ellipsis.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-text-ellipsis.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-text-ellipsis.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-text{color:var(--vxe-ui-font-color);position:relative}.vxe-text.theme--primary{color:var(--vxe-ui-font-primary-color)}.vxe-text.theme--success{color:var(--vxe-ui-status-success-color)}.vxe-text.theme--info{color:var(--vxe-ui-status-info-color)}.vxe-text.theme--warning{color:var(--vxe-ui-status-warning-color)}.vxe-text.theme--danger{color:var(--vxe-ui-status-danger-color)}.vxe-text.theme--error{color:var(--vxe-ui-status-error-color)}.vxe-text.is--copy>.vxe-text--icon{cursor:pointer}.vxe-text.is--copy>.vxe-text--icon:focus{color:var(--vxe-ui-font-darken-color)}.vxe-text.is--copy>.vxe-text--icon:hover{color:var(--vxe-ui-font-primary-lighten-color)}.vxe-text.is--copy>.vxe-text--icon:active{color:var(--vxe-ui-font-primary-darken-color)}.vxe-text--icon{padding:0 .1em;-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-text--content{padding:0 .1em}.vxe-text.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-text.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-text.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-textarea{display:inline-flex;flex-direction:row;position:relative}.vxe-textarea:not(.is--cols),.vxe-textarea:not(.is--cols) .vxe-textarea--inner{width:100%}.vxe-textarea--readonly{color:var(--vxe-ui-font-color);display:inline-flex}.vxe-textarea--inner{background-color:var(--vxe-ui-layout-background-color);border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-base-border-radius);color:var(--vxe-ui-font-color);display:block;font-size:inherit;line-height:inherit;outline:0;padding:.3em .6em}.vxe-textarea--inner::-moz-placeholder{color:var(--vxe-ui-input-placeholder-color)}.vxe-textarea--inner::placeholder{color:var(--vxe-ui-input-placeholder-color)}.vxe-textarea--inner:focus{border:1px solid var(--vxe-ui-font-primary-color)}.vxe-textarea--inner[disabled]{background-color:var(--vxe-ui-input-disabled-background-color);color:var(--vxe-ui-font-disabled-color);cursor:not-allowed}.vxe-textarea--autosize,.vxe-textarea--inner{color:var(--vxe-ui-font-color);font-family:var(--vxe-ui-font-family);line-height:1.5715}.vxe-textarea--autosize{word-wrap:break-word;display:block;left:0;margin:0;padding:.3em .6em;position:fixed;top:0;visibility:hidden;white-space:pre-wrap;width:100%;z-index:-1}.vxe-textarea--count{background-color:var(--vxe-ui-layout-background-color);bottom:.2em;color:var(--vxe-ui-input-count-color);padding-left:.2em;position:absolute;right:1.4em}.vxe-textarea--count.is--error{color:var(--vxe-ui-input-count-error-color)}.vxe-textarea,.vxe-textarea--autosize{font-size:var(--vxe-ui-font-size-default)}.vxe-textarea--autosize.size--medium,.vxe-textarea.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-textarea--autosize.size--small,.vxe-textarea.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-textarea--autosize.size--mini,.vxe-textarea.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-textarea:not(.is--autosize){min-height:var(--vxe-ui-input-height-default)}.vxe-textarea.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-textarea.size--medium:not(.is--autosize){min-height:var(--vxe-ui-input-height-medium)}.vxe-textarea.size--small:not(.is--autosize){min-height:var(--vxe-ui-input-height-small)}.vxe-textarea.size--mini:not(.is--autosize){min-height:var(--vxe-ui-input-height-mini)}.vxe-tip{color:var(--vxe-ui-font-color);display:flex;flex-direction:row;margin-bottom:var(--vxe-ui-layout-padding-default);padding:var(--vxe-ui-layout-padding-default) var(--vxe-ui-layout-padding-double);position:relative}.vxe-tip:after{background-color:var(--vxe-ui-font-color);content:"";height:100%;left:0;position:absolute;top:0;width:5px;z-index:1}.vxe-tip.theme--primary{background-color:var(--vxe-ui-font-primary-tinge-color)}.vxe-tip.theme--primary:after{background-color:var(--vxe-ui-font-primary-color)}.vxe-tip.theme--primary .vxe-tip--icon{color:var(--vxe-ui-font-primary-color)}.vxe-tip.theme--success{background-color:var(--vxe-ui-status-success-tinge-color)}.vxe-tip.theme--success:after{background-color:var(--vxe-ui-status-success-color)}.vxe-tip.theme--success .vxe-tip--icon{color:var(--vxe-ui-status-success-color)}.vxe-tip.theme--info{background-color:var(--vxe-ui-status-info-tinge-color)}.vxe-tip.theme--info:after{background-color:var(--vxe-ui-status-info-color)}.vxe-tip.theme--info .vxe-tip--icon{color:var(--vxe-ui-status-info-color)}.vxe-tip.theme--warning{background-color:var(--vxe-ui-status-warning-tinge-color)}.vxe-tip.theme--warning:after{background-color:var(--vxe-ui-status-warning-color)}.vxe-tip.theme--warning .vxe-tip--icon{color:var(--vxe-ui-status-warning-color)}.vxe-tip.theme--danger{background-color:var(--vxe-ui-status-danger-tinge-color)}.vxe-tip.theme--danger:after{background-color:var(--vxe-ui-status-danger-color)}.vxe-tip.theme--danger .vxe-tip--icon{color:var(--vxe-ui-status-danger-color)}.vxe-tip.theme--error{background-color:var(--vxe-ui-status-error-tinge-color)}.vxe-tip.theme--error:after{background-color:var(--vxe-ui-status-error-color)}.vxe-tip.theme--error .vxe-tip--icon{color:var(--vxe-ui-status-error-color)}.vxe-tip.has--title{padding:var(--vxe-ui-layout-padding-default) var(--vxe-ui-layout-padding-double) var(--vxe-ui-layout-padding-double) var(--vxe-ui-layout-padding-double)}.vxe-tip.has--title .vxe-tip--icon{font-size:1.2em;line-height:2em}.vxe-tip--icon{flex-shrink:0;padding-right:var(--vxe-ui-layout-padding-half)}.vxe-tip--body{flex-grow:1}.vxe-tip--title{font-size:1.1em;font-weight:700;line-height:2em}.vxe-tip{font-size:var(--vxe-ui-font-size-default)}.vxe-tip.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-tip.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-tip.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-table--tooltip-wrapper{border-radius:var(--vxe-ui-base-border-radius);box-shadow:2px 2px 4px -2px #0003;color:var(--vxe-ui-font-color);display:none;font-family:var(--vxe-ui-font-family);font-size:12px;left:-100%;max-width:600px;padding:8px 12px;position:absolute;top:-100%;white-space:normal;word-break:break-word}.vxe-table--tooltip-wrapper:not(.is--enterable){pointer-events:none}.vxe-table--tooltip-wrapper.is--arrow .vxe-table--tooltip-arrow,.vxe-table--tooltip-wrapper.is--visible{display:block}.vxe-table--tooltip-wrapper.is--enterable:after{background-color:transparent;content:"";height:6px;left:0;position:absolute;width:100%}.vxe-table--tooltip-wrapper .vxe-table--tooltip-content{white-space:pre-line}.vxe-table--tooltip-wrapper .vxe-table--tooltip-arrow{border:6px solid transparent;display:none;left:50%;position:absolute;transform:translate(-6px)}.vxe-table--tooltip-wrapper .vxe-table--tooltip-arrow:before{border:5px solid transparent;content:"";left:-5px;position:absolute}.vxe-table--tooltip-wrapper.placement--top.is--enterable:after{bottom:-6px}.vxe-table--tooltip-wrapper.placement--top .vxe-table--tooltip-arrow{bottom:-12px}.vxe-table--tooltip-wrapper.placement--top .vxe-table--tooltip-arrow:before{top:-7px}.vxe-table--tooltip-wrapper.placement--bottom.is--enterable:after{top:-6px}.vxe-table--tooltip-wrapper.placement--bottom .vxe-table--tooltip-arrow{top:-12px}.vxe-table--tooltip-wrapper.placement--bottom .vxe-table--tooltip-arrow:before{top:-4px}.vxe-table--tooltip-wrapper.theme--light{background-color:var(--vxe-ui-layout-background-color);border:1px solid var(--vxe-ui-input-border-color)}.vxe-table--tooltip-wrapper.theme--light.placement--top .vxe-table--tooltip-arrow{border-top-color:var(--vxe-ui-input-border-color)}.vxe-table--tooltip-wrapper.theme--light.placement--top .vxe-table--tooltip-arrow:before{border-top-color:var(--vxe-ui-layout-background-color)}.vxe-table--tooltip-wrapper.theme--light.placement--bottom .vxe-table--tooltip-arrow{border-bottom-color:var(--vxe-ui-input-border-color)}.vxe-table--tooltip-wrapper.theme--light.placement--bottom .vxe-table--tooltip-arrow:before{border-bottom-color:var(--vxe-ui-layout-background-color)}.vxe-table--tooltip-wrapper.theme--dark{background:var(--vxe-ui-tooltip-dark-background-color);color:var(--vxe-ui-tooltip-dark-color)}.vxe-table--tooltip-wrapper.theme--dark.placement--top .vxe-table--tooltip-arrow,.vxe-table--tooltip-wrapper.theme--dark.placement--top .vxe-table--tooltip-arrow:before{border-top-color:var(--vxe-ui-tooltip-dark-background-color)}.vxe-table--tooltip-wrapper.theme--dark.placement--bottom .vxe-table--tooltip-arrow,.vxe-table--tooltip-wrapper.theme--dark.placement--bottom .vxe-table--tooltip-arrow:before{border-bottom-color:var(--vxe-ui-tooltip-dark-background-color)}.vxe-tree{color:var(--vxe-ui-font-color);font-family:var(--vxe-ui-font-family);overflow:auto;position:relative}.vxe-tree.node--trigger .vxe-tree--node-item{cursor:pointer}.vxe-tree .vxe-tree--node-item.is--current{background-color:var(--vxe-ui-tree-node-current-background-color)}.vxe-tree.checkbox--highlight .vxe-tree--node-item.is-checkbox--checked{background-color:var(--vxe-ui-tree-node-checkbox-checked-background-color)}.vxe-tree.radio--highlight .vxe-tree--node-item.is-radio--checked{background-color:var(--vxe-ui-tree-node-radio-checked-background-color)}.vxe-tree.node--hover .vxe-tree--node-item:hover{background-color:var(--vxe-ui-tree-node-hover-background-color)}.vxe-tree.node--hover .vxe-tree--node-item:hover.is--current{background-color:var(--vxe-ui-tree-node-hover-current-background-color)}.vxe-tree.node--hover.radio--highlight .vxe-tree--node-item.is-radio--checked:hover{background-color:var(--vxe-ui-tree-node-hover-radio-checked-background-color)}.vxe-tree.node--hover.checkbox--highlight .vxe-tree--node-item.is-checkbox--checked:hover{background-color:var(--vxe-ui-tree-node-hover-checkbox-checked-background-color)}.vxe-tree.show--line .vxe-tree--node-list-wrapper{position:relative}.vxe-tree.show--line .vxe-tree--node-list-wrapper:before{content:"";height:calc(100% - var(--vxe-ui-tree-node-height));left:.7em;top:calc(var(--vxe-ui-tree-node-height)/2)}.vxe-tree.show--line .vxe-tree--node-child-line,.vxe-tree.show--line .vxe-tree--node-list-wrapper:before{border-left:var(--vxe-ui-tree-node-line-width) var(--vxe-ui-tree-node-line-style) var(--vxe-ui-tree-node-line-color);pointer-events:none;position:absolute;z-index:5}.vxe-tree.show--line .vxe-tree--node-child-line{height:calc(100% - .7em);left:0;top:0;transform:translate(-.6em)}.vxe-tree.show--line .vxe-tree--node-item-switcher{position:relative}.vxe-tree.show--line .vxe-tree--node-item-switcher:before{border-bottom:var(--vxe-ui-tree-node-line-width) var(--vxe-ui-tree-node-line-style) var(--vxe-ui-tree-node-line-color);content:"";left:.8em;pointer-events:none;position:absolute;top:50%;width:.5em;z-index:5}.vxe-tree--node-child-wrapper{position:relative}.vxe-tree--node-item{display:flex;flex-direction:row;height:var(--vxe-ui-tree-node-height);line-height:var(--vxe-ui-tree-node-height)}.vxe-tree--node-item-switcher{flex-shrink:0;position:relative;-webkit-user-select:none;-moz-user-select:none;user-select:none;width:1.4em}.vxe-tree--node-item-icon{cursor:pointer;display:inline-flex;left:50%;position:absolute;text-align:center;top:50%;transform:translate(-50%,-50%);z-index:7}.vxe-tree--node-item-icon>i{display:inline-flex;transition:all .2s ease-in-out}.vxe-tree--node-item-inner{display:flex;flex-direction:row;flex-grow:1;overflow:hidden}.vxe-tree--node-item-inner .vxe-tree--node-item-title{flex-grow:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vxe-tree--node-item-inner .vxe-tree--node-item-extra{flex-shrink:0}.vxe-tree--checkbox-option{padding-right:.4em}.vxe-tree--checkbox-option .vxe-checkbox--icon{color:var(--vxe-ui-input-border-color);font-size:1.22em;font-weight:700;-webkit-user-select:none;-moz-user-select:none;user-select:none;vertical-align:middle}.vxe-tree--checkbox-option.is--checked,.vxe-tree--checkbox-option.is--checked .vxe-checkbox--icon,.vxe-tree--checkbox-option.is--indeterminate,.vxe-tree--checkbox-option.is--indeterminate .vxe-checkbox--icon{color:var(--vxe-ui-font-primary-color)}.vxe-tree--checkbox-option:not(.is--disabled){cursor:pointer}.vxe-tree--checkbox-option:not(.is--disabled):hover .vxe-checkbox--icon{color:var(--vxe-ui-font-primary-color)}.vxe-tree--checkbox-option.is--hidden{cursor:default}.vxe-tree--checkbox-option.is--disabled{color:var(--vxe-ui-font-disabled-color);cursor:not-allowed}.vxe-tree--checkbox-option.is--disabled .vxe-checkbox--icon{color:var(--vxe-ui-input-disabled-color)}.vxe-tree--checkbox-option .vxe-checkbox--label{padding-left:.5em;vertical-align:middle}.vxe-tree--radio-option{cursor:pointer;padding-right:.4em}.vxe-tree--radio-option .vxe-radio--icon{color:var(--vxe-ui-input-border-color);font-size:1.26em;font-weight:700;-webkit-user-select:none;-moz-user-select:none;user-select:none;vertical-align:middle}.vxe-tree--radio-option.is--checked,.vxe-tree--radio-option.is--checked .vxe-radio--icon{color:var(--vxe-ui-font-primary-color)}.vxe-tree--radio-option:not(.is--disabled){cursor:pointer}.vxe-tree--radio-option:not(.is--disabled):hover .vxe-radio--icon{color:var(--vxe-ui-font-primary-color)}.vxe-tree--radio-option.is--disabled{color:var(--vxe-ui-font-disabled-color);cursor:not-allowed}.vxe-tree--radio-option.is--disabled .vxe-radio--icon{color:var(--vxe-ui-input-disabled-color)}.vxe-tree--radio-option .vxe-radio--label{padding-left:.5em;vertical-align:middle}.vxe-tree{font-size:var(--vxe-ui-font-size-default)}.vxe-tree.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-tree.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-tree.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-tree-select{color:var(--vxe-ui-font-color);display:inline-block;position:relative;text-align:left;width:180px}.vxe-tree-select>.vxe-input .vxe-input--inner{cursor:pointer}.vxe-tree-select.is--disabled>.vxe-input .vxe-input--inner{cursor:no-drop}.vxe-tree-select.is--loading>.vxe-input .vxe-input--inner{cursor:progress}.vxe-tree-select>.vxe-input{width:100%}.vxe-tree-select>.vxe-input .vxe-input--suffix-icon>i{display:inline-block;transition:transform .2s ease-in-out}.vxe-tree-select.is--active:not(.is--filter)>.vxe-input{border-color:var(--vxe-ui-font-primary-color)}.vxe-tree-select--readonly{color:var(--vxe-ui-font-color);display:inline-flex}.vxe-tree-select--panel{color:var(--vxe-ui-font-color);display:none;left:0;padding:4px 0;pointer-events:none;position:absolute;text-align:left}.vxe-tree-select--panel:not(.is--transfer){min-width:100%}.vxe-tree-select--panel.is--transfer{position:fixed}.vxe-tree-select--panel.ani--leave{backface-visibility:hidden;display:block;opacity:0;transform:scaleY(.5);transform-origin:center top;transition:transform .3s cubic-bezier(.23,1,.32,1),opacity .3s cubic-bezier(.23,1,.32,1)}.vxe-tree-select--panel.ani--leave[placement=top]{transform-origin:center bottom}.vxe-tree-select--panel.ani--enter{opacity:1;transform:scaleY(1)}.vxe-tree-select--panel-search{display:block}.vxe-tree-select--panel-search .vxe-tree-select-search--input{width:100%}.vxe-tree-select--panel-wrapper{background-color:var(--vxe-ui-layout-background-color);border:1px solid var(--vxe-ui-base-popup-border-color);border-radius:var(--vxe-ui-base-border-radius);box-shadow:var(--vxe-ui-base-popup-box-shadow);display:inline-flex;pointer-events:auto;position:relative}.vxe-tree-select--panel-header{border-bottom:1px solid var(--vxe-ui-base-popup-border-color)}.vxe-tree-select--panel-footer{border-top:1px solid var(--vxe-ui-base-popup-border-color)}.vxe-tree-select--panel-footer,.vxe-tree-select--panel-header{padding:4px 0}.vxe-tree-select-tree--wrapper{max-height:21em;outline:0;overflow:auto;padding:var(--vxe-ui-layout-padding-default);position:relative;width:30em}.vxe-tree-select--tree{width:100%}.vxe-tree-select--tree .vxe-tree--node-item.is-checkbox--checked>.vxe-tree--node-item-inner,.vxe-tree-select--tree .vxe-tree--node-item.is-radio--checked>.vxe-tree--node-item-inner{color:var(--vxe-ui-font-primary-color)}.vxe-tree-select--tree .vxe-tree--node-item-inner{cursor:pointer}.vxe-tree-select,.vxe-tree-select--panel{font-size:var(--vxe-ui-font-size-default)}.vxe-tree-select--panel.size--medium,.vxe-tree-select.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-tree-select--panel.size--small,.vxe-tree-select.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-tree-select--panel.size--mini,.vxe-tree-select.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-upload{color:var(--vxe-ui-font-color);font-family:var(--vxe-ui-font-family);position:relative}.vxe-upload.is--active .vxe-upload--image-action-box{border-color:var(--vxe-ui-font-primary-color)}.vxe-upload.is--active .vxe-upload--file-action-btn>.vxe-button{border-color:var(--vxe-ui-font-primary-color);border-style:var(--vxe-ui-upload-file-button-border-style)}.vxe-upload.show--error .vxe-upload--file-item.is--error,.vxe-upload.show--error .vxe-upload--file-item.is--error:hover .vxe-upload--file-item-name{color:var(--vxe-ui-status-error-color)}.vxe-upload.show--error .vxe-upload--file-item.is--error .vxe-upload--file-item-name{text-decoration:line-through}.vxe-upload--more-popup.is--disabled .vxe-upload--file-action-btn,.vxe-upload--more-popup.is--disabled .vxe-upload--image-action-box,.vxe-upload.is--disabled .vxe-upload--file-action-btn,.vxe-upload.is--disabled .vxe-upload--image-action-box{cursor:no-drop}.vxe-upload--drag-placeholder{align-items:center;background-color:var(--vxe-ui-upload-drag-over-background-color);border:1px dotted var(--vxe-ui-font-lighten-color);border-radius:var(--vxe-ui-base-border-radius);font-size:1.2em;font-weight:700;font-weight:var(--vxe-ui-font-darken-color);height:100%;justify-content:center;left:0;position:absolute;top:0;width:100%;z-index:9}.vxe-upload--drag-placeholder,.vxe-upload--file-list-wrapper.is--horizontal{display:flex;flex-direction:row}.vxe-upload--file-list-wrapper.is--horizontal>.vxe-upload--file-list{display:flex;flex-direction:column;flex-grow:1;justify-content:center}.vxe-upload--file-list-wrapper.is--horizontal>.vxe-upload--file-action{flex-shrink:0}.vxe-upload--file-list{max-height:294px;outline:0;overflow:auto}.vxe-upload--file-item{align-items:center;display:flex;flex-direction:row;line-height:1.5em;margin-bottom:var(--vxe-ui-layout-padding-half);padding:.1em var(--vxe-ui-layout-padding-half);position:relative}.vxe-upload--file-item:hover{background-color:var(--vxe-ui-base-hover-background-color)}.vxe-upload--file-item:hover:not(.is--loading) .vxe-upload--file-item-name{color:var(--vxe-ui-font-primary-color)}.vxe-upload--file-item:last-child{margin-bottom:0}.vxe-upload--file-item.is--loading{color:var(--vxe-ui-input-placeholder-color);cursor:progress}.vxe-upload--file-item.is--preview .vxe-upload--file-item-name{cursor:pointer}.vxe-upload--file-over-more{align-items:center;display:flex;flex-shrink:0;justify-content:center}.vxe-upload--file-over-more .vxe-button{padding-bottom:0;padding-top:0}.vxe-upload--file-action-btn{display:inline-block}.vxe-upload--file-action-btn>.vxe-button{border-style:var(--vxe-ui-upload-file-button-border-style)}.vxe-upload--file-action-button:hover{border-color:var(--vxe-ui-font-primary-color)}.vxe-upload--file-action-tip{color:var(--vxe-ui-input-placeholder-color);font-size:.9em;padding:var(--vxe-ui-layout-padding-half)}.vxe-upload--file-item-error{color:var(--vxe-ui-status-error-color);cursor:help;padding-right:.4em;text-decoration:none}.vxe-upload--file-item-icon{flex-shrink:0;padding-right:.2em}.vxe-upload--file-item-name{flex-grow:1;overflow:hidden;padding:0 .2em;text-overflow:ellipsis;white-space:nowrap}.vxe-upload--file-item-btn-wrapper{display:inline-flex;flex-direction:row;justify-content:center}.vxe-upload--file-item-loading-icon{padding-right:.2em}.vxe-upload--file-item-loading-icon,.vxe-upload--file-item-loading-text{color:var(--vxe-ui-loading-color);flex-shrink:0}.vxe-upload--file-item-corner,.vxe-upload--file-item-download-btn,.vxe-upload--file-item-remove-btn{flex-shrink:0}.vxe-upload--file-item-download-btn,.vxe-upload--file-item-remove-btn{cursor:pointer;padding-left:.5em}.vxe-upload--file-item-download-btn{color:var(--vxe-ui-font-primary-color)}.vxe-upload--file-item-download-btn:hover{color:var(--vxe-ui-font-primary-lighten-color)}.vxe-upload--file-item-remove-btn{color:var(--vxe-ui-status-error-color)}.vxe-upload--file-item-remove-btn:hover{color:var(--vxe-ui-status-error-lighten-color)}.vxe-upload--image-list,.vxe-upload--image-more-list{display:flex;flex-direction:row;flex-wrap:wrap}.vxe-upload--image-action,.vxe-upload--image-item,.vxe-upload--image-over-more{flex-shrink:0;padding:var(--vxe-ui-layout-padding-half);text-align:center}.vxe-upload--image-over-more{align-items:center;display:flex;justify-content:center}.vxe-upload--image-action-icon{font-size:1.2em;padding-bottom:.1em}.vxe-upload--image-action-content{font-size:.9em;padding:0 .15em .5em}.vxe-upload--image-action-box,.vxe-upload--image-item-box{border-radius:var(--vxe-ui-base-border-radius);position:relative}.vxe-upload--image-item-box{align-items:center;border:1px solid var(--vxe-ui-input-border-color);display:flex;flex-direction:row;justify-content:center}.vxe-upload--image-action-box{align-items:center;border:1px var(--vxe-ui-upload-image-button-border-style) var(--vxe-ui-input-border-color);cursor:pointer;display:flex;flex-direction:column;justify-content:center}.vxe-upload--image-action-box:hover{border-color:var(--vxe-ui-font-primary-color);color:var(--vxe-ui-font-primary-color)}.vxe-upload.is--disabled .vxe-upload--file-action-btn,.vxe-upload.is--disabled .vxe-upload--image-action-box{color:var(--vxe-ui-font-disabled-color);cursor:no-drop}.vxe-upload.is--disabled .vxe-upload--image-action-box:hover{border-color:var(--vxe-ui-input-border-color);color:var(--vxe-ui-font-disabled-color)}.vxe-upload--image-item:hover:not(.is--loading) .vxe-upload--image-item-box{border-color:var(--vxe-ui-font-primary-color)}.vxe-upload--image-item:hover:not(.is--loading) .vxe-upload--image-item-box:after{background-color:#0000001a;content:"";height:100%;left:0;pointer-events:none;position:absolute;top:0;width:100%}.vxe-upload--image-item.is--loading .vxe-upload--image-item-box{cursor:progress}.vxe-upload--image-item.is--error .vxe-upload--image-item-box{border-color:var(--vxe-ui-status-error-color)}.vxe-upload--image-item.is--preview .vxe-upload--image-item-box{cursor:pointer}.vxe-upload--image-item-img{border-radius:var(--vxe-ui-base-border-radius);max-height:100%;max-width:100%}.vxe-upload--image-item-loading{align-items:center;background-color:var(--vxe-ui-loading-background-color);color:var(--vxe-ui-loading-color);display:flex;flex-direction:column;height:100%;justify-content:center;left:0;position:absolute;top:0;-webkit-user-select:none;-moz-user-select:none;user-select:none;width:100%;z-index:1}.vxe-upload--image-action-hint{color:var(--vxe-ui-input-placeholder-color);font-size:12px;word-break:break-all}.vxe-upload--image-item-btn-wrapper{display:inline-flex;flex-direction:row;justify-content:center;position:absolute;right:calc(var(--vxe-ui-layout-padding-half)*-1);top:calc(var(--vxe-ui-layout-padding-half)*-1)}.vxe-upload--file-item-,.vxe-upload--image-item-remove-btn{flex-shrink:0}.vxe-upload--image-item-remove-btn{align-items:center;background-color:var(--vxe-ui-status-error-color);border-radius:50%;color:#fff;cursor:pointer;display:flex;flex-direction:row;font-size:.8em;height:1.8em;justify-content:center;width:1.8em;z-index:3}.vxe-upload--image-item-remove-btn:hover{background-color:var(--vxe-ui-status-error-lighten-color)}.vxe-upload--file-message-over-error .vxe-upload--file-message-over-extra{border:1px solid var(--vxe-ui-input-border-color);margin-top:.5em;max-height:160px;outline:0;overflow:auto;padding:var(--vxe-ui-layout-padding-half) var(--vxe-ui-layout-padding-default)}.vxe-upload--file-message-over-error .vxe-upload--file-message-over-extra-item{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vxe-upload,.vxe-upload--more-popup{font-size:var(--vxe-ui-font-size-default)}.vxe-upload .vxe-upload--image-action-box,.vxe-upload .vxe-upload--image-item-box,.vxe-upload--more-popup .vxe-upload--image-action-box,.vxe-upload--more-popup .vxe-upload--image-item-box{height:var(--vxe-ui-upload-image-wh-default);width:var(--vxe-ui-upload-image-wh-default)}.vxe-upload--more-popup.size--medium,.vxe-upload.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-upload--more-popup.size--medium .vxe-upload--image-action-box,.vxe-upload--more-popup.size--medium .vxe-upload--image-item-box,.vxe-upload.size--medium .vxe-upload--image-action-box,.vxe-upload.size--medium .vxe-upload--image-item-box{height:var(--vxe-ui-upload-image-wh-medium);width:var(--vxe-ui-upload-image-wh-medium)}.vxe-upload--more-popup.size--small,.vxe-upload.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-upload--more-popup.size--small .vxe-upload--image-action-box,.vxe-upload--more-popup.size--small .vxe-upload--image-item-box,.vxe-upload.size--small .vxe-upload--image-action-box,.vxe-upload.size--small .vxe-upload--image-item-box{height:var(--vxe-ui-upload-image-wh-small);width:var(--vxe-ui-upload-image-wh-small)}.vxe-upload--more-popup.size--mini,.vxe-upload.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-upload--more-popup.size--mini .vxe-upload--image-action-box,.vxe-upload--more-popup.size--mini .vxe-upload--image-item-box,.vxe-upload.size--mini .vxe-upload--image-action-box,.vxe-upload.size--mini .vxe-upload--image-item-box{height:var(--vxe-ui-upload-image-wh-mini);width:var(--vxe-ui-upload-image-wh-mini)}.vxe-upload--image-more-list .vxe-upload--image-item-box{height:var(--vxe-ui-upload-image-wh-default);width:var(--vxe-ui-upload-image-wh-default)}.vxe-watermark{background-color:transparent;background-position:0 0;background-repeat:repeat;font-size:var(--vxe-ui-font-size-default);height:100%;left:0;overflow:hidden;pointer-events:none;position:absolute;top:0;-webkit-user-select:none;-moz-user-select:none;user-select:none;width:100%;z-index:999999}.vxe-watermark.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-watermark.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-watermark.size--mini{font-size:var(--vxe-ui-font-size-mini)}:root{--vxe-ui-font-family:-apple-system,BlinkMacSystemFont,Segoe UI,PingFang SC,Hiragino Sans GB,Microsoft YaHei,Helvetica Neue,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol;--vxe-ui-font-size-default:14px;--vxe-ui-font-size-medium:14px;--vxe-ui-font-size-small:13px;--vxe-ui-font-size-mini:12px;--vxe-ui-border-radius:4px;--vxe-ui-input-disabled-color:#dcdfe6;--vxe-ui-input-height-default:34px;--vxe-ui-input-height-medium:32px;--vxe-ui-input-height-small:30px;--vxe-ui-input-height-mini:28px;--vxe-ui-table-header-font-color:var(--vxe-ui-font-color);--vxe-ui-table-footer-font-color:var(--vxe-ui-font-color);--vxe-ui-table-border-radius:var(--vxe-ui-border-radius);--vxe-ui-table-border-width:1px;--vxe-ui-table-resizable-line-color:#d9dddf;--vxe-ui-table-resizable-drag-line-color:var(--vxe-ui-font-primary-color);--vxe-ui-table-footer-background-color:var(--vxe-ui-layout-background-color);--vxe-ui-table-tree-node-line-color:#909399;--vxe-ui-table-tree-node-line-style:dotted;--vxe-ui-table-header-font-weight:700;--vxe-ui-table-row-height-default:48px;--vxe-ui-table-row-height-medium:44px;--vxe-ui-table-row-height-small:40px;--vxe-ui-table-row-height-mini:36px;--vxe-ui-table-row-line-height:22px;--vxe-ui-table-column-padding-default:13px 0;--vxe-ui-table-column-padding-medium:11px 0;--vxe-ui-table-column-padding-small:9px 0;--vxe-ui-table-column-padding-mini:7px 0;--vxe-ui-table-column-hover-background-color:#d7effb;--vxe-ui-table-column-current-background-color:#e6f7ff;--vxe-ui-table-column-icon-border-color:#c0c4cc;--vxe-ui-table-column-icon-border-hover-color:#515a6e;--vxe-ui-table-cell-placeholder-color:#c0c4cc;--vxe-ui-table-cell-padding-left:10px;--vxe-ui-table-cell-padding-right:10px;--vxe-ui-table-cell-input-height-default:var(--vxe-ui-table-row-height-default) - 6;--vxe-ui-table-cell-input-height-medium:var(--vxe-ui-table-row-height-medium) - 6;--vxe-ui-table-cell-input-height-small:var(--vxe-ui-table-row-height-small) - 6;--vxe-ui-table-cell-input-height-mini:var(--vxe-ui-table-row-height-mini) - 6;--vxe-ui-table-cell-dirty-width:5px;--vxe-ui-table-cell-dirty-update-color:#f56c6c;--vxe-ui-table-cell-dirty-insert-color:#19a15f;--vxe-ui-table-cell-area-border-color:var(--vxe-ui-font-primary-color);--vxe-ui-table-cell-area-border-width:1px;--vxe-ui-table-cell-area-status-border-width:var(--vxe-ui-table-cell-area-border-width);--vxe-ui-table-cell-main-area-extension-border-color:#fff;--vxe-ui-table-cell-main-area-extension-background-color:var(--vxe-ui-font-primary-color);--vxe-ui-table-cell-extend-area-border-width:2px;--vxe-ui-table-cell-copy-area-border-width:3px;--vxe-ui-table-cell-active-area-border-width:2px;--vxe-ui-table-cell-active-area-background-color:transparent;--vxe-ui-table-cell-copy-area-border-color:var(--vxe-ui-table-cell-area-border-color);--vxe-ui-table-cell-extend-area-border-color:var(--vxe-ui-table-cell-area-border-color);--vxe-ui-table-cell-active-area-border-color:var(--vxe-ui-table-cell-area-border-color);--vxe-ui-table-cell-area-background-color:rgba(64,158,255,.2);--vxe-ui-table-header-active-area-background-color:rgba(64,158,255,.05);--vxe-ui-table-expand-padding-default:16px;--vxe-ui-table-checkbox-range-border-width:1px;--vxe-ui-table-checkbox-range-border-color:#006af1;--vxe-ui-table-checkbox-range-background-color:rgba(50,128,252,.2);--vxe-ui-table-fixed-left-scrolling-box-shadow:8px 0px 10px -5px var(--vxe-ui-table-fixed-scrolling-box-shadow-color);--vxe-ui-table-fixed-right-scrolling-box-shadow:-8px 0px 10px -5px var(--vxe-ui-table-fixed-scrolling-box-shadow-color);--vxe-ui-table-menu-item-width:198px;--vxe-ui-table-menu-background-color:#fff;--vxe-ui-table-validate-error-color:#f56c6c;--vxe-ui-table-validate-error-background-color:var(--vxe-ui-layout-background-color);--vxe-ui-toolbar-custom-active-background-color:#d9dadb}[data-vxe-ui-theme=light]{--vxe-ui-font-color:#606266;--vxe-ui-font-primary-color:#409eff;--vxe-ui-font-lighten-color:#797b80;--vxe-ui-font-darken-color:#47494c;--vxe-ui-font-disabled-color:#bfbfbf;--vxe-ui-base-popup-border-color:#dadce0;--vxe-ui-base-popup-box-shadow:0 0 10px 0 rgba(0,0,0,.16);--vxe-ui-layout-background-color:#fff;--vxe-ui-input-border-color:#dcdfe6;--vxe-ui-input-placeholder-color:#c0c4cc;--vxe-ui-input-disabled-background-color:#f3f3f3;--vxe-ui-loading-background-color:hsla(0,0%,100%,.5);--vxe-ui-table-header-background-color:#f8f8f9;--vxe-ui-table-border-color:#e8eaec;--vxe-ui-table-row-hover-background-color:#f5f7fa;--vxe-ui-table-row-striped-background-color:#fafafa;--vxe-ui-table-row-hover-striped-background-color:#f5f7fa;--vxe-ui-table-row-radio-checked-background-color:#fff3e0;--vxe-ui-table-row-hover-radio-checked-background-color:#ffebbc;--vxe-ui-table-row-checkbox-checked-background-color:#fff3e0;--vxe-ui-table-row-hover-checkbox-checked-background-color:#ffebbc;--vxe-ui-table-row-current-background-color:#e6f7ff;--vxe-ui-table-row-hover-current-background-color:#d7effb;--vxe-ui-table-fixed-scrolling-box-shadow-color:rgba(0,0,0,.12);--vxe-ui-table-drag-over-background-color:rgba(255,255,200,.3)}[data-vxe-ui-theme=dark]{--vxe-ui-font-color:#a0a3a7;--vxe-ui-font-tinge-color:#33353b;--vxe-ui-font-lighten-color:#797b80;--vxe-ui-font-darken-color:#47494c;--vxe-ui-font-disabled-color:#464646;--vxe-ui-font-primary-color:#409eff;--vxe-ui-base-popup-border-color:#424242;--vxe-ui-base-popup-box-shadow:0px 12px 30px 8px rgba(0,0,0,.5);--vxe-ui-layout-background-color:#121212;--vxe-ui-input-border-color:#424242;--vxe-ui-input-placeholder-color:#8d9095;--vxe-ui-input-disabled-background-color:#262727;--vxe-ui-loading-background-color:hsla(0,0%,100%,.1);--vxe-ui-table-header-background-color:#28282a;--vxe-ui-table-border-color:#37373a;--vxe-ui-table-row-hover-background-color:#262727;--vxe-ui-table-row-striped-background-color:#1d1d1d;--vxe-ui-table-row-hover-striped-background-color:#262727;--vxe-ui-table-row-radio-checked-background-color:#604820;--vxe-ui-table-row-hover-radio-checked-background-color:#6e5326;--vxe-ui-table-row-checkbox-checked-background-color:#604820;--vxe-ui-table-row-hover-checkbox-checked-background-color:#6e5326;--vxe-ui-table-row-current-background-color:#18222c;--vxe-ui-table-row-hover-current-background-color:#262727;--vxe-ui-table-fixed-scrolling-box-shadow-color:rgba(0,0,0,.8);--vxe-ui-table-drag-over-background-color:rgba(48,48,0,.3);color-scheme:dark}[class*=vxe-icon--]{direction:ltr;display:inline-block;font-family:Verdana,Arial,Tahoma;font-weight:400;position:relative;-webkit-user-select:none;-moz-user-select:none;user-select:none;vertical-align:middle}[class*=vxe-icon--].rotate45{transform:rotate(45deg)}[class*=vxe-icon--].rotate90{transform:rotate(90deg)}[class*=vxe-icon--].rotate180{transform:rotate(180deg)}.vxe-icon--arrow-bottom,.vxe-icon--arrow-left,.vxe-icon--arrow-right,.vxe-icon--arrow-top,.vxe-icon--calendar,.vxe-icon--caret-bottom,.vxe-icon--caret-left,.vxe-icon--caret-right,.vxe-icon--caret-top,.vxe-icon--check,.vxe-icon--circle-plus,.vxe-icon--close,.vxe-icon--d-arrow-left,.vxe-icon--d-arrow-right,.vxe-icon--dot,.vxe-icon--download,.vxe-icon--edit-outline,.vxe-icon--error,.vxe-icon--eye,.vxe-icon--eye-slash,.vxe-icon--funnel,.vxe-icon--info,.vxe-icon--menu,.vxe-icon--minus,.vxe-icon--more,.vxe-icon--plus,.vxe-icon--print,.vxe-icon--question,.vxe-icon--refresh,.vxe-icon--remove,.vxe-icon--search,.vxe-icon--square,.vxe-icon--success,.vxe-icon--upload,.vxe-icon--warning,.vxe-icon--zoomin,.vxe-icon--zoomout{height:1em;line-height:1em;width:1em}.vxe-icon--arrow-bottom:before,.vxe-icon--arrow-left:before,.vxe-icon--arrow-right:before,.vxe-icon--arrow-top:before,.vxe-icon--calendar:after,.vxe-icon--calendar:before,.vxe-icon--caret-bottom:before,.vxe-icon--caret-left:before,.vxe-icon--caret-right:before,.vxe-icon--caret-top:before,.vxe-icon--check:before,.vxe-icon--circle-plus:after,.vxe-icon--close:before,.vxe-icon--d-arrow-left:after,.vxe-icon--d-arrow-left:before,.vxe-icon--d-arrow-right:after,.vxe-icon--d-arrow-right:before,.vxe-icon--dot:before,.vxe-icon--download:after,.vxe-icon--download:before,.vxe-icon--edit-outline:after,.vxe-icon--edit-outline:before,.vxe-icon--error:after,.vxe-icon--eye-slash:after,.vxe-icon--eye-slash:before,.vxe-icon--eye:before,.vxe-icon--funnel:after,.vxe-icon--funnel:before,.vxe-icon--info:after,.vxe-icon--minus:before,.vxe-icon--more:before,.vxe-icon--plus:before,.vxe-icon--print:after,.vxe-icon--print:before,.vxe-icon--question:after,.vxe-icon--refresh:after,.vxe-icon--refresh:before,.vxe-icon--remove:after,.vxe-icon--search:after,.vxe-icon--search:before,.vxe-icon--square:before,.vxe-icon--success:after,.vxe-icon--upload:after,.vxe-icon--upload:before,.vxe-icon--warning:after,.vxe-icon--zoomin:after,.vxe-icon--zoomin:before,.vxe-icon--zoomout:after,.vxe-icon--zoomout:before{content:"";position:absolute}.vxe-icon--square:before{height:.9em;left:.05em;top:.05em;width:.9em}.vxe-icon--square:before,.vxe-icon--zoomin{border:.1em solid;border-color:inherit}.vxe-icon--zoomin{background-color:var(--vxe-ui-layout-background-color)}.vxe-icon--zoomin:after,.vxe-icon--zoomin:before{background-color:inherit}.vxe-icon--zoomin:before{height:.4em;left:-.1em;top:.2em;width:1.1em}.vxe-icon--zoomin:after{height:1.1em;left:.2em;top:-.1em;width:.4em}.vxe-icon--zoomout{position:relative}.vxe-icon--zoomout:before{right:0;top:0}.vxe-icon--zoomout:after,.vxe-icon--zoomout:before{border:.1em solid;border-color:inherit;height:.7em;width:.7em}.vxe-icon--zoomout:after{background-color:var(--vxe-ui-layout-background-color);bottom:.1em;left:.1em}.vxe-icon--menu:before{box-shadow:0 -.36em,-.36em -.36em,.36em -.36em,inset 0 0 0 1em,-.36em 0,.36em 0,0 .36em,-.36em .36em,.36em .36em;content:"";display:inline-block;height:.22em;margin:.26em;width:.22em}.vxe-icon--caret-bottom:before,.vxe-icon--caret-left:before,.vxe-icon--caret-right:before,.vxe-icon--caret-top:before{border:.4em solid transparent}.vxe-icon--caret-top:before{border-bottom-color:inherit;bottom:.3em;left:.1em}.vxe-icon--caret-bottom:before{border-top-color:inherit;left:.1em;top:.3em}.vxe-icon--caret-left:before{border-right-color:inherit;bottom:.1em;right:.3em}.vxe-icon--caret-right:before{border-left-color:inherit;bottom:.1em;left:.3em}.vxe-icon--arrow-bottom:before,.vxe-icon--arrow-left:before,.vxe-icon--arrow-right:before,.vxe-icon--arrow-top:before{border-bottom:.15em solid transparent;border-left:.15em solid transparent;border-radius:.15em;border-right-color:inherit;border-right-style:solid;border-right-width:.15em;border-top-color:inherit;border-top-style:solid;border-top-width:.15em;height:.7em;left:.14em;top:.4em;transform:rotate(-45deg);width:.7em}.vxe-icon--arrow-bottom:before{left:.14em;top:0;transform:rotate(135deg)}.vxe-icon--arrow-left:before{left:.35em;top:.18em;transform:rotate(-135deg)}.vxe-icon--arrow-right:before{left:0;top:.18em;transform:rotate(45deg)}.vxe-icon--d-arrow-left:before,.vxe-icon--d-arrow-right:before{left:.15em}.vxe-icon--d-arrow-left:after,.vxe-icon--d-arrow-right:after{left:.58em}.vxe-icon--d-arrow-left:after,.vxe-icon--d-arrow-left:before,.vxe-icon--d-arrow-right:after,.vxe-icon--d-arrow-right:before{border-bottom:.15em solid transparent;border-left-color:inherit;border-left-style:solid;border-left-width:.15em;border-radius:.15em;border-right:.15em solid transparent;border-top-color:inherit;border-top-style:solid;border-top-width:.15em;height:.7em;top:.18em;transform:rotate(-45deg);width:.7em}.vxe-icon--d-arrow-right:after,.vxe-icon--d-arrow-right:before{transform:rotate(135deg)}.vxe-icon--d-arrow-right:before{left:-.25em}.vxe-icon--d-arrow-right:after{left:.18em}.vxe-icon--funnel:before{border-bottom:.5em solid transparent;border-left:.5em solid transparent;border-right:.5em solid transparent;border-top-color:inherit;border-top-style:solid;border-top-width:.5em;left:0;top:.05em}.vxe-icon--funnel:after{border-right-color:inherit;border-style:solid;border-width:0 .2em 0 0;height:.5em;left:.41em;top:.4em;width:0}.vxe-icon--edit-outline:before{border:.1em solid;border-color:inherit;border-radius:.2em;height:.84em;left:.02em;top:.1em;width:.86em}.vxe-icon--edit-outline:after{border-color:inherit;border-radius:0 0 80% 80%;border-style:solid;border-width:0 0 0 .22em;bottom:.2em;height:.8em;left:.6em;transform:rotate(45deg);width:0}.vxe-icon--more:before{content:"...";font-weight:700;left:.1em;line-height:.5em;top:0}.vxe-icon--plus:before{bottom:-.1em;content:"+";font-size:1.6em;left:-.12em;line-height:1em}.vxe-icon--check:before{border-bottom-color:inherit;border-bottom-style:solid;border-bottom-width:.15em;border-left:.15em solid transparent;border-radius:.15em;border-right-color:inherit;border-right-style:solid;border-right-width:.15em;border-top:.15em solid transparent;bottom:.2em;height:.9em;left:.25em;transform:rotate(45deg);width:.5em}.vxe-icon--close:before{bottom:-.16em;content:"+";font-size:1.8em;left:-.1em;line-height:1em;transform:rotate(45deg)}.vxe-icon--minus:before{bottom:0;content:"\\2500";font-size:1.2em;left:0;line-height:.9em;text-align:center;width:100%}.vxe-icon--refresh{border-left-color:transparent!important;border-radius:50%;border-right-color:transparent!important;border-style:solid;border-width:.1em}.vxe-icon--refresh:before{left:50%;top:0;transform:translate(50%) rotate(-45deg)}.vxe-icon--refresh:after{bottom:0;right:50%;transform:translate(-50%) rotate(135deg)}.vxe-icon--refresh:after,.vxe-icon--refresh:before{border-bottom:.25em solid transparent;border-left:.25em solid transparent;border-right:.25em solid transparent;border-top-style:solid;border-top-width:.25em;height:0;width:0}.vxe-icon--refresh.roll{animation:a 1s linear infinite}.vxe-icon--circle-plus:before,.vxe-icon--error:before,.vxe-icon--info:before,.vxe-icon--question:before,.vxe-icon--remove:before,.vxe-icon--success:before,.vxe-icon--warning:before{border:.5em solid;border-color:inherit;border-radius:50%;content:"";left:0;position:absolute;top:0;transform:scale(.95)}.vxe-icon--info:after,.vxe-icon--question:after,.vxe-icon--warning:after{bottom:0;color:var(--vxe-ui-layout-background-color);left:0;text-align:center;transform:rotate(-10deg) scale(.75);width:100%}.vxe-icon--question:after{content:"?"}.vxe-icon--info:after{content:"\\a1"}.vxe-icon--warning:after{content:"!"}.vxe-icon--success:after{bottom:0;color:var(--vxe-ui-layout-background-color);content:"\\2713";font-size:.65em;left:.25em}.vxe-icon--circle-plus:after{content:"+";font-size:.8em;line-height:1.4em}.vxe-icon--circle-plus:after,.vxe-icon--remove:after{bottom:0;color:var(--vxe-ui-layout-background-color);left:0;text-align:center;width:100%}.vxe-icon--remove:after{content:"\\2500";font-size:.7em;line-height:1.5em}.vxe-icon--error:after{bottom:0;color:var(--vxe-ui-layout-background-color);content:"\\d7";font-size:.8em;left:0;line-height:1.4em;text-align:center;width:100%}.vxe-icon--download,.vxe-icon--upload{overflow:hidden}.vxe-icon--download:before,.vxe-icon--upload:before{border:0 solid;border-color:inherit;left:0;width:1em}.vxe-icon--download:after,.vxe-icon--upload:after{font-size:2em;text-align:center;width:100%}.vxe-icon--upload:before{border-top-width:.1em;top:.1em}.vxe-icon--upload:after{content:"\\2191";left:0;top:.15em}.vxe-icon--download:before{border-bottom-width:.1em;bottom:.05em}.vxe-icon--download:after{bottom:.15em;content:"\\2191";left:0;transform:rotate(180deg)}.vxe-icon--eye-slash:before,.vxe-icon--eye:before{border:.1em solid;border-color:inherit;border-radius:50%;content:"\\25cf";height:.68em;left:0;line-height:.25em;text-align:center;top:.16em;width:1em}.vxe-icon--eye-slash:after{border-color:inherit;border-style:solid;border-width:0 0 0 .1em;height:1.2em;left:.45em;top:-.1em;transform:rotate(45deg);width:0}.vxe-icon--calendar:before{border-color:inherit;border-radius:.1em .1em 0 0;border-style:solid;border-width:.2em .1em .1em;height:.8em;left:0;top:.15em;width:1em}.vxe-icon--calendar:after{border-color:inherit;border-style:solid;border-width:0 .1em;height:.3em;left:.2em;top:0;width:.6em}.vxe-icon--dot:before{border:.25em solid;border-color:inherit;border-radius:50%;left:.25em;top:.25em}.vxe-icon--print{border-color:transparent!important;border-radius:.3em .3em 0 0;border-style:solid;border-width:.2em 0;box-shadow:inset 0 0 0 .1em}.vxe-icon--print:before{height:.3em;top:-.2em}.vxe-icon--print:after,.vxe-icon--print:before{box-shadow:inset 0 0 0 .1em;left:.2em;width:.6em}.vxe-icon--print:after{background-color:var(--vxe-ui-layout-background-color);bottom:-.2em;height:.6em}.vxe-icon--search:before{border:.15em solid;border-color:inherit;border-radius:50%;height:.8em;left:0;top:0;width:.8em}.vxe-icon--search:after{border-color:inherit;border-style:solid;border-width:.15em 0 0;height:0;left:.6em;top:.75em;transform:rotate(45deg);width:.35em}.vxe-icon-warnion-circle-fill:before{content:"\\e848"}@font-face{font-family:vxetableiconfont;src:url(data:application/x-font-woff2;charset=utf-8;base64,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) format("woff2"),url(data:font/woff;base64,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) format("woff"),url(data:font/ttf;base64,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ACMAAQAAAAAAAwAQACoAAQAAAAAABAAQADoAAQAAAAAABQALAEoAAQAAAAAABgAQAFUAAQAAAAAACgArAGUAAQAAAAAACwATAJAAAwABBAkAAAAmAKMAAwABBAkAAQAgAMkAAwABBAkAAgAOAOkAAwABBAkAAwAgAPcAAwABBAkABAAgARcAAwABBAkABQAWATcAAwABBAkABgAgAU0AAwABBAkACgBWAW0AAwABBAkACwAmAcNDcmVhdGVkIGJ5IGljb25mb250dnhldGFibGVpY29uZm9udFJlZ3VsYXJ2eGV0YWJsZWljb25mb250dnhldGFibGVpY29uZm9udFZlcnNpb24gMS4wdnhldGFibGVpY29uZm9udEdlbmVyYXRlZCBieSBzdmcydHRmIGZyb20gRm9udGVsbG8gcHJvamVjdC5odHRwOi8vZm9udGVsbG8uY29tAEMAcgBlAGEAdABlAGQAIABiAHkAIABpAGMAbwBuAGYAbwBuAHQAdgB4AGUAdABhAGIAbABlAGkAYwBvAG4AZgBvAG4AdABSAGUAZwB1AGwAYQByAHYAeABlAHQAYQBiAGwAZQBpAGMAbwBuAGYAbwBuAHQAdgB4AGUAdABhAGIAbABlAGkAYwBvAG4AZgBvAG4AdABWAGUAcgBzAGkAbwBuACAAMQAuADAAdgB4AGUAdABhAGIAbABlAGkAYwBvAG4AZgBvAG4AdABHAGUAbgBlAHIAYQB0AGUAZAAgAGIAeQAgAHMAdgBnADIAdAB0AGYAIABmAHIAbwBtACAARgBvAG4AdABlAGwAbABvACAAcAByAG8AagBlAGMAdAAuAGgAdAB0AHAAOgAvAC8AZgBvAG4AdABlAGwAbABvAC4AYwBvAG0AAAIAAAAAAAAACgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAECAQMBBAEFAQYBBwEIAQkBCgELAQwBDQEOAQ8BEAERARIBEwEUARUBFgEXARgBGQEaARsBHAEdAR4BHwEgASEAB2FkZC1zdWIEc3dhcARzb3J0B25vLWRyb3AEZWRpdBRxdWVzdGlvbi1jaXJjbGUtZmlsbA1yYWRpby1jaGVja2VkEnJhZGlvLWNoZWNrZWQtZmlsbAVwcmludBVjaGVja2JveC1jaGVja2VkLWZpbGwNY3VzdG9tLWNvbHVtbg9yYWRpby11bmNoZWNrZWQKY2FyZXQtZG93bghjYXJldC11cAtjYXJldC1yaWdodApjYXJldC1sZWZ0CmZ1bGxzY3JlZW4IbWluaW1pemUSY2hlY2tib3gtdW5jaGVja2VkBmZ1bm5lbAhkb3dubG9hZAdzcGlubmVyC2Fycm93LXJpZ2h0BnJlcGVhdAtkcmFnLWhhbmRsZRtjaGVja2JveC1pbmRldGVybWluYXRlLWZpbGwGdXBsb2FkD2ZpeGVkLWxlZnQtZmlsbApmaXhlZC1sZWZ0EGZpeGVkLXJpZ2h0LWZpbGwLZml4ZWQtcmlnaHQAAA==) format("truetype")}@keyframes a{0%{transform:rotate(0)}to{transform:rotate(1turn)}}[class*=vxe-table-icon-]{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:vxetableiconfont!important;font-size:1.1em;font-style:normal;font-weight:400;line-height:1em}[class*=vxe-table-icon-].animat,[class*=vxe-table-icon-].roll{display:inline-block}[class*=vxe-table-icon-].animat{transition:transform .25s ease-in-out}[class*=vxe-table-icon-].rotate45{transform:rotate(45deg)}[class*=vxe-table-icon-].rotate90{transform:rotate(90deg)}[class*=vxe-table-icon-].rotate180{transform:rotate(180deg)}[class*=vxe-table-icon-].roll{animation:a 1s linear infinite}[class*=vxe-table-icon-].theme--primary{color:var(--vxe-ui-font-primary-color)}[class*=vxe-table-icon-].theme--success{color:var(--vxe-ui-status-success-color)}[class*=vxe-table-icon-].theme--info{color:var(--vxe-ui-status-info-color)}[class*=vxe-table-icon-].theme--warning{color:var(--vxe-ui-status-warning-color)}[class*=vxe-table-icon-].theme--danger{color:var(--vxe-ui-status-danger-color)}[class*=vxe-table-icon-].theme--error{color:var(--vxe-ui-status-error-color)}.vxe-table-icon-add-sub:before{content:"\\e6bc"}.vxe-table-icon-swap:before{content:"\\e7f3"}.vxe-table-icon-sort:before{content:"\\e93e"}.vxe-table-icon-no-drop:before{content:"\\e658"}.vxe-table-icon-edit:before{content:"\\e66e"}.vxe-table-icon-question-circle-fill:before{content:"\\e690"}.vxe-table-icon-radio-checked:before{content:"\\e75b"}.vxe-table-icon-radio-checked-fill:before{content:"\\e763"}.vxe-table-icon-print:before{content:"\\eba0"}.vxe-table-icon-checkbox-checked-fill:before{content:"\\e67d"}.vxe-table-icon-custom-column:before{content:"\\e62d"}.vxe-table-icon-radio-unchecked:before{content:"\\e7c9"}.vxe-table-icon-caret-down:before{content:"\\e8ed"}.vxe-table-icon-caret-up:before{content:"\\e8ee"}.vxe-table-icon-caret-right:before{content:"\\e8ef"}.vxe-table-icon-caret-left:before{content:"\\e8f0"}.vxe-table-icon-fullscreen:before{content:"\\e70e"}.vxe-table-icon-minimize:before{content:"\\e749"}.vxe-table-icon-checkbox-unchecked:before{content:"\\e727"}.vxe-table-icon-funnel:before{content:"\\e8ec"}.vxe-table-icon-download:before{content:"\\e61a"}.vxe-table-icon-spinner:before{content:"\\e601"}.vxe-table-icon-arrow-right:before{content:"\\e743"}.vxe-table-icon-repeat:before{content:"\\ea4a"}.vxe-table-icon-drag-handle:before{content:"\\e64e"}.vxe-table-icon-checkbox-indeterminate-fill:before{content:"\\e8c4"}.vxe-table-icon-upload:before{content:"\\e683"}.vxe-table-icon-fixed-left-fill:before{content:"\\e9b9"}.vxe-table-icon-fixed-left:before{content:"\\e9ba"}.vxe-table-icon-fixed-right-fill:before{content:"\\f290"}.vxe-table-icon-fixed-right:before{content:"\\f291"}.vxe-table-custom--option{display:flex;flex-direction:row;position:relative}.vxe-table-custom--option.active--drag-origin{opacity:.5}.vxe-table-custom--option.active--drag-target[drag-pos=top]:after{display:block;top:-2px}.vxe-table-custom--option.active--drag-target[drag-pos=bottom]:after{bottom:-2px;display:block}.vxe-table-custom--option:first-child[drag-pos=top]:after{top:0}.vxe-table-custom--option:last-child[drag-pos=bottom]:after{bottom:0}.vxe-table-custom--option:after{background-color:var(--vxe-ui-font-primary-color);content:"";display:none;height:3px;left:-1px;position:absolute;width:calc(100% + 1px);z-index:9}.vxe-table-custom--option:last-child:after{width:100%}.vxe-table-custom-wrapper{background-color:var(--vxe-ui-layout-background-color);border:1px solid var(--vxe-ui-table-border-color);border-radius:var(--vxe-ui-border-radius);box-shadow:var(--vxe-ui-base-popup-box-shadow);display:none;flex-direction:column;position:absolute;text-align:left;z-index:10}.vxe-table-custom-wrapper.placement--top-left{left:2px;top:2px}.vxe-table-custom-wrapper.placement--top-right{right:2px;top:2px}.vxe-table-custom-wrapper.placement--bottom-left{bottom:2px;left:2px}.vxe-table-custom-wrapper.placement--bottom-right{bottom:2px;right:2px}.vxe-table-custom-wrapper.placement--left{left:2px}.vxe-table-custom-wrapper.placement--right{right:2px}.vxe-table-custom-wrapper.placement--left,.vxe-table-custom-wrapper.placement--right{height:calc(100% - 4px);top:2px}.vxe-table-custom-wrapper.is--active{display:flex}.vxe-table-custom--body{display:block;flex-grow:1;overflow-x:hidden;overflow-y:auto}.vxe-table-custom--panel-list{list-style-type:none;margin:0;padding:0}.vxe-table-custom--panel-list>li{max-width:26em;min-width:17em;padding:.2em 1em}.vxe-table-custom--panel-list>li.level--2{padding-left:3.5em}.vxe-table-custom--panel-list>li.level--2 .vxe-checkbox--icon{left:1.8em}.vxe-table-custom--panel-list>li.level--3{padding-left:4.5em}.vxe-table-custom--panel-list>li.level--3 .vxe-checkbox--icon{left:2.8em}.vxe-table-custom--panel-list>li.level--4{padding-left:5.5em}.vxe-table-custom--panel-list>li.level--4 .vxe-checkbox--icon{left:3.8em}.vxe-table-custom--panel-list>li.level--5{padding-left:6.5em}.vxe-table-custom--panel-list>li.level--5 .vxe-checkbox--icon{left:4.8em}.vxe-table-custom--panel-list>li.level--6{padding-left:7.5em}.vxe-table-custom--panel-list>li.level--6 .vxe-checkbox--icon{left:5.8em}.vxe-table-custom--panel-list>li.level--7{padding-left:8.5em}.vxe-table-custom--panel-list>li.level--7 .vxe-checkbox--icon{left:6.8em}.vxe-table-custom--panel-list>li.level--8{padding-left:9.5em}.vxe-table-custom--panel-list>li.level--8 .vxe-checkbox--icon{left:7.8em}.vxe-table-custom--header{border-bottom:1px solid var(--vxe-ui-base-popup-border-color);flex-shrink:0;font-weight:700;padding:.28em 0;-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-table-custom--panel-list{padding:.2em 0}.vxe-table-custom--panel-list .vxe-table-custom--checkbox-option:hover{background-color:var(--vxe-ui-table-row-hover-background-color)}.vxe-table-custom--footer-buttons{border-top:1px solid var(--vxe-ui-base-popup-border-color);display:flex;flex-direction:row;flex-shrink:0;width:100%}.vxe-table-custom--footer-buttons button{flex-grow:1;height:2.8em}.vxe-table-custom--checkbox-option .vxe-checkbox--icon{color:var(--vxe-ui-input-border-color);font-size:1.34em;font-weight:700;-webkit-user-select:none;-moz-user-select:none;user-select:none;vertical-align:middle}.vxe-table-custom--checkbox-option.is--checked,.vxe-table-custom--checkbox-option.is--checked .vxe-checkbox--icon,.vxe-table-custom--checkbox-option.is--indeterminate,.vxe-table-custom--checkbox-option.is--indeterminate .vxe-checkbox--icon{color:var(--vxe-ui-font-primary-color)}.vxe-table-custom--checkbox-option:not(.is--disabled){cursor:pointer}.vxe-table-custom--checkbox-option:not(.is--disabled):hover .vxe-checkbox--icon{color:var(--vxe-ui-font-primary-color)}.vxe-table-custom--checkbox-option.is--hidden{cursor:default}.vxe-table-custom--checkbox-option.is--disabled{color:var(--vxe-ui-font-disabled-color);cursor:not-allowed}.vxe-table-custom--checkbox-option.is--disabled .vxe-checkbox--icon{color:var(--vxe-ui-input-disabled-color)}.vxe-table-custom--checkbox-option .vxe-checkbox--label{padding-left:.5em;vertical-align:middle}.vxe-table-custom--checkbox-option,.vxe-table-custom--sort-option{flex-shrink:0;padding-right:.4em;-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-table-custom--sort-option{align-items:center;display:flex;flex-direction:row;justify-content:center}.vxe-table-custom--sort-btn{padding-left:.2em;padding-right:.4em}.vxe-table-custom--sort-btn:not(.is--disabled){cursor:grab}.vxe-table-custom--sort-btn:not(.is--disabled):active{cursor:grabbing}.vxe-table-custom--sort-btn:not(.is--disabled):hover{color:var(--vxe-ui-font-primary-color)}.vxe-table-custom--sort-btn.is--disabled{color:var(--vxe-ui-input-disabled-color);cursor:not-allowed}.vxe-table-custom--checkbox-label{flex-grow:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vxe-table-custom--fixed-option{align-items:center;display:flex;flex-direction:row;flex-shrink:0;padding-left:.5em;-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-table-custom-popup--body{height:100%;outline:0;overflow:auto}.vxe-table-custom-popup--table-wrapper{border-bottom:1px solid var(--vxe-ui-table-border-color)}.vxe-table-custom-popup--table-wrapper table{border:0;border-collapse:separate;border-spacing:0;table-layout:fixed;width:100%;word-break:break-all}.vxe-table-custom-popup--table-wrapper table th{background-color:var(--vxe-ui-table-header-background-color);border-bottom:1px solid var(--vxe-ui-table-border-color);position:sticky;text-align:left;top:0;z-index:5}.vxe-table-custom-popup--table-wrapper table td,.vxe-table-custom-popup--table-wrapper table th{border-left:1px solid var(--vxe-ui-table-border-color);border-top:1px solid var(--vxe-ui-table-border-color)}.vxe-table-custom-popup--table-wrapper table tr:first-child td{border-top:0}.vxe-table-custom-popup--table-wrapper table tr:hover{background-color:var(--vxe-ui-table-row-hover-background-color)}.vxe-table-custom-popup--table-wrapper table td,.vxe-table-custom-popup--table-wrapper table th{height:44px;padding:0 .6em}.vxe-table-custom-popup--table-wrapper table td:last-child,.vxe-table-custom-popup--table-wrapper table th:last-child{border-right:1px solid var(--vxe-ui-table-border-color)}.vxe-table-custom-popup--drag-hint{background-color:var(--vxe-ui-layout-background-color);border-radius:var(--vxe-ui-border-radius);box-shadow:0 0 10px #0003;display:none;left:0;max-width:300px;padding:.6em 1em .6em 1.6em;pointer-events:none;position:absolute;top:0;-webkit-user-select:none;-moz-user-select:none;user-select:none;z-index:11}.vxe-table-custom-popup--drag-hint,.vxe-table-custom-popup--name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vxe-table-custom-popup--row.level--2 .vxe-table-custom-popup--name{padding-left:24px}.vxe-table-custom-popup--row.level--3 .vxe-table-custom-popup--name{padding-left:48px}.vxe-table-custom-popup--row.level--4 .vxe-table-custom-popup--name{padding-left:72px}.vxe-table-custom-popup--row.level--5 .vxe-table-custom-popup--name{padding-left:96px}.vxe-table-custom-popup--row.level--6 .vxe-table-custom-popup--name{padding-left:120px}.vxe-table-custom-popup--row.level--7 .vxe-table-custom-popup--name{padding-left:144px}.vxe-table-custom-popup--row.level--8 .vxe-table-custom-popup--name{padding-left:168px}.vxe-table-custom-popup--row.level--9 .vxe-table-custom-popup--name{padding-left:192px}.vxe-table-custom-popup--column-item{position:relative}.vxe-table-custom-popup--column-item.col--fixed,.vxe-table-custom-popup--column-item.col--resizable,.vxe-table-custom-popup--column-item.col--sort,.vxe-table-custom-popup--column-item.col--visible{text-align:center}.vxe-table-custom-popup--column-item.col--resizable>.vxe-input,.vxe-table-custom-popup--column-item.col--resizable>.vxe-number-input{width:100%}.vxe-table-custom-popup--row.active--drag-origin .vxe-table-custom-popup--column-item{opacity:.5}.vxe-table-custom-popup--row.active--drag-target[drag-pos=top] .vxe-table-custom-popup--column-item:after{display:block;top:-2px}.vxe-table-custom-popup--row.active--drag-target[drag-pos=bottom] .vxe-table-custom-popup--column-item:after{bottom:-2px;display:block}.vxe-table-custom-popup--row:first-child[drag-pos=top] .vxe-table-custom-popup--column-item:after{top:0}.vxe-table-custom-popup--row:last-child[drag-pos=bottom] .vxe-table-custom-popup--column-item:after{bottom:0}.vxe-table-custom-popup--column-item:after{background-color:var(--vxe-ui-font-primary-color);content:"";display:none;height:2px;left:-1px;position:absolute;width:calc(100% + 1px);z-index:9}.vxe-table-custom-popup--column-item:last-child:after{width:100%}.vxe-table-custom--list-move{transition:transform .35s}.vxe-table-custom-popup--column-sort-btn{font-size:1.2em;padding:.2em .5em}.vxe-table-custom-popup--column-sort-btn:not(.is--disabled){cursor:grab}.vxe-table-custom-popup--column-sort-btn:not(.is--disabled):hover{color:var(--vxe-ui-font-primary-color)}.vxe-table-custom-popup--column-sort-btn:not(.is--disabled):active{cursor:grabbing}.vxe-table-custom-popup--column-sort-btn.is--disabled{color:var(--vxe-ui-input-disabled-color);cursor:not-allowed}.vxe-table-custom-popup--table-sort-help-icon,.vxe-table-custom-popup--table-sort-help-title{vertical-align:middle}.vxe-table-custom-popup--table-sort-help-icon{cursor:help;margin-left:5px}.vxe-table-custom-popup--table-col-seq,.vxe-table-custom-popup--table-col-sort{width:80px}.vxe-table-custom-popup--table-col-title{min-width:120px}.vxe-table-custom-popup--table-col-width{width:140px}.vxe-table-custom-popup--table-col-fixed{width:200px}.vxe-table-export--panel-column>ul{list-style-type:none;margin:0;outline:0;overflow:auto;padding:0;-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-table-export--panel-column>ul>li{cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vxe-table-export--panel .vxe-table-export--panel-table{border:0;table-layout:fixed;width:100%}.vxe-table-export--panel .vxe-table-export--panel-table tr td{padding:0 10px}.vxe-table-export--panel .vxe-table-export--panel-table tr td:first-child{font-weight:700;padding:8px 10px;text-align:right;width:30%}.vxe-table-export--panel .vxe-table-export--panel-table tr td:nth-child(2){width:70%}.vxe-table-export--panel .vxe-table-export--panel-table tr td>.vxe-input,.vxe-table-export--panel .vxe-table-export--panel-table tr td>.vxe-select{width:80%}.vxe-table-export--panel .vxe-table-export--panel-table tr td>.vxe-table-export--panel-option-row{padding:.25em 0}.vxe-table-export--panel .vxe-table-export--panel-column{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-border-radius);margin:3px 0;-webkit-user-select:none;-moz-user-select:none;user-select:none;width:80%}.vxe-table-export--panel .vxe-table-export--panel-column>ul>li{padding:.2em 1em}.vxe-table-export--panel .vxe-table-export--panel-column>ul>li.level--2{padding-left:3.5em}.vxe-table-export--panel .vxe-table-export--panel-column>ul>li.level--2 .vxe-checkbox--icon{left:1.8em}.vxe-table-export--panel .vxe-table-export--panel-column>ul>li.level--3{padding-left:4.5em}.vxe-table-export--panel .vxe-table-export--panel-column>ul>li.level--3 .vxe-checkbox--icon{left:2.8em}.vxe-table-export--panel .vxe-table-export--panel-column>ul>li.level--4{padding-left:5.5em}.vxe-table-export--panel .vxe-table-export--panel-column>ul>li.level--4 .vxe-checkbox--icon{left:3.8em}.vxe-table-export--panel .vxe-table-export--panel-column>ul>li.level--5{padding-left:6.5em}.vxe-table-export--panel .vxe-table-export--panel-column>ul>li.level--5 .vxe-checkbox--icon{left:4.8em}.vxe-table-export--panel .vxe-table-export--panel-column>ul>li.level--6{padding-left:7.5em}.vxe-table-export--panel .vxe-table-export--panel-column>ul>li.level--6 .vxe-checkbox--icon{left:5.8em}.vxe-table-export--panel .vxe-table-export--panel-column>ul>li.level--7{padding-left:8.5em}.vxe-table-export--panel .vxe-table-export--panel-column>ul>li.level--7 .vxe-checkbox--icon{left:6.8em}.vxe-table-export--panel .vxe-table-export--panel-column>ul>li.level--8{padding-left:9.5em}.vxe-table-export--panel .vxe-table-export--panel-column>ul>li.level--8 .vxe-checkbox--icon{left:7.8em}.vxe-table-export--panel .vxe-table-export--panel-column .vxe-table-export--panel-column-header{background-color:var(--vxe-ui-table-header-background-color);border-bottom:1px solid var(--vxe-ui-table-border-color);font-weight:700;padding:.1em 0}.vxe-table-export--panel .vxe-table-export--panel-column .vxe-table-export--panel-column-body{max-height:17.6em;min-height:10em;padding:.2em 0}.vxe-table-export--panel .vxe-table-export--panel-btns{padding:.8em .25em .25em;text-align:right}.vxe-table-export--panel .vxe-table-export--selected--file{overflow:hidden;padding-right:40px;position:relative;text-overflow:ellipsis;-webkit-user-select:none;-moz-user-select:none;user-select:none;white-space:nowrap}.vxe-table-export--panel .vxe-table-export--selected--file>i{cursor:pointer;display:none;font-size:16px;position:absolute;right:15px;top:50%;transform:translateY(-50%)}.vxe-table-export--panel .vxe-table-export--selected--file:hover{color:var(--vxe-ui-font-primary-color)}.vxe-table-export--panel .vxe-table-export--selected--file:hover>i{display:block}.vxe-table-export--panel .vxe-table-export--select--file{background-color:var(--vxe-ui-layout-background-color);border:1px dashed var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-border-radius);color:inherit;cursor:pointer;outline:0;padding:6px 34px;-webkit-user-select:none;-moz-user-select:none;user-select:none;width:80%}.vxe-table-export--panel .vxe-table-export--select--file:focus{border-color:var(--vxe-ui-font-primary-color);box-shadow:0 0 .25em 0 var(--vxe-ui-font-primary-color)}.vxe-table-export--panel .vxe-table-export--select--file:hover{border-color:var(--vxe-ui-font-primary-color);color:var(--vxe-ui-font-primary-color)}.vxe-table-export--panel-column-option .vxe-checkbox--icon{color:var(--vxe-ui-input-border-color);font-size:1.34em;font-weight:700;-webkit-user-select:none;-moz-user-select:none;user-select:none;vertical-align:middle}.vxe-table-export--panel-column-option.is--checked,.vxe-table-export--panel-column-option.is--checked .vxe-checkbox--icon,.vxe-table-export--panel-column-option.is--indeterminate,.vxe-table-export--panel-column-option.is--indeterminate .vxe-checkbox--icon{color:var(--vxe-ui-font-primary-color)}.vxe-table-export--panel-column-option:not(.is--disabled){cursor:pointer}.vxe-table-export--panel-column-option:not(.is--disabled):hover .vxe-checkbox--icon{color:var(--vxe-ui-font-primary-color)}.vxe-table-export--panel-column-option.is--hidden{cursor:default}.vxe-table-export--panel-column-option.is--disabled{color:var(--vxe-ui-font-disabled-color);cursor:not-allowed}.vxe-table-export--panel-column-option.is--disabled .vxe-checkbox--icon{color:var(--vxe-ui-input-disabled-color)}.vxe-table-export--panel-column-option .vxe-checkbox--label{padding-left:.5em;vertical-align:middle}.vxe-cell--filter{display:inline-block;line-height:0;padding:0 .1em 0 .2em;text-align:center;vertical-align:middle}.vxe-cell--filter.col--filter .vxe-filter--btn{color:var(--vxe-ui-font-color)}.vxe-cell--filter .vxe-filter--btn{color:var(--vxe-ui-table-column-icon-border-color);cursor:pointer}.vxe-cell--filter .vxe-filter--btn:hover{color:var(--vxe-ui-font-color)}.is--filter-active .vxe-cell--filter .vxe-filter--btn{color:var(--vxe-ui-font-primary-color)}.vxe-table--filter-wrapper{background-color:var(--vxe-ui-layout-background-color);border:1px solid var(--vxe-ui-base-popup-border-color);border-radius:var(--vxe-ui-border-radius);box-shadow:var(--vxe-ui-base-popup-box-shadow);display:none;min-width:100px;position:absolute;top:0;z-index:7}.vxe-table--filter-wrapper:not(.is--multiple){text-align:center}.vxe-table--filter-wrapper.is--active{display:block}.vxe-table--filter-wrapper .vxe-table--filter-body>li,.vxe-table--filter-wrapper .vxe-table--filter-header>li{cursor:pointer;max-width:360px;overflow:hidden;padding:.25em .8em;text-overflow:ellipsis;white-space:nowrap}.vxe-table--filter-wrapper .vxe-table--filter-body>li.is--checked,.vxe-table--filter-wrapper .vxe-table--filter-header>li.is--checked{color:var(--vxe-ui-font-primary-color)}.vxe-table--filter-wrapper .vxe-table--filter-body>li:hover,.vxe-table--filter-wrapper .vxe-table--filter-header>li:hover{background-color:var(--vxe-ui-table-row-hover-background-color)}.vxe-table--filter-wrapper .vxe-table--filter-header{padding-top:.2em}.vxe-table--filter-wrapper .vxe-table--filter-body{max-height:200px;padding-bottom:.2em}.vxe-table--filter-wrapper>ul{list-style-type:none;margin:0;outline:0;overflow:auto;padding:0;-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-table--filter-wrapper.is--multiple>ul>li{padding:.25em .8em .25em 1em}.vxe-table--filter-wrapper .vxe-table--filter-footer{border-top:1px solid var(--vxe-ui-base-popup-border-color);padding:.6em;-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-table--filter-wrapper .vxe-table--filter-footer button{background-color:transparent;border:0;color:var(--vxe-ui-font-color);cursor:pointer;padding:0 .4em}.vxe-table--filter-wrapper .vxe-table--filter-footer button:focus{outline:none}.vxe-table--filter-wrapper .vxe-table--filter-footer button:hover{color:var(--vxe-ui-font-primary-color)}.vxe-table--filter-wrapper .vxe-table--filter-footer button.is--disabled{color:var(--vxe-ui-font-disabled-color);cursor:not-allowed}.vxe-table--filter-option .vxe-checkbox--icon{color:var(--vxe-ui-input-border-color);font-size:1.34em;font-weight:700;-webkit-user-select:none;-moz-user-select:none;user-select:none;vertical-align:middle}.vxe-table--filter-option.is--checked,.vxe-table--filter-option.is--checked .vxe-checkbox--icon,.vxe-table--filter-option.is--indeterminate,.vxe-table--filter-option.is--indeterminate .vxe-checkbox--icon{color:var(--vxe-ui-font-primary-color)}.vxe-table--filter-option:not(.is--disabled){cursor:pointer}.vxe-table--filter-option:not(.is--disabled):hover .vxe-checkbox--icon{color:var(--vxe-ui-font-primary-color)}.vxe-table--filter-option.is--hidden{cursor:default}.vxe-table--filter-option.is--disabled{color:var(--vxe-ui-font-disabled-color);cursor:not-allowed}.vxe-table--filter-option.is--disabled .vxe-checkbox--icon{color:var(--vxe-ui-input-disabled-color)}.vxe-table--filter-option .vxe-checkbox--label{padding-left:.5em;vertical-align:middle}.vxe-table--context-menu-wrapper{display:none}.vxe-table--context-menu-wrapper.is--visible{display:block}.vxe-table--context-menu-clild-wrapper,.vxe-table--context-menu-wrapper{background-color:var(--vxe-ui-table-menu-background-color);border:1px solid var(--vxe-ui-base-popup-border-color);box-shadow:3px 3px 4px -2px #0009;color:var(--vxe-ui-font-color);font-family:var(--vxe-ui-font-family);font-size:12px;left:0;padding:0 1px;position:absolute;top:0;-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-context-menu--link{color:var(--vxe-ui-font-color);cursor:pointer;display:flex;flex-direction:row;line-height:26px;padding:0 .8em;width:var(--vxe-ui-table-menu-item-width)}.vxe-context-menu--link .vxe-context-menu--link-prefix,.vxe-context-menu--link .vxe-context-menu--link-suffix{flex-shrink:0;min-width:2em;padding:0 .2em;text-align:center}.vxe-context-menu--link .vxe-context-menu--link-content{flex-grow:1;overflow:hidden;padding:0 .2em;text-overflow:ellipsis;white-space:nowrap}.vxe-context-menu--option-wrapper,.vxe-table--context-menu-clild-wrapper{border-bottom:1px solid #e8eaed;list-style-type:none;margin:0;padding:0}.vxe-context-menu--option-wrapper li,.vxe-table--context-menu-clild-wrapper li{border:1px solid transparent;margin:1px 0;position:relative}.vxe-context-menu--option-wrapper li:last-child,.vxe-table--context-menu-clild-wrapper li:last-child{border:0}.vxe-context-menu--option-wrapper li.link--active,.vxe-table--context-menu-clild-wrapper li.link--active{background-color:#c5c5c5;border-color:#c5c5c5}.vxe-context-menu--option-wrapper li.link--active>.vxe-context-menu--link,.vxe-table--context-menu-clild-wrapper li.link--active>.vxe-context-menu--link{color:#2b2b2b}.vxe-context-menu--option-wrapper li.link--disabled>.vxe-context-menu--link,.vxe-table--context-menu-clild-wrapper li.link--disabled>.vxe-context-menu--link{color:var(--vxe-ui-font-disabled-color);cursor:no-drop}.vxe-context-menu--option-wrapper li.link--disabled.link--active,.vxe-table--context-menu-clild-wrapper li.link--disabled.link--active{background-color:#eee;border-color:#c0c1c2}.vxe-context-menu--option-wrapper li.link--disabled.link--active:hover,.vxe-table--context-menu-clild-wrapper li.link--disabled.link--active:hover{background-color:inherit}.vxe-table--context-menu-clild-wrapper{display:none;left:100%;top:0}.vxe-table--context-menu-clild-wrapper.is--show{display:block}.vxe-table--render-default .vxe-body--column.col--ellipsis,.vxe-table--render-default .vxe-footer--column.col--ellipsis,.vxe-table--render-default .vxe-header--column.col--ellipsis,.vxe-table--render-default.vxe-editable .vxe-body--column{height:var(--vxe-ui-table-row-height-default)}.vxe-table--render-default.size--medium .vxe-body--column.col--ellipsis,.vxe-table--render-default.size--medium .vxe-footer--column.col--ellipsis,.vxe-table--render-default.size--medium .vxe-header--column.col--ellipsis,.vxe-table--render-default.vxe-editable.size--medium .vxe-body--column{height:var(--vxe-ui-table-row-height-medium)}.vxe-table--render-default.size--small .vxe-body--column.col--ellipsis,.vxe-table--render-default.size--small .vxe-footer--column.col--ellipsis,.vxe-table--render-default.size--small .vxe-header--column.col--ellipsis,.vxe-table--render-default.vxe-editable.size--small .vxe-body--column{height:var(--vxe-ui-table-row-height-small)}.vxe-table--render-default.size--mini .vxe-body--column.col--ellipsis,.vxe-table--render-default.size--mini .vxe-footer--column.col--ellipsis,.vxe-table--render-default.size--mini .vxe-header--column.col--ellipsis,.vxe-table--render-default.vxe-editable.size--mini .vxe-body--column{height:var(--vxe-ui-table-row-height-mini)}.vxe-table--file-form,.vxe-table-slots{display:none}.vxe-table--print-frame{border:0;bottom:-100%;height:0;left:-100%;position:fixed;width:0}.vxe-table--render-wrapper{background-color:var(--vxe-ui-layout-background-color)}.vxe-table--body-wrapper{scroll-behavior:auto}.vxe-table--body-wrapper,.vxe-table--fixed-left-body-wrapper,.vxe-table--fixed-right-body-wrapper{outline:0;overflow-x:auto;overflow-y:auto}.vxe-loading--custom-wrapper{display:none;height:100%;left:0;position:absolute;top:0;-webkit-user-select:none;-moz-user-select:none;user-select:none;width:100%;z-index:12}.vxe-loading--custom-wrapper.is--visible{display:block}.vxe-cell .vxe-default-input,.vxe-cell .vxe-default-textarea,.vxe-table--filter-template .vxe-default-input,.vxe-table--filter-template .vxe-default-textarea{background-color:var(--vxe-ui-layout-background-color)}.vxe-cell .vxe-default-input,.vxe-cell .vxe-default-select,.vxe-cell .vxe-default-textarea,.vxe-table--filter-template .vxe-default-input,.vxe-table--filter-template .vxe-default-select,.vxe-table--filter-template .vxe-default-textarea{border:1px solid var(--vxe-ui-input-border-color);border-radius:var(--vxe-ui-border-radius);color:var(--vxe-ui-font-color);outline:0;padding:0 2px;width:100%}.vxe-cell .vxe-default-input:focus,.vxe-cell .vxe-default-select:focus,.vxe-cell .vxe-default-textarea:focus,.vxe-table--filter-template .vxe-default-input:focus,.vxe-table--filter-template .vxe-default-select:focus,.vxe-table--filter-template .vxe-default-textarea:focus{border:1px solid var(--vxe-ui-font-primary-color)}.vxe-cell .vxe-default-input[disabled],.vxe-cell .vxe-default-select[disabled],.vxe-cell .vxe-default-textarea[disabled],.vxe-table--filter-template .vxe-default-input[disabled],.vxe-table--filter-template .vxe-default-select[disabled],.vxe-table--filter-template .vxe-default-textarea[disabled]{background-color:var(--vxe-ui-input-disabled-background-color);cursor:not-allowed}.vxe-cell .vxe-default-input,.vxe-cell .vxe-default-select,.vxe-cell .vxe-default-textarea,.vxe-table--filter-template .vxe-default-input,.vxe-table--filter-template .vxe-default-select,.vxe-table--filter-template .vxe-default-textarea{height:var(--vxe-ui-input-height-default)}.vxe-cell .vxe-default-input[type=date]::-webkit-inner-spin-button,.vxe-table--filter-template .vxe-default-input[type=date]::-webkit-inner-spin-button{margin-top:4px}.vxe-cell .vxe-default-input[type=date]::-webkit-inner-spin-button,.vxe-cell .vxe-default-input[type=number]::-webkit-inner-spin-button,.vxe-table--filter-template .vxe-default-input[type=date]::-webkit-inner-spin-button,.vxe-table--filter-template .vxe-default-input[type=number]::-webkit-inner-spin-button{height:24px}.vxe-cell .vxe-default-input::-moz-placeholder,.vxe-table--filter-template .vxe-default-input::-moz-placeholder{color:var(--vxe-ui-input-placeholder-color)}.vxe-cell .vxe-default-input::placeholder,.vxe-table--filter-template .vxe-default-input::placeholder{color:var(--vxe-ui-input-placeholder-color)}.vxe-cell .vxe-default-textarea,.vxe-table--filter-template .vxe-default-textarea{resize:none;vertical-align:middle}.vxe-cell .vxe-default-textarea:not([rows]),.vxe-table--filter-template .vxe-default-textarea:not([rows]){height:var(--vxe-ui-input-height-default)}.vxe-cell>.vxe-date-picker,.vxe-cell>.vxe-ico-picker,.vxe-cell>.vxe-input,.vxe-cell>.vxe-number-input,.vxe-cell>.vxe-select,.vxe-cell>.vxe-textarea,.vxe-cell>.vxe-tree-select,.vxe-table--filter-template>.vxe-date-picker,.vxe-table--filter-template>.vxe-ico-picker,.vxe-table--filter-template>.vxe-input,.vxe-table--filter-template>.vxe-number-input,.vxe-table--filter-template>.vxe-select,.vxe-table--filter-template>.vxe-textarea,.vxe-table--filter-template>.vxe-tree-select{width:100%}.vxe-cell>.vxe-input>.vxe-input--inner,.vxe-cell>.vxe-textarea>.vxe-textarea--inner,.vxe-table--filter-template>.vxe-input>.vxe-input--inner,.vxe-table--filter-template>.vxe-textarea>.vxe-textarea--inner{padding:0 2px}.vxe-cell>.vxe-default-textarea,.vxe-cell>.vxe-textarea--inner,.vxe-table--filter-template>.vxe-default-textarea,.vxe-table--filter-template>.vxe-textarea--inner{resize:none}.vxe-cell>.vxe-cell--tree-node .vxe-date-picker,.vxe-cell>.vxe-cell--tree-node .vxe-ico-picker,.vxe-cell>.vxe-cell--tree-node .vxe-input,.vxe-cell>.vxe-cell--tree-node .vxe-number-input,.vxe-cell>.vxe-cell--tree-node .vxe-select,.vxe-cell>.vxe-cell--tree-node .vxe-textarea,.vxe-cell>.vxe-cell--tree-node .vxe-tree-select,.vxe-table--filter-template>.vxe-cell--tree-node .vxe-date-picker,.vxe-table--filter-template>.vxe-cell--tree-node .vxe-ico-picker,.vxe-table--filter-template>.vxe-cell--tree-node .vxe-input,.vxe-table--filter-template>.vxe-cell--tree-node .vxe-number-input,.vxe-table--filter-template>.vxe-cell--tree-node .vxe-select,.vxe-table--filter-template>.vxe-cell--tree-node .vxe-textarea,.vxe-table--filter-template>.vxe-cell--tree-node .vxe-tree-select{width:100%}.vxe-cell>.vxe-cell--tree-node .vxe-input>.vxe-input--inner,.vxe-cell>.vxe-cell--tree-node .vxe-textarea>.vxe-textarea--inner,.vxe-table--filter-template>.vxe-cell--tree-node .vxe-input>.vxe-input--inner,.vxe-table--filter-template>.vxe-cell--tree-node .vxe-textarea>.vxe-textarea--inner{padding:0 2px}.vxe-cell>.vxe-cell--tree-node .vxe-default-textarea,.vxe-cell>.vxe-cell--tree-node .vxe-textarea--inner,.vxe-table--filter-template>.vxe-cell--tree-node .vxe-default-textarea,.vxe-table--filter-template>.vxe-cell--tree-node .vxe-textarea--inner{resize:none}.vxe-body--column.col--vertical-top>.vxe-cell{height:100%}.vxe-table--cell-active-area,.vxe-table--cell-copy-area,.vxe-table--cell-extend-area,.vxe-table--cell-main-area,.vxe-table--cell-status,.vxe-table--checkbox-range{display:none;pointer-events:none;position:absolute;z-index:1}.vxe-table--cell-status{background-color:var(--vxe-ui-font-primary-color);height:0;left:0;top:0;width:var(--vxe-ui-table-cell-area-status-border-width)}.vxe-table--fixed-left-wrapper .vxe-table--cell-active-area,.vxe-table--fixed-left-wrapper .vxe-table--cell-copy-area,.vxe-table--fixed-left-wrapper .vxe-table--cell-extend-area,.vxe-table--fixed-left-wrapper .vxe-table--cell-main-area,.vxe-table--fixed-left-wrapper .vxe-table--checkbox-range,.vxe-table--fixed-right-wrapper .vxe-table--cell-active-area,.vxe-table--fixed-right-wrapper .vxe-table--cell-copy-area,.vxe-table--fixed-right-wrapper .vxe-table--cell-extend-area,.vxe-table--fixed-right-wrapper .vxe-table--cell-main-area,.vxe-table--fixed-right-wrapper .vxe-table--checkbox-range{z-index:2}.vxe-table--fixed-left-wrapper .vxe-table--cell-active-area[half="1"],.vxe-table--fixed-left-wrapper .vxe-table--cell-extend-area[half="1"],.vxe-table--fixed-left-wrapper .vxe-table--cell-main-area[half="1"]{border-right:0}.vxe-table--fixed-left-wrapper .vxe-table--cell-copy-area[half="1"]{background-size:var(--vxe-ui-table-cell-copy-area-border-width) 12px,0 12px,12px var(--vxe-ui-table-cell-copy-area-border-width),12px var(--vxe-ui-table-cell-copy-area-border-width)}.vxe-table--fixed-right-wrapper .vxe-table--cell-active-area[half="1"],.vxe-table--fixed-right-wrapper .vxe-table--cell-extend-area[half="1"],.vxe-table--fixed-right-wrapper .vxe-table--cell-main-area[half="1"]{border-left:0}.vxe-table--fixed-right-wrapper .vxe-table--cell-copy-area[half="1"]{background-size:0 12px,var(--vxe-ui-table-cell-copy-area-border-width) 12px,12px var(--vxe-ui-table-cell-copy-area-border-width),12px var(--vxe-ui-table-cell-copy-area-border-width)}.vxe-table--checkbox-range{background-color:var(--vxe-ui-table-checkbox-range-background-color);border:var(--vxe-ui-table-checkbox-range-border-width) solid var(--vxe-ui-table-checkbox-range-border-color)}.vxe-table--cell-area{display:none;font-size:0;height:0}.vxe-table--cell-area>.vxe-table--cell-main-area{background-color:var(--vxe-ui-table-cell-area-background-color);border:var(--vxe-ui-table-cell-area-border-width) solid var(--vxe-ui-table-cell-area-border-color)}.vxe-table--cell-area .vxe-table--cell-main-area-btn{background-color:var(--vxe-ui-table-cell-main-area-extension-background-color);border-color:var(--vxe-ui-table-cell-main-area-extension-border-color);border-style:solid;border-width:1px 0 0 1px;bottom:-1px;cursor:crosshair;display:none;height:7px;pointer-events:auto;position:absolute;right:-1px;width:7px}.vxe-table--cell-area .vxe-table--cell-extend-area{border:var(--vxe-ui-table-cell-extend-area-border-width) solid var(--vxe-ui-table-cell-extend-area-border-color)}@keyframes b{to{background-position:0 -12px,100% 12px,12px 0,-12px 100%}}.vxe-table--cell-copy-area{animation:b .5s linear infinite;background:linear-gradient(0deg,transparent 6px,var(--vxe-ui-table-cell-copy-area-border-color) 6px) repeat-y,linear-gradient(0deg,transparent 50%,var(--vxe-ui-table-cell-copy-area-border-color) 0) repeat-y,linear-gradient(90deg,transparent 50%,var(--vxe-ui-table-cell-copy-area-border-color) 0) repeat-x,linear-gradient(90deg,transparent 50%,var(--vxe-ui-table-cell-copy-area-border-color) 0) repeat-x;background-position:0 0,100% 0,0 0,0 100%;background-size:var(--vxe-ui-table-cell-copy-area-border-width) 12px,var(--vxe-ui-table-cell-copy-area-border-width) 12px,12px var(--vxe-ui-table-cell-copy-area-border-width),12px var(--vxe-ui-table-cell-copy-area-border-width)}.vxe-table--cell-active-area{background-color:var(--vxe-ui-table-cell-active-area-background-color);border-color:var(--vxe-ui-table-cell-active-area-border-color);border-style:solid;border-width:var(--vxe-ui-table-cell-active-area-border-width)}.vxe-table--cell-multi-area>.vxe-table--cell-main-area{background-color:var(--vxe-ui-table-cell-area-background-color)}.vxe-table--render-default.is--round .vxe-table--border-line,.vxe-table--render-default.is--round .vxe-table--render-default.is--round,.vxe-table--render-default.is--round:not(.is--header):not(.is--footer) .vxe-table--body-wrapper.body--wrapper{border-radius:var(--vxe-ui-table-border-radius)}.vxe-table--render-default.is--round.is--footer:not(.is--header) .vxe-table--body-wrapper.body--wrapper,.vxe-table--render-default.is--round.is--header .vxe-table--header-wrapper.body--wrapper{border-radius:var(--vxe-ui-table-border-radius) var(--vxe-ui-table-border-radius) 0 0}.vxe-table--render-default.is--round.is--header .vxe-table--header-wrapper.fixed-left--wrapper{border-radius:var(--vxe-ui-table-border-radius) 0 0 0}.vxe-table--render-default.is--round.is--header .vxe-table--header-wrapper.fixed-right--wrapper{border-radius:0 var(--vxe-ui-table-border-radius) 0 0}.vxe-table--render-default.is--round.is--footer .vxe-table--footer-wrapper.body--wrapper,.vxe-table--render-default.is--round.is--header:not(.is--footer) .vxe-table--body-wrapper.body--wrapper{border-radius:0 0 var(--vxe-ui-table-border-radius) var(--vxe-ui-table-border-radius)}.vxe-table--render-default.is--round.is--footer .vxe-table--footer-wrapper.fixed-left--wrapper,.vxe-table--render-default.is--round.is--footer:not(.is--header) .vxe-table--body-wrapper.fixed-left--wrapper,.vxe-table--render-default.is--round.is--header:not(.is--footer) .vxe-table--body-wrapper.fixed-left--wrapper{border-radius:0 0 0 var(--vxe-ui-table-border-radius)}.vxe-table--render-default.is--round.is--footer .vxe-table--footer-wrapper.fixed-right--wrapper,.vxe-table--render-default.is--round.is--footer:not(.is--header) .vxe-table--body-wrapper.fixed-right--wrapper,.vxe-table--render-default.is--round.is--header:not(.is--footer) .vxe-table--body-wrapper.fixed-right--wrapper{border-radius:0 0 var(--vxe-ui-table-border-radius) 0}.vxe-table.column--calc .vxe-body--column .vxe-cell,.vxe-table.column--calc .vxe-footer--column .vxe-cell,.vxe-table.column--calc .vxe-header--column .vxe-cell{white-space:nowrap;word-break:break-all}.vxe-table .vxe-table--header-wrapper{color:var(--vxe-ui-table-header-font-color)}.vxe-table .vxe-table--header-wrapper .vxe-table--header-border-line{border-bottom:var(--vxe-ui-table-border-width) solid var(--vxe-ui-table-border-color);bottom:0;height:0;left:0;position:absolute}.vxe-table .vxe-cell--sort{padding:0 .1em 0 .2em;position:relative;text-align:center}.vxe-table .vxe-cell--sort-vertical-layout{display:inline-flex;flex-direction:column;height:1.8em;vertical-align:middle}.vxe-table .vxe-cell--sort-vertical-layout .vxe-sort--asc-btn,.vxe-table .vxe-cell--sort-vertical-layout .vxe-sort--desc-btn{height:.6em}.vxe-table .vxe-cell--sort-horizontal-layout{display:inline-flex;flex-direction:row}.vxe-table .vxe-cell--sort-horizontal-layout .vxe-sort--asc-btn,.vxe-table .vxe-cell--sort-horizontal-layout .vxe-sort--desc-btn{width:.5em}.vxe-table .vxe-sort--asc-btn,.vxe-table .vxe-sort--desc-btn{color:var(--vxe-ui-table-column-icon-border-color);cursor:pointer}.vxe-table .vxe-sort--asc-btn:hover,.vxe-table .vxe-sort--desc-btn:hover{color:var(--vxe-ui-font-color)}.vxe-table .vxe-sort--asc-btn.sort--active,.vxe-table .vxe-sort--desc-btn.sort--active{color:var(--vxe-ui-font-primary-color)}.vxe-filter--btn:after,.vxe-filter--btn:before,.vxe-sort--asc-btn:after,.vxe-sort--asc-btn:before,.vxe-sort--desc-btn:after,.vxe-sort--desc-btn:before{transition:border .1s ease-in-out}.vxe-header--column{font-weight:var(--vxe-ui-table-header-font-weight);position:relative}.vxe-header--column.col--ellipsis>.vxe-cell{align-items:center;display:flex}.vxe-header--column.col--ellipsis>.vxe-cell .vxe-cell--title{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vxe-header--column.col--ellipsis>.vxe-cell>i:not(.vxe-cell--title),.vxe-header--column.col--ellipsis>.vxe-cell>span:not(.vxe-cell--title){flex-shrink:0}.vxe-header--column .vxe-cell--required-icon{color:var(--vxe-ui-table-validate-error-color);display:inline-block;font-family:Verdana,Arial,Tahoma;font-weight:400;height:1em;line-height:1em;position:relative;width:.8em}.vxe-header--column .vxe-cell--required-icon:before{content:"*";left:0;position:absolute;top:.2em}.vxe-header--column .vxe-cell--required-icon{padding-right:.1em}.vxe-header--column .vxe-cell--edit-icon,.vxe-header--column .vxe-cell-title-prefix-icon,.vxe-header--column .vxe-cell-title-suffix-icon{padding:.2em}.vxe-header--column .vxe-cell-title-prefix-icon,.vxe-header--column .vxe-cell-title-suffix-icon{cursor:help}.vxe-header--column .vxe-resizable{bottom:0;cursor:col-resize;height:100%;position:absolute;right:-7px;text-align:center;width:14px;z-index:1}.vxe-header--column .vxe-resizable.is--line:after,.vxe-header--column .vxe-resizable.is--line:before{content:"";display:inline-block;vertical-align:middle}.vxe-header--column .vxe-resizable.is--line:before{background-color:var(--vxe-ui-table-resizable-line-color);height:50%;width:1px}.vxe-header--column .vxe-resizable.is--line:after{height:100%;width:0}.vxe-table--fixed-right-wrapper .vxe-header--column .vxe-resizable{left:-7px;right:auto}.vxe-table--render-default{color:var(--vxe-ui-font-color);direction:ltr;font-family:var(--vxe-ui-font-family);font-size:var(--vxe-ui-font-size-default);position:relative}.vxe-table--render-default .vxe-table--body-wrapper{background-color:var(--vxe-ui-layout-background-color)}.vxe-table--render-default .vxe-table--footer-wrapper{background-color:var(--vxe-ui-table-footer-background-color)}.vxe-table--render-default .vxe-table--body,.vxe-table--render-default .vxe-table--footer,.vxe-table--render-default .vxe-table--header{border:0;border-collapse:separate;border-spacing:0;table-layout:fixed}.vxe-table--render-default .vxe-table--footer-wrapper,.vxe-table--render-default .vxe-table--header-wrapper{outline:0;overflow-x:hidden;overflow-y:hidden}.vxe-table--render-default:not(.is--empty).is--footer.is--scroll-x .vxe-table--body-wrapper{outline:0;overflow-x:scroll}.vxe-table--render-default .vxe-body--row.row--stripe{background-color:var(--vxe-ui-table-row-striped-background-color)}.vxe-table--render-default .vxe-body--row.row--radio{background-color:var(--vxe-ui-table-row-radio-checked-background-color)}.vxe-table--render-default .vxe-body--row.row--checked{background-color:var(--vxe-ui-table-row-checkbox-checked-background-color)}.vxe-table--render-default .vxe-body--row.row--current{background-color:var(--vxe-ui-table-row-current-background-color)}.vxe-table--render-default .vxe-body--row.row--hover{background-color:var(--vxe-ui-table-row-hover-background-color)}.vxe-table--render-default .vxe-body--row.row--hover.row--stripe{background-color:var(--vxe-ui-table-row-hover-striped-background-color)}.vxe-table--render-default .vxe-body--row.row--hover.row--radio{background-color:var(--vxe-ui-table-row-hover-radio-checked-background-color)}.vxe-table--render-default .vxe-body--row.row--hover.row--checked{background-color:var(--vxe-ui-table-row-hover-checkbox-checked-background-color)}.vxe-table--render-default .vxe-body--row.row--hover.row--current{background-color:var(--vxe-ui-table-row-hover-current-background-color)}.vxe-table--render-default.drag--resize .vxe-table--fixed-left-wrapper *,.vxe-table--render-default.drag--resize .vxe-table--fixed-right-wrapper *,.vxe-table--render-default.drag--resize .vxe-table--main-wrapper *{cursor:col-resize}.vxe-table--render-default.drag--area .vxe-table--fixed-left-wrapper *,.vxe-table--render-default.drag--area .vxe-table--fixed-right-wrapper *,.vxe-table--render-default.drag--area .vxe-table--main-wrapper *,.vxe-table--render-default.drag--range .vxe-table--fixed-left-wrapper *,.vxe-table--render-default.drag--range .vxe-table--fixed-right-wrapper *,.vxe-table--render-default.drag--range .vxe-table--main-wrapper *{cursor:default}.vxe-table--render-default.drag--extend-range .vxe-table--fixed-left-wrapper *,.vxe-table--render-default.drag--extend-range .vxe-table--fixed-right-wrapper *,.vxe-table--render-default.drag--extend-range .vxe-table--main-wrapper *{cursor:crosshair}.vxe-table--render-default.column--highlight .vxe-header--column:not(.col--seq):hover{background-color:var(--vxe-ui-table-column-hover-background-color)}.vxe-table--render-default.body-cell--area .vxe-table--body-wrapper,.vxe-table--render-default.checkbox--range .vxe-body--column.col--checkbox,.vxe-table--render-default.drag--range .vxe-body--column,.vxe-table--render-default.header-cell--area .vxe-table--header-wrapper{-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-table--render-default .vxe-footer--column:not(.col--ellipsis),.vxe-table--render-default .vxe-header--column:not(.col--ellipsis),.vxe-table--render-default.is--padding .vxe-body--column:not(.col--ellipsis){padding:var(--vxe-ui-table-column-padding-default)}.vxe-table--render-default .vxe-body--column,.vxe-table--render-default .vxe-footer--column,.vxe-table--render-default .vxe-header--column{line-height:var(--vxe-ui-table-row-line-height);position:relative;text-align:left}.vxe-table--render-default .vxe-body--column.col--current,.vxe-table--render-default .vxe-footer--column.col--current,.vxe-table--render-default .vxe-header--column.col--current{background-color:var(--vxe-ui-table-column-current-background-color)}.vxe-table--render-default .vxe-body--column.col--center,.vxe-table--render-default .vxe-footer--column.col--center,.vxe-table--render-default .vxe-header--column.col--center{text-align:center}.vxe-table--render-default .vxe-body--column.col--right,.vxe-table--render-default .vxe-footer--column.col--right,.vxe-table--render-default .vxe-header--column.col--right{text-align:right}.vxe-table--render-default .vxe-footer--column.col--ellipsis.col--center .vxe-cell,.vxe-table--render-default .vxe-header--column.col--ellipsis.col--center .vxe-cell{justify-content:center}.vxe-table--render-default .vxe-footer--column.col--ellipsis.col--right .vxe-cell,.vxe-table--render-default .vxe-header--column.col--ellipsis.col--right .vxe-cell{justify-content:flex-end}.vxe-table--render-default .vxe-table--footer-wrapper{border-top:var(--vxe-ui-table-border-width) solid var(--vxe-ui-table-border-color)}.vxe-table--render-default.border--default .vxe-table--header-wrapper,.vxe-table--render-default.border--full .vxe-table--header-wrapper,.vxe-table--render-default.border--outer .vxe-table--header-wrapper{background-color:var(--vxe-ui-table-header-background-color)}.vxe-table--render-default.border--default .vxe-body--column,.vxe-table--render-default.border--default .vxe-footer--column,.vxe-table--render-default.border--default .vxe-header--column,.vxe-table--render-default.border--inner .vxe-body--column,.vxe-table--render-default.border--inner .vxe-footer--column,.vxe-table--render-default.border--inner .vxe-header--column{background-image:linear-gradient(var(--vxe-ui-table-border-color),var(--vxe-ui-table-border-color));background-position:100% 100%;background-repeat:no-repeat;background-size:100% var(--vxe-ui-table-border-width)}.vxe-table--render-default.border--full .vxe-body--column,.vxe-table--render-default.border--full .vxe-footer--column,.vxe-table--render-default.border--full .vxe-header--column{background-image:linear-gradient(var(--vxe-ui-table-border-color),var(--vxe-ui-table-border-color)),linear-gradient(var(--vxe-ui-table-border-color),var(--vxe-ui-table-border-color));background-position:100% 0,100% 100%;background-repeat:no-repeat;background-size:var(--vxe-ui-table-border-width) 100%,100% var(--vxe-ui-table-border-width)}.vxe-table--render-default.border--full .vxe-table--fixed-left-wrapper .vxe-body--column{border-right-color:var(--vxe-ui-table-border-color)}.vxe-table--render-default.border--default .vxe-table--header-wrapper .vxe-header--row:last-child .vxe-header--gutter,.vxe-table--render-default.border--full .vxe-table--header-wrapper .vxe-header--row:last-child .vxe-header--gutter,.vxe-table--render-default.border--inner .vxe-table--header-wrapper .vxe-header--row:last-child .vxe-header--gutter,.vxe-table--render-default.border--outer .vxe-table--header-wrapper .vxe-header--row:last-child .vxe-header--gutter{background-image:linear-gradient(var(--vxe-ui-table-border-color),var(--vxe-ui-table-border-color));background-position:100% 100%;background-repeat:no-repeat;background-size:100% var(--vxe-ui-table-border-width)}.vxe-table--render-default.border--inner .vxe-table--header-wrapper,.vxe-table--render-default.border--none .vxe-table--header-wrapper{background-color:var(--vxe-ui-table-header-background-color)}.vxe-table--render-default.border--inner .vxe-table--fixed-left-wrapper,.vxe-table--render-default.border--none .vxe-table--fixed-left-wrapper{border-right:0}.vxe-table--render-default.border--inner .vxe-table--border-line{border-width:0 0 1px}.vxe-table--render-default.border--none .vxe-table--border-line,.vxe-table--render-default.border--none .vxe-table--header-border-line{display:none}.vxe-table--render-default.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-table--render-default.size--medium .vxe-table--empty-block,.vxe-table--render-default.size--medium .vxe-table--empty-placeholder{min-height:var(--vxe-ui-table-row-height-medium)}.vxe-table--render-default.size--medium .vxe-body--column:not(.col--ellipsis),.vxe-table--render-default.size--medium .vxe-footer--column:not(.col--ellipsis),.vxe-table--render-default.size--medium .vxe-header--column:not(.col--ellipsis){padding:var(--vxe-ui-table-column-padding-medium)}.vxe-table--render-default.size--medium .vxe-cell .vxe-default-input,.vxe-table--render-default.size--medium .vxe-cell .vxe-default-select,.vxe-table--render-default.size--medium .vxe-cell .vxe-default-textarea{height:var(--vxe-ui-input-height-medium)}.vxe-table--render-default.size--medium .vxe-cell .vxe-default-input[type=date]::-webkit-inner-spin-button{margin-top:3px}.vxe-table--render-default.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-table--render-default.size--small .vxe-table--empty-block,.vxe-table--render-default.size--small .vxe-table--empty-placeholder{min-height:var(--vxe-ui-table-row-height-small)}.vxe-table--render-default.size--small .vxe-body--column:not(.col--ellipsis),.vxe-table--render-default.size--small .vxe-footer--column:not(.col--ellipsis),.vxe-table--render-default.size--small .vxe-header--column:not(.col--ellipsis){padding:var(--vxe-ui-table-column-padding-small)}.vxe-table--render-default.size--small .vxe-cell .vxe-default-input,.vxe-table--render-default.size--small .vxe-cell .vxe-default-select,.vxe-table--render-default.size--small .vxe-cell .vxe-default-textarea{height:var(--vxe-ui-input-height-small)}.vxe-table--render-default.size--small .vxe-cell .vxe-default-input[type=date]::-webkit-inner-spin-button{margin-top:2px}.vxe-table--render-default.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-table--render-default.size--mini .vxe-table--empty-block,.vxe-table--render-default.size--mini .vxe-table--empty-placeholder{min-height:var(--vxe-ui-table-row-height-mini)}.vxe-table--render-default.size--mini .vxe-body--column:not(.col--ellipsis),.vxe-table--render-default.size--mini .vxe-footer--column:not(.col--ellipsis),.vxe-table--render-default.size--mini .vxe-header--column:not(.col--ellipsis){padding:var(--vxe-ui-table-column-padding-mini)}.vxe-table--render-default.size--mini .vxe-cell .vxe-default-input,.vxe-table--render-default.size--mini .vxe-cell .vxe-default-select,.vxe-table--render-default.size--mini .vxe-cell .vxe-default-textarea{height:var(--vxe-ui-input-height-mini)}.vxe-table--render-default.size--mini .vxe-cell .vxe-default-input[type=date]::-webkit-inner-spin-button{margin-top:1px}.vxe-table--render-default .vxe-table--scroll-x-virtual,.vxe-table--render-default .vxe-table--scroll-y-virtual{overflow:hidden;position:absolute;z-index:5}.vxe-table--render-default .vxe-table--scroll-x-handle,.vxe-table--render-default .vxe-table--scroll-y-handle{position:absolute}.vxe-table--render-default .vxe-table--scroll-x-handle div,.vxe-table--render-default .vxe-table--scroll-y-handle div{display:block}.vxe-table--render-default .vxe-table--scroll-x-handle,.vxe-table--render-default .vxe-table--scroll-x-virtual{bottom:0;left:0;width:100%}.vxe-table--render-default .vxe-table--scroll-x-handle{height:18px;overflow-x:auto;overflow-y:hidden}.vxe-table--render-default .vxe-table--scroll-y-handle,.vxe-table--render-default .vxe-table--scroll-y-virtual{height:100%;right:0;top:0}.vxe-table--render-default .vxe-table--scroll-y-handle{overflow-x:hidden;overflow-y:auto;width:18px}.vxe-table--render-default .vxe-table--scroll-x-space{height:1px}.vxe-table--render-default .vxe-table--scroll-y-space{width:1px}.vxe-table--render-default .vxe-footer--column .vxe-cell,.vxe-table--render-default .vxe-header--column .vxe-cell,.vxe-table--render-default.is--padding .vxe-body--column .vxe-cell{padding-left:var(--vxe-ui-table-cell-padding-left);padding-right:var(--vxe-ui-table-cell-padding-right)}.vxe-table--render-default .vxe-cell{white-space:pre-line;word-break:break-all}.vxe-table--render-default .vxe-cell--placeholder{color:var(--vxe-ui-table-cell-placeholder-color)}.vxe-table--render-default .vxe-cell--radio{cursor:pointer}.vxe-table--render-default .vxe-cell--radio .vxe-radio--icon{color:var(--vxe-ui-input-border-color);font-size:1.4em;font-weight:700;-webkit-user-select:none;-moz-user-select:none;user-select:none;vertical-align:middle}.vxe-table--render-default .vxe-cell--radio.is--checked,.vxe-table--render-default .vxe-cell--radio.is--checked .vxe-radio--icon{color:var(--vxe-ui-font-primary-color)}.vxe-table--render-default .vxe-cell--radio:not(.is--disabled){cursor:pointer}.vxe-table--render-default .vxe-cell--radio:not(.is--disabled):hover .vxe-radio--icon{color:var(--vxe-ui-font-primary-color)}.vxe-table--render-default .vxe-cell--radio.is--disabled{color:var(--vxe-ui-font-disabled-color);cursor:not-allowed}.vxe-table--render-default .vxe-cell--radio.is--disabled .vxe-radio--icon{color:var(--vxe-ui-input-disabled-color)}.vxe-table--render-default .vxe-cell--radio .vxe-radio--label{padding-left:.5em;vertical-align:middle}.vxe-table--render-default .vxe-cell--checkbox .vxe-checkbox--icon{color:var(--vxe-ui-input-border-color);font-size:1.34em;font-weight:700;-webkit-user-select:none;-moz-user-select:none;user-select:none;vertical-align:middle}.vxe-table--render-default .vxe-cell--checkbox.is--checked,.vxe-table--render-default .vxe-cell--checkbox.is--checked .vxe-checkbox--icon,.vxe-table--render-default .vxe-cell--checkbox.is--indeterminate,.vxe-table--render-default .vxe-cell--checkbox.is--indeterminate .vxe-checkbox--icon{color:var(--vxe-ui-font-primary-color)}.vxe-table--render-default .vxe-cell--checkbox:not(.is--disabled){cursor:pointer}.vxe-table--render-default .vxe-cell--checkbox:not(.is--disabled):hover .vxe-checkbox--icon{color:var(--vxe-ui-font-primary-color)}.vxe-table--render-default .vxe-cell--checkbox.is--hidden{cursor:default}.vxe-table--render-default .vxe-cell--checkbox.is--disabled{color:var(--vxe-ui-font-disabled-color);cursor:not-allowed}.vxe-table--render-default .vxe-cell--checkbox.is--disabled .vxe-checkbox--icon{color:var(--vxe-ui-input-disabled-color)}.vxe-table--render-default .vxe-cell--checkbox .vxe-checkbox--label{padding-left:.5em;vertical-align:middle}.vxe-table--render-default .fixed--hidden{visibility:hidden}.vxe-table--render-default .vxe-table--fixed-left-wrapper,.vxe-table--render-default .vxe-table--fixed-right-wrapper{background-color:inherit;background-color:var(--vxe-ui-layout-background-color);outline:0;overflow:hidden;position:absolute;top:0;transition:box-shadow .3s;width:100%;z-index:4}.vxe-table--render-default .vxe-table--fixed-left-wrapper .vxe-table--body-wrapper,.vxe-table--render-default .vxe-table--fixed-right-wrapper .vxe-table--body-wrapper{outline:0;overflow-x:hidden}.vxe-table--render-default .vxe-table--fixed-left-wrapper .vxe-table--body-wrapper{width:calc(100% + 40px)}.vxe-table--render-default.is--header .vxe-table--fixed-left-wrapper .vxe-table--body-wrapper:before,.vxe-table--render-default.is--header .vxe-table--fixed-right-wrapper .vxe-table--body-wrapper:before{display:none}.vxe-table--render-default .vxe-table--fixed-left-wrapper{left:0;width:200px}.vxe-table--render-default .vxe-table--fixed-left-wrapper.scrolling--middle{box-shadow:var(--vxe-ui-table-fixed-left-scrolling-box-shadow)}.vxe-table--render-default .vxe-table--fixed-right-wrapper{right:0}.vxe-table--render-default .vxe-table--fixed-right-wrapper.scrolling--middle{box-shadow:var(--vxe-ui-table-fixed-right-scrolling-box-shadow)}.vxe-table--render-default .vxe-table--body-wrapper,.vxe-table--render-default .vxe-table--footer-wrapper,.vxe-table--render-default .vxe-table--header-wrapper{position:relative}.vxe-table--render-default .vxe-table--body-wrapper.fixed-left--wrapper,.vxe-table--render-default .vxe-table--body-wrapper.fixed-right--wrapper,.vxe-table--render-default .vxe-table--footer-wrapper.fixed-left--wrapper,.vxe-table--render-default .vxe-table--footer-wrapper.fixed-right--wrapper,.vxe-table--render-default .vxe-table--header-wrapper.fixed-left--wrapper,.vxe-table--render-default .vxe-table--header-wrapper.fixed-right--wrapper{outline:0;position:absolute;top:0}.vxe-table--render-default .vxe-table--body-wrapper.fixed-left--wrapper,.vxe-table--render-default .vxe-table--footer-wrapper.fixed-left--wrapper,.vxe-table--render-default .vxe-table--header-wrapper.fixed-left--wrapper{left:0}.vxe-table--render-default .vxe-table--body-wrapper.fixed-right--wrapper,.vxe-table--render-default .vxe-table--footer-wrapper.fixed-right--wrapper,.vxe-table--render-default .vxe-table--header-wrapper.fixed-right--wrapper{overflow-y:auto;right:0}.vxe-table--render-default .vxe-body--x-space{height:1px;margin-bottom:-1px;width:100%}.vxe-table--render-default .vxe-body--y-space{float:left;width:0}.vxe-table--render-default .vxe-table--resizable-bar{cursor:col-resize;display:none;height:100%;left:0;pointer-events:none;position:absolute;top:0;width:1px;z-index:6}.vxe-table--render-default .vxe-table--resizable-bar:before{background-color:var(--vxe-ui-table-resizable-drag-line-color);content:"";display:block;height:100%}.vxe-table--render-default .vxe-table--resizable-bar .vxe-table--resizable-number-tip{background-color:var(--vxe-ui-table-resizable-drag-line-color);border-radius:var(--vxe-ui-border-radius);color:#fff;font-size:12px;left:0;padding:.25em;position:absolute;top:1em}.vxe-table--render-default .vxe-table--border-line{border:var(--vxe-ui-table-border-width) solid var(--vxe-ui-table-border-color);height:100%;left:0;pointer-events:none;position:absolute;top:0;width:100%;z-index:7}.vxe-table--render-default .vxe-tree--line-wrapper{display:block;height:0;position:relative}.vxe-table--render-default .vxe-tree--line{border-color:var(--vxe-ui-table-tree-node-line-color);border-style:var(--vxe-ui-table-tree-node-line-style);border-width:0 0 1px 1px;bottom:-.9em;content:"";pointer-events:none;position:absolute;width:.8em}.vxe-table--render-default .vxe-cell--tree-node{position:relative}.vxe-table--render-default .vxe-tree--btn-wrapper{cursor:pointer;height:1em;position:absolute;text-align:center;top:50%;transform:translateY(-50%);-webkit-user-select:none;-moz-user-select:none;user-select:none;width:1em;z-index:1}.vxe-table--render-default .vxe-tree--node-btn{color:var(--vxe-ui-font-lighten-color);display:block;transition:transform .1s ease-in-out}.vxe-table--render-default .vxe-tree--node-btn:hover{color:var(--vxe-ui-font-color)}.vxe-table--render-default .vxe-tree-cell{display:block;padding-left:1.5em}.vxe-table--render-default .vxe-body--column.col--ellipsis>.vxe-cell .vxe-tree-cell{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vxe-table--render-default .vxe-table--expanded{cursor:pointer}.vxe-table--render-default .vxe-table--expanded .vxe-table--expand-btn{color:var(--vxe-ui-font-lighten-color);display:inline-block;height:1em;text-align:center;transition:transform .1s ease-in-out;-webkit-user-select:none;-moz-user-select:none;user-select:none;width:1em}.vxe-table--render-default .vxe-table--expanded .vxe-table--expand-btn:hover{color:var(--vxe-ui-font-color)}.vxe-table--render-default .vxe-table--expanded+.vxe-table--expand-label{padding-left:.5em}.vxe-table--render-default .vxe-body--expanded-row.is--padding>.vxe-body--expanded-column>.vxe-body--expanded-cell{padding:var(--vxe-ui-table-expand-padding-default)}.vxe-table--render-default .vxe-body--expanded-column{border-bottom:var(--vxe-ui-table-border-width) solid var(--vxe-ui-table-border-color);border-right:var(--vxe-ui-table-border-width) solid var(--vxe-ui-table-border-color)}.vxe-table--render-default .vxe-body--expanded-column.col--ellipsis>.vxe-body--expanded-cell{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vxe-table--render-default .vxe-body--expanded-cell{position:relative;z-index:1}.vxe-table--render-default .vxe-body--expanded-cell.is--ellipsis{outline:0;overflow:auto}.vxe-table--render-default .vxe-table--drag-col-line{border:2px solid transparent;height:100%;width:1px}.vxe-table--render-default .vxe-table--drag-col-line[drag-pos=left]{border-left-color:var(--vxe-ui-font-primary-color)}.vxe-table--render-default .vxe-table--drag-col-line[drag-pos=right]{border-right-color:var(--vxe-ui-font-primary-color)}.vxe-table--render-default .vxe-table--drag-col-line.is--guides{background-color:var(--vxe-ui-table-drag-over-background-color)}.vxe-table--render-default .vxe-body--column.col--drag-origin>.vxe-cell,.vxe-table--render-default .vxe-footer--column.col--drag-origin>.vxe-cell,.vxe-table--render-default .vxe-header--column.col--drag-origin>.vxe-cell{opacity:.5}.vxe-table--render-default .vxe-header--col-list-move{transition:transform .35s}.vxe-table--render-default .vxe-table--drag-col-line,.vxe-table--render-default .vxe-table--drag-row-line{display:none;left:0;pointer-events:none;position:absolute;top:0;z-index:8}.vxe-table--render-default .vxe-cell--drag-handle{-webkit-user-select:none;-moz-user-select:none;user-select:none}.vxe-table--render-default .vxe-cell--drag-handle+span{padding-left:.5em}.vxe-table--render-default .vxe-cell--drag-handle:not(.is--disabled){cursor:grab}.vxe-table--render-default .vxe-cell--drag-handle:not(.is--disabled):active{cursor:grabbing}.vxe-table--render-default .vxe-cell--drag-handle:not(.is--disabled):hover{color:var(--vxe-ui-font-primary-color)}.vxe-table--render-default .vxe-cell--drag-handle.is--disabled{color:var(--vxe-ui-input-disabled-color);cursor:not-allowed}.vxe-table--render-default .vxe-table--drag-row-line{border:2px solid transparent;height:1px;width:100%}.vxe-table--render-default .vxe-table--drag-row-line[drag-pos=top]{border-top-color:var(--vxe-ui-font-primary-color)}.vxe-table--render-default .vxe-table--drag-row-line[drag-pos=bottom]{border-bottom-color:var(--vxe-ui-font-primary-color)}.vxe-table--render-default .vxe-table--drag-row-line[drag-to-child=y]{border-bottom-color:transparent;border-left-color:var(--vxe-ui-status-success-color);border-top-color:transparent}.vxe-table--render-default .vxe-table--drag-row-line.is--guides{background-color:var(--vxe-ui-table-drag-over-background-color)}.vxe-table--render-default .vxe-body--row.row--drag-origin>.vxe-body--column>.vxe-cell{opacity:.5}.vxe-table--render-default .vxe-body--row-list-move{transition:transform .35s}.vxe-table--render-default .vxe-table--drag-sort-tip{background-color:var(--vxe-ui-layout-background-color);border-radius:var(--vxe-ui-border-radius);box-shadow:0 0 10px #0003;display:none;left:0;max-width:50%;min-width:100px;overflow:hidden;padding:.6em 1.4em;pointer-events:none;position:absolute;text-overflow:ellipsis;top:0;-webkit-user-select:none;-moz-user-select:none;user-select:none;white-space:nowrap;z-index:11}.vxe-table--render-default .vxe-table--drag-sort-tip[drag-status=disabled] .vxe-table--drag-sort-tip-disabled-status,.vxe-table--render-default .vxe-table--drag-sort-tip[drag-status=normal] .vxe-table--drag-sort-tip-normal-status,.vxe-table--render-default .vxe-table--drag-sort-tip[drag-status=sub] .vxe-table--drag-sort-tip-sub-status{display:block}.vxe-table--render-default .vxe-table--drag-sort-tip-wrapper{align-items:center;display:flex;flex-direction:row}.vxe-table--render-default .vxe-table--drag-sort-tip-status{padding-right:.4em}.vxe-table--render-default .vxe-table--drag-sort-tip-disabled-status{color:var(--vxe-ui-status-error-color);display:none;flex-shrink:0}.vxe-table--render-default .vxe-table--drag-sort-tip-normal-status,.vxe-table--render-default .vxe-table--drag-sort-tip-sub-status{display:none}.vxe-table--render-default .vxe-table--drag-sort-tip-content{flex-grow:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vxe-table--render-default .vxe-body--column.col--ellipsis:not(.col--active)>.vxe-cell,.vxe-table--render-default .vxe-footer--column.col--ellipsis:not(.col--active)>.vxe-cell,.vxe-table--render-default .vxe-header--column.col--ellipsis:not(.col--active)>.vxe-cell{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vxe-table--render-default .vxe-body--column.col--ellipsis:not(.col--active).col--vertical-top>.vxe-cell,.vxe-table--render-default .vxe-footer--column.col--ellipsis:not(.col--active).col--vertical-top>.vxe-cell,.vxe-table--render-default .vxe-header--column.col--ellipsis:not(.col--active).col--vertical-top>.vxe-cell{white-space:pre-line}.vxe-table--render-default .vxe-body--column.col--ellipsis>.vxe-cell,.vxe-table--render-default .vxe-footer--column.col--ellipsis>.vxe-cell,.vxe-table--render-default .vxe-header--column.col--ellipsis>.vxe-cell{max-height:var(--vxe-ui-table-row-height-default)}.vxe-table--render-default.size--medium .vxe-body--column.col--ellipsis>.vxe-cell,.vxe-table--render-default.size--medium .vxe-footer--column.col--ellipsis>.vxe-cell,.vxe-table--render-default.size--medium .vxe-header--column.col--ellipsis>.vxe-cell{max-height:var(--vxe-ui-table-row-height-medium)}.vxe-table--render-default.size--medium .vxe-cell--checkbox{font-size:var(--vxe-checkbox-font-size-medium)}.vxe-table--render-default.size--medium .vxe-cell--radio{font-size:var(--vxe-radio-font-size-medium)}.vxe-table--render-default.size--small .vxe-body--column.col--ellipsis>.vxe-cell,.vxe-table--render-default.size--small .vxe-footer--column.col--ellipsis>.vxe-cell,.vxe-table--render-default.size--small .vxe-header--column.col--ellipsis>.vxe-cell{max-height:var(--vxe-ui-table-row-height-small)}.vxe-table--render-default.size--small .vxe-cell--checkbox{font-size:var(--vxe-checkbox-font-size-small)}.vxe-table--render-default.size--small .vxe-cell--radio{font-size:var(--vxe-radio-font-size-small)}.vxe-table--render-default.size--mini .vxe-body--column.col--ellipsis>.vxe-cell,.vxe-table--render-default.size--mini .vxe-footer--column.col--ellipsis>.vxe-cell,.vxe-table--render-default.size--mini .vxe-header--column.col--ellipsis>.vxe-cell{max-height:var(--vxe-ui-table-row-height-mini)}.vxe-table--render-default.size--mini .vxe-cell--checkbox{font-size:var(--vxe-checkbox-font-size-mini)}.vxe-table--render-default.size--mini .vxe-cell--radio{font-size:var(--vxe-radio-font-size-mini)}.vxe-table--render-default .vxe-table--empty-block,.vxe-table--render-default .vxe-table--empty-placeholder{align-items:center;color:var(--vxe-ui-input-placeholder-color);justify-content:center;min-height:var(--vxe-ui-table-row-height-default);outline:0;overflow:hidden;pointer-events:none;text-align:center;width:100%}.vxe-table--render-default .vxe-table--empty-block{display:none;visibility:hidden}.vxe-table--render-default .vxe-table--empty-placeholder{display:none;position:absolute;top:0;z-index:4}.vxe-table--render-default .vxe-table--empty-content{display:block;pointer-events:auto;width:50%}.vxe-table--render-default.is--empty .vxe-table--empty-block,.vxe-table--render-default.is--empty .vxe-table--empty-placeholder{display:flex}.vxe-table--render-default .vxe-body--column.col--selected{box-shadow:inset 0 0 0 2px var(--vxe-ui-font-primary-color)}.vxe-table--render-default .vxe-body--column .vxe-cell--valid-error-tip{font-size:12px;left:50%;line-height:1.2em;padding-left:var(--vxe-ui-table-cell-padding-left);padding-right:var(--vxe-ui-table-cell-padding-right);position:absolute;text-align:left;transform:translate(-50%);width:100%;z-index:3}.vxe-table--render-default .vxe-body--column .vxe-cell--valid-error-wrapper{border-radius:var(--vxe-ui-border-radius);display:inline-block;pointer-events:auto}.vxe-table--render-default .vxe-body--column .vxe-cell--valid-error-theme-beautify{background-color:var(--vxe-ui-table-validate-error-color);color:#fff;padding:.2em .6em .3em}.vxe-table--render-default .vxe-body--column .vxe-cell--valid-error-theme-beautify .vxe-cell--valid-error-msg{background:transparent}.vxe-table--render-default .vxe-body--column .vxe-cell--valid-error-theme-normal{background-color:var(--vxe-ui-table-validate-error-background-color);color:var(--vxe-ui-table-validate-error-color)}.vxe-table--render-default .vxe-body--column.col--active,.vxe-table--render-default .vxe-body--column.col--selected{position:relative}.vxe-table--render-default .vxe-body--column.col--valid-error .vxe-default-input,.vxe-table--render-default .vxe-body--column.col--valid-error .vxe-default-select,.vxe-table--render-default .vxe-body--column.col--valid-error .vxe-default-textarea,.vxe-table--render-default .vxe-body--column.col--valid-error .vxe-ico-picker,.vxe-table--render-default .vxe-body--column.col--valid-error .vxe-input{border-color:var(--vxe-ui-table-validate-error-color)}.vxe-table--render-default.valid-msg--single .vxe-body--row:last-child .vxe-cell--valid-error-tip{bottom:100%}.vxe-table--render-default.valid-msg--single .vxe-body--row:last-child:first-child .vxe-cell--valid-error-tip{bottom:auto}.vxe-table--render-default.valid-msg--full .vxe-body--row:last-child .vxe-cell--valid-error-tip{top:calc(100% - 1.3em)}.vxe-table--render-default.old-cell-valid .vxe-body--column.col--valid-error .vxe-cell--valid-error-tip{bottom:calc(100% + 4px);left:50%;pointer-events:none;position:absolute;text-align:center;transform:translate(-50%);width:320px;z-index:3}.vxe-table--render-default.old-cell-valid .vxe-body--column.col--valid-error .vxe-cell--valid-error-tip .vxe-cell--valid-error-msg{background-color:#f56c6c;border-radius:-var(-vxe-border-radius);color:#fff;display:inline-block;padding:8px 12px;pointer-events:auto}.vxe-table--render-default.old-cell-valid .vxe-body--row:first-child .vxe-cell--valid-error-tip{bottom:auto;top:calc(100% + 4px)}.vxe-table--render-default.old-cell-valid .vxe-body--column:first-child .vxe-cell--valid-error-tip{left:10px;text-align:left;transform:translate(0)}.vxe-table--render-default .vxe-body--row.row--pending{color:var(--vxe-ui-table-validate-error-color);cursor:no-drop;text-decoration:line-through}.vxe-table--render-default .vxe-body--row.row--pending .vxe-body--column{position:relative}.vxe-table--render-default .vxe-body--row.row--pending .vxe-body--column:after{border-bottom:1px solid var(--vxe-ui-table-validate-error-color);content:"";height:0;left:0;position:absolute;top:50%;width:100%;z-index:1}.vxe-table--render-default .vxe-body--row.row--new>.vxe-body--column{position:relative}.vxe-table--render-default .vxe-body--row.row--new>.vxe-body--column:before{border-color:transparent var(--vxe-ui-table-cell-dirty-insert-color) transparent transparent;border-style:solid;border-width:var(--vxe-ui-table-cell-dirty-width);content:"";left:calc(var(--vxe-ui-table-cell-dirty-width)*-1);position:absolute;top:calc(var(--vxe-ui-table-cell-dirty-width)*-1);transform:rotate(45deg)}.vxe-table--render-default .vxe-body--column.col--dirty{position:relative}.vxe-table--render-default .vxe-body--column.col--dirty:before{border-color:transparent var(--vxe-ui-table-cell-dirty-update-color) transparent transparent;border-style:solid;border-width:var(--vxe-ui-table-cell-dirty-width);content:"";left:calc(var(--vxe-ui-table-cell-dirty-width)*-1);position:absolute;top:calc(var(--vxe-ui-table-cell-dirty-width)*-1);transform:rotate(45deg)}.vxe-table--render-default.vxe-editable.cell--highlight .vxe-body--column.col--active{box-shadow:inset 0 0 0 2px var(--vxe-ui-font-primary-color)}.vxe-table--render-default.vxe-editable.cell--highlight .vxe-body--column.col--active.col--valid-error{box-shadow:inset 0 0 0 2px var(--vxe-ui-table-validate-error-color)}.vxe-table--render-default.vxe-editable.cell--highlight .vxe-body--column.col--active .vxe-cell .vxe-default-input,.vxe-table--render-default.vxe-editable.cell--highlight .vxe-body--column.col--active .vxe-cell .vxe-default-textarea{border:0;padding:0}.vxe-table--render-default.vxe-editable.cell--highlight .vxe-body--column.col--active .vxe-cell .vxe-input .vxe-input--inner{border:0;padding-left:0}.vxe-table--render-default.vxe-editable .vxe-body--column,.vxe-table--render-default.vxe-editable .vxe-body--column.col--active{padding:0}div.vxe-table--tooltip-wrapper.vxe-table--valid-error{background-color:var(--vxe-ui-table-validate-error-background-color);color:var(--vxe-ui-table-validate-error-color);padding:0}div.vxe-table--tooltip-wrapper.vxe-table--valid-error.old-cell-valid{background-color:#f56c6c;color:#fff;padding:8px 12px}.vxe-table--footer-wrapper{color:var(--vxe-ui-table-footer-font-color);margin-top:-1px}.vxe-table--footer-wrapper.body--wrapper{outline:0;overflow-x:auto}.vxe-footer--column.col--ellipsis>.vxe-cell{align-items:center;display:flex}.vxe-footer--column.col--ellipsis>.vxe-cell .vxe-cell--item{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vxe-grid{position:relative}.vxe-grid.is--loading:before{background-color:var(--vxe-ui-loading-background-color);content:"";height:100%;left:0;position:absolute;top:0;-webkit-user-select:none;-moz-user-select:none;user-select:none;width:100%;z-index:12}.vxe-grid.is--loading>.vxe-table .vxe-loading{background-color:transparent}.vxe-grid.is--maximize{background-color:var(--vxe-ui-layout-background-color);height:100%;left:0;padding:.5em 1em;position:fixed;top:0;width:100%}.vxe-grid .vxe-grid--bottom-wrapper,.vxe-grid .vxe-grid--form-wrapper,.vxe-grid .vxe-grid--top-wrapper{position:relative}.vxe-grid .vxe-grid--table-container{display:flex;flex-direction:row}.vxe-grid .vxe-grid--left-wrapper,.vxe-grid .vxe-grid--right-wrapper{flex-shrink:0;outline:0;overflow:auto}.vxe-grid .vxe-grid--table-wrapper{flex-grow:1;overflow:hidden}.vxe-grid{font-size:var(--vxe-ui-font-size-default)}.vxe-grid.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-grid.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-grid.size--mini{font-size:var(--vxe-ui-font-size-mini)}.vxe-toolbar{align-items:center;background-color:var(--vxe-ui-layout-background-color);color:var(--vxe-ui-font-color);display:flex;flex-direction:row;font-family:var(--vxe-ui-font-family);padding:.6em 0;position:relative}.vxe-toolbar:after{clear:both;content:"";display:block;height:0;overflow:hidden;visibility:hidden}.vxe-toolbar.is--perfect{background-color:var(--vxe-ui-table-header-background-color);border:solid var(--vxe-ui-table-border-color);border-width:1px 1px 0}.vxe-toolbar.is--loading:before{background-color:var(--vxe-ui-loading-background-color);content:"";height:100%;left:0;position:absolute;top:0;-webkit-user-select:none;-moz-user-select:none;user-select:none;width:100%;z-index:13}.vxe-toolbar .vxe-buttons--wrapper{flex-grow:1}.vxe-toolbar .vxe-buttons--wrapper>.vxe-button+.vxe-button--item,.vxe-toolbar .vxe-buttons--wrapper>.vxe-button--item+.vxe-button,.vxe-toolbar .vxe-buttons--wrapper>.vxe-button--item+.vxe-button--item{margin-left:.8em}.vxe-toolbar .vxe-buttons--wrapper>.vxe-button--item{display:inline-block}.vxe-toolbar .vxe-tools--wrapper>.vxe-button+.vxe-tool--item,.vxe-toolbar .vxe-tools--wrapper>.vxe-tool--item+.vxe-button,.vxe-toolbar .vxe-tools--wrapper>.vxe-tool--item+.vxe-tool--item{margin-left:.8em}.vxe-toolbar .vxe-tools--wrapper>.vxe-tool--item{display:inline-block}.vxe-toolbar .vxe-tools--wrapper>.vxe-button{align-items:center;display:flex;justify-content:center}.vxe-toolbar .vxe-buttons--wrapper,.vxe-toolbar .vxe-tools--operate,.vxe-toolbar .vxe-tools--wrapper{align-items:center;display:flex}.vxe-toolbar .vxe-buttons--wrapper,.vxe-toolbar .vxe-tools--wrapper{flex-wrap:wrap}.vxe-toolbar .vxe-tools--operate{flex-shrink:0}.vxe-toolbar .vxe-custom--wrapper{position:relative}.vxe-toolbar .vxe-custom--wrapper.is--active>.vxe-button{background-color:var(--vxe-ui-toolbar-custom-active-background-color);border-radius:50%}.vxe-toolbar{font-size:var(--vxe-ui-font-size-default)}.vxe-toolbar.size--medium{font-size:var(--vxe-ui-font-size-medium)}.vxe-toolbar.size--small{font-size:var(--vxe-ui-font-size-small)}.vxe-toolbar.size--mini{font-size:var(--vxe-ui-font-size-mini)}.fc-ref-table{display:flex;flex-wrap:wrap;gap:.5rem}.fc-ref-table-btn>i{font-size:25px!important;line-height:25px}.fc-ref-table-btn:hover{color:#1e88e5;cursor:pointer}:host,:root{--w-e-textarea-bg-color:#fff;--w-e-textarea-color:#333;--w-e-textarea-border-color:#ccc;--w-e-textarea-slight-border-color:#e8e8e8;--w-e-textarea-slight-color:#d4d4d4;--w-e-textarea-slight-bg-color:#f5f2f0;--w-e-textarea-selected-border-color:#b4d5ff;--w-e-textarea-handler-bg-color:#4290f7;--w-e-toolbar-color:#595959;--w-e-toolbar-bg-color:#fff;--w-e-toolbar-active-color:#333;--w-e-toolbar-active-bg-color:#f1f1f1;--w-e-toolbar-disabled-color:#999;--w-e-toolbar-border-color:#e8e8e8;--w-e-modal-button-bg-color:#fafafa;--w-e-modal-button-border-color:#d9d9d9}.w-e-text-container *,.w-e-toolbar *{box-sizing:border-box;margin:0;outline:none;padding:0}.w-e-text-container blockquote,.w-e-text-container li,.w-e-text-container p,.w-e-text-container td,.w-e-text-container th,.w-e-toolbar *{line-height:1.5}.w-e-text-container{background-color:var(--w-e-textarea-bg-color);color:var(--w-e-textarea-color);height:100%;position:relative}.w-e-text-container .w-e-scroll{-webkit-overflow-scrolling:touch;height:100%}.w-e-text-container [data-slate-editor]{word-wrap:break-word;border-top:1px solid transparent;min-height:100%;outline:0;padding:0 10px;white-space:pre-wrap}.w-e-text-container [data-slate-editor] p{margin:15px 0}.w-e-text-container [data-slate-editor] h1,.w-e-text-container [data-slate-editor] h2,.w-e-text-container [data-slate-editor] h3,.w-e-text-container [data-slate-editor] h4,.w-e-text-container [data-slate-editor] h5{margin:20px 0}.w-e-text-container [data-slate-editor] img{cursor:default;display:inline!important;max-width:100%;min-height:20px;min-width:20px}.w-e-text-container [data-slate-editor] span{text-indent:0}.w-e-text-container [data-slate-editor] [data-selected=true]{box-shadow:0 0 0 2px var(--w-e-textarea-selected-border-color)}.w-e-text-placeholder{font-style:italic;left:10px;top:17px;width:90%}.w-e-max-length-info,.w-e-text-placeholder{color:var(--w-e-textarea-slight-color);pointer-events:none;position:absolute;-webkit-user-select:none;-moz-user-select:none;user-select:none}.w-e-max-length-info{bottom:.5em;right:1em}.w-e-bar{background-color:var(--w-e-toolbar-bg-color);color:var(--w-e-toolbar-color);font-size:14px;padding:0 5px}.w-e-bar svg{fill:var(--w-e-toolbar-color);height:14px;width:14px}.w-e-bar-show{display:flex}.w-e-bar-hidden{display:none}.w-e-hover-bar{border:1px solid var(--w-e-toolbar-border-color);border-radius:3px;box-shadow:0 2px 5px #0000001f;position:absolute}.w-e-toolbar{flex-wrap:wrap;position:relative}.w-e-bar-divider{background-color:var(--w-e-toolbar-border-color);display:inline-flex;height:40px;margin:0 5px;width:1px}.w-e-bar-item{display:flex;height:40px;padding:4px;position:relative;text-align:center}.w-e-bar-item,.w-e-bar-item button{align-items:center;justify-content:center}.w-e-bar-item button{background:transparent;border:none;color:var(--w-e-toolbar-color);cursor:pointer;display:inline-flex;height:32px;overflow:hidden;padding:0 8px;white-space:nowrap}.w-e-bar-item button:hover{background-color:var(--w-e-toolbar-active-bg-color);color:var(--w-e-toolbar-active-color)}.w-e-bar-item button .title{margin-left:5px}.w-e-bar-item .active{background-color:var(--w-e-toolbar-active-bg-color);color:var(--w-e-toolbar-active-color)}.w-e-bar-item .disabled{color:var(--w-e-toolbar-disabled-color);cursor:not-allowed}.w-e-bar-item .disabled svg{fill:var(--w-e-toolbar-disabled-color)}.w-e-bar-item .disabled:hover{background-color:var(--w-e-toolbar-bg-color);color:var(--w-e-toolbar-disabled-color)}.w-e-bar-item .disabled:hover svg{fill:var(--w-e-toolbar-disabled-color)}.w-e-menu-tooltip-v5:before{background-color:var(--w-e-toolbar-active-color);border-radius:5px;color:var(--w-e-toolbar-bg-color);content:attr(data-tooltip);font-size:.75em;padding:5px 10px;text-align:center;top:40px;white-space:pre;z-index:1}.w-e-menu-tooltip-v5:after,.w-e-menu-tooltip-v5:before{opacity:0;position:absolute;transition:opacity .6s;visibility:hidden}.w-e-menu-tooltip-v5:after{border:5px solid transparent;border-bottom:5px solid var(--w-e-toolbar-active-color);content:"";top:30px}.w-e-menu-tooltip-v5:hover:after,.w-e-menu-tooltip-v5:hover:before{opacity:1;visibility:visible}.w-e-menu-tooltip-v5.tooltip-right:before{left:100%;top:10px}.w-e-menu-tooltip-v5.tooltip-right:after{border-bottom-color:transparent;border-left-color:transparent;border-right-color:var(--w-e-toolbar-active-color);border-top-color:transparent;left:100%;margin-left:-10px;top:16px}.w-e-bar-item-group .w-e-bar-item-menus-container{background-color:var(--w-e-toolbar-bg-color);border:1px solid var(--w-e-toolbar-border-color);border-radius:3px;box-shadow:0 2px 10px #0000001f;display:none;left:0;margin-top:40px;position:absolute;top:0;z-index:1}.w-e-bar-item-group:hover .w-e-bar-item-menus-container{display:block}.w-e-select-list{background-color:var(--w-e-toolbar-bg-color);border:1px solid var(--w-e-toolbar-border-color);border-radius:3px;box-shadow:0 2px 10px #0000001f;left:0;margin-top:40px;max-height:350px;min-width:100px;overflow-y:auto;position:absolute;top:0;z-index:1}.w-e-select-list ul{line-height:1;list-style:none}.w-e-select-list ul .selected{background-color:var(--w-e-toolbar-active-bg-color)}.w-e-select-list ul li{cursor:pointer;padding:7px 0 7px 25px;position:relative;text-align:left;white-space:nowrap}.w-e-select-list ul li:hover{background-color:var(--w-e-toolbar-active-bg-color)}.w-e-select-list ul li svg{left:0;margin-left:5px;margin-top:-7px;position:absolute;top:50%}.w-e-bar-bottom .w-e-select-list{bottom:0;margin-bottom:40px;margin-top:0;top:inherit}.w-e-drop-panel{background-color:var(--w-e-toolbar-bg-color);border:1px solid var(--w-e-toolbar-border-color);border-radius:3px;box-shadow:0 2px 10px #0000001f;margin-top:40px;min-width:200px;padding:10px;position:absolute;top:0;z-index:1}.w-e-bar-bottom .w-e-drop-panel{bottom:0;margin-bottom:40px;margin-top:0;top:inherit}.w-e-modal{background-color:var(--w-e-toolbar-bg-color);border:1px solid var(--w-e-toolbar-border-color);border-radius:3px;box-shadow:0 2px 10px #0000001f;color:var(--w-e-toolbar-color);font-size:14px;min-height:40px;min-width:100px;padding:20px 15px 0;position:absolute;text-align:left;z-index:1}.w-e-modal .btn-close{cursor:pointer;line-height:1;padding:5px;position:absolute;right:8px;top:7px}.w-e-modal .btn-close svg{fill:var(--w-e-toolbar-color);height:10px;width:10px}.w-e-modal .babel-container{display:block;margin-bottom:15px}.w-e-modal .babel-container span{display:block;margin-bottom:10px}.w-e-modal .button-container{margin-bottom:15px}.w-e-modal button{background-color:var(--w-e-modal-button-bg-color);cursor:pointer;font-weight:400;height:32px;padding:4.5px 15px;text-align:center;touch-action:manipulation;transition:all .3s cubic-bezier(.645,.045,.355,1);-webkit-user-select:none;-moz-user-select:none;user-select:none;white-space:nowrap}.w-e-modal button,.w-e-modal input[type=number],.w-e-modal input[type=text],.w-e-modal textarea{border:1px solid var(--w-e-modal-button-border-color);border-radius:4px;color:var(--w-e-toolbar-color)}.w-e-modal input[type=number],.w-e-modal input[type=text],.w-e-modal textarea{font-feature-settings:"tnum";background-color:var(--w-e-toolbar-bg-color);font-variant:tabular-nums;padding:4.5px 11px;transition:all .3s;width:100%}.w-e-modal textarea{min-height:60px}body .w-e-modal,body .w-e-modal *{box-sizing:border-box}.w-e-progress-bar{background-color:var(--w-e-textarea-handler-bg-color);height:1px;position:absolute;transition:width .3s;width:0}.w-e-full-screen-container{bottom:0!important;display:flex!important;flex-direction:column!important;height:100%!important;left:0!important;margin:0!important;padding:0!important;position:fixed;right:0!important;top:0!important;width:100%!important}.w-e-full-screen-container [data-w-e-textarea=true]{flex:1!important}.w-e-text-container [data-slate-editor] code{background-color:var(--w-e-textarea-slight-bg-color);border-radius:3px;font-family:monospace;padding:3px}.w-e-panel-content-color{list-style:none;text-align:left;width:230px}.w-e-panel-content-color li{border:1px solid var(--w-e-toolbar-bg-color);border-radius:3px;cursor:pointer;display:inline-block;padding:2px}.w-e-panel-content-color li:hover{border-color:var(--w-e-toolbar-color)}.w-e-panel-content-color li .color-block{border:1px solid var(--w-e-toolbar-border-color);border-radius:3px;height:17px;width:17px}.w-e-panel-content-color .active{border-color:var(--w-e-toolbar-color)}.w-e-panel-content-color .clear{line-height:1.5;margin-bottom:5px;width:100%}.w-e-panel-content-color .clear svg{height:16px;margin-bottom:-4px;width:16px}.w-e-text-container [data-slate-editor] blockquote{background-color:var(--w-e-textarea-slight-bg-color);border-left:8px solid var(--w-e-textarea-selected-border-color);display:block;font-size:100%;line-height:1.5;margin:10px 0;padding:10px}.w-e-panel-content-emotion{font-size:20px;list-style:none;text-align:left;width:300px}.w-e-panel-content-emotion li{border-radius:3px;cursor:pointer;display:inline-block;padding:0 5px}.w-e-panel-content-emotion li:hover{background-color:var(--w-e-textarea-slight-bg-color)}.w-e-textarea-divider{border-radius:3px;margin:20px auto;padding:20px}.w-e-textarea-divider hr{background-color:var(--w-e-textarea-border-color);border:0;display:block;height:1px}.w-e-text-container [data-slate-editor] pre>code{background-color:var(--w-e-textarea-slight-bg-color);border:1px solid var(--w-e-textarea-slight-border-color);border-radius:4px;display:block;font-size:14px;padding:10px;text-indent:0}.w-e-text-container [data-slate-editor] .w-e-image-container{display:inline-block;margin:0 3px}.w-e-text-container [data-slate-editor] .w-e-image-container:hover{box-shadow:0 0 0 2px var(--w-e-textarea-selected-border-color)}.w-e-text-container [data-slate-editor] .w-e-selected-image-container{overflow:hidden;position:relative}.w-e-text-container [data-slate-editor] .w-e-selected-image-container .w-e-image-dragger{background-color:var(--w-e-textarea-handler-bg-color);height:7px;position:absolute;width:7px}.w-e-text-container [data-slate-editor] .w-e-selected-image-container .left-top{cursor:nwse-resize;left:0;top:0}.w-e-text-container [data-slate-editor] .w-e-selected-image-container .right-top{cursor:nesw-resize;right:0;top:0}.w-e-text-container [data-slate-editor] .w-e-selected-image-container .left-bottom{bottom:0;cursor:nesw-resize;left:0}.w-e-text-container [data-slate-editor] .w-e-selected-image-container .right-bottom{bottom:0;cursor:nwse-resize;right:0}.w-e-text-container [contenteditable=false] .w-e-image-container:hover,.w-e-text-container [data-slate-editor] .w-e-selected-image-container:hover{box-shadow:none}.w-e-text-container [data-slate-editor] .table-container{border:1px dashed var(--w-e-textarea-border-color);border-radius:5px;margin-top:10px;overflow-x:auto;padding:10px;width:100%}.w-e-text-container [data-slate-editor] table{border-collapse:collapse}.w-e-text-container [data-slate-editor] table td,.w-e-text-container [data-slate-editor] table th{border:1px solid var(--w-e-textarea-border-color);line-height:1.5;min-width:30px;padding:3px 5px;text-align:left}.w-e-text-container [data-slate-editor] table th{background-color:var(--w-e-textarea-slight-bg-color);font-weight:700;text-align:center}.w-e-panel-content-table{background-color:var(--w-e-toolbar-bg-color)}.w-e-panel-content-table table{border-collapse:collapse}.w-e-panel-content-table td{border:1px solid var(--w-e-toolbar-border-color);cursor:pointer;height:15px;padding:3px 5px;width:20px}.w-e-panel-content-table td.active{background-color:var(--w-e-toolbar-active-bg-color)}.w-e-textarea-video-container{background-image:linear-gradient(45deg,#eee 25%,transparent 0,transparent 75%,#eee 0,#eee),linear-gradient(45deg,#eee 25%,#fff 0,#fff 75%,#eee 0,#eee);background-position:0 0,10px 10px;background-size:20px 20px;border:1px dashed var(--w-e-textarea-border-color);border-radius:5px;margin:10px auto 0;padding:10px 0;text-align:center}.w-e-text-container [data-slate-editor] pre>code{word-wrap:normal;font-family:Consolas,Monaco,Andale Mono,Ubuntu Mono,monospace;-webkit-hyphens:none;hyphens:none;line-height:1.5;margin:.5em 0;overflow:auto;padding:1em;-moz-tab-size:4;-o-tab-size:4;tab-size:4;text-align:left;text-shadow:0 1px #fff;white-space:pre;word-break:normal;word-spacing:normal}.w-e-text-container [data-slate-editor] pre>code .token.cdata,.w-e-text-container [data-slate-editor] pre>code .token.comment,.w-e-text-container [data-slate-editor] pre>code .token.doctype,.w-e-text-container [data-slate-editor] pre>code .token.prolog{color:#708090}.w-e-text-container [data-slate-editor] pre>code .token.punctuation{color:#999}.w-e-text-container [data-slate-editor] pre>code .token.namespace{opacity:.7}.w-e-text-container [data-slate-editor] pre>code .token.boolean,.w-e-text-container [data-slate-editor] pre>code .token.constant,.w-e-text-container [data-slate-editor] pre>code .token.deleted,.w-e-text-container [data-slate-editor] pre>code .token.number,.w-e-text-container [data-slate-editor] pre>code .token.property,.w-e-text-container [data-slate-editor] pre>code .token.symbol,.w-e-text-container [data-slate-editor] pre>code .token.tag{color:#905}.w-e-text-container [data-slate-editor] pre>code .token.attr-name,.w-e-text-container [data-slate-editor] pre>code .token.builtin,.w-e-text-container [data-slate-editor] pre>code .token.char,.w-e-text-container [data-slate-editor] pre>code .token.inserted,.w-e-text-container [data-slate-editor] pre>code .token.selector,.w-e-text-container [data-slate-editor] pre>code .token.string{color:#690}.w-e-text-container [data-slate-editor] pre>code .language-css .token.string,.w-e-text-container [data-slate-editor] pre>code .style .token.string,.w-e-text-container [data-slate-editor] pre>code .token.entity,.w-e-text-container [data-slate-editor] pre>code .token.operator,.w-e-text-container [data-slate-editor] pre>code .token.url{color:#9a6e3a}.w-e-text-container [data-slate-editor] pre>code .token.atrule,.w-e-text-container [data-slate-editor] pre>code .token.attr-value,.w-e-text-container [data-slate-editor] pre>code .token.keyword{color:#07a}.w-e-text-container [data-slate-editor] pre>code .token.class-name,.w-e-text-container [data-slate-editor] pre>code .token.function{color:#dd4a68}.w-e-text-container [data-slate-editor] pre>code .token.important,.w-e-text-container [data-slate-editor] pre>code .token.regex,.w-e-text-container [data-slate-editor] pre>code .token.variable{color:#e90}.w-e-text-container [data-slate-editor] pre>code .token.bold,.w-e-text-container [data-slate-editor] pre>code .token.important{font-weight:700}.w-e-text-container [data-slate-editor] pre>code .token.italic{font-style:italic}.w-e-text-container [data-slate-editor] pre>code .token.entity{cursor:help}:root{--vxe-ui-font-family:-apple-system,BlinkMacSystemFont,Segoe UI,PingFang SC,Hiragino Sans GB,Microsoft YaHei,Helvetica Neue,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol;--vxe-ui-font-size-large:15px;--vxe-ui-font-size-default:14px;--vxe-ui-font-size-medium:14px;--vxe-ui-font-size-small:13px;--vxe-ui-font-size-mini:12px;--vxe-ui-font-secondary-color:#909399;--vxe-ui-font-placeholder-color:#a8abb2;--vxe-ui-base-border-radius:4px;--vxe-ui-layout-padding-qtr:2px;--vxe-ui-layout-padding-half:4px;--vxe-ui-layout-padding-default:8px;--vxe-ui-layout-padding-double:16px;--vxe-ui-layout-padding-threefold:24px;--vxe-ui-layout-aside-default-width:300px;--vxe-ui-layout-aside-collapse-width:60px;--vxe-ui-menu-item-height:44px;--vxe-ui-menu-icon-width:1.5em;--vxe-ui-button-max-width:500px;--vxe-ui-button-height-default:34px;--vxe-ui-button-height-medium:32px;--vxe-ui-button-height-small:30px;--vxe-ui-button-height-mini:28px;--vxe-ui-button-round-border-radius-default:17px;--vxe-ui-button-round-border-radius-medium:16px;--vxe-ui-button-round-border-radius-small:15px;--vxe-ui-button-round-border-radius-mini:14px;--vxe-ui-input-disabled-color:#dcdfe6;--vxe-ui-input-number-disabled-color:#e4e7ed;--vxe-ui-input-date-festival-color:#999;--vxe-ui-input-date-festival-important-color:var(--vxe-ui-font-primary-color);--vxe-ui-input-date-notice-background-color:red;--vxe-ui-input-date-picker-hover-background-color:#f2f6fc;--vxe-ui-input-date-picker-selected-color:#fff;--vxe-ui-input-date-time-confirm-button-color:#fff;--vxe-ui-input-date-picker-festival-selected-color:var(--vxe-ui-input-date-picker-selected-color);--vxe-ui-input-date-picker-notice-selected-background-color:var(--vxe-ui-input-date-picker-selected-color);--vxe-ui-input-date-extra-color:#67c23a;--vxe-ui-input-date-extra-important-color:#fd2222;--vxe-ui-input-date-title-height-default:30px;--vxe-ui-input-date-title-height-medium:29px;--vxe-ui-input-date-title-height-small:28px;--vxe-ui-input-date-title-height-mini:26px;--vxe-ui-input-date-time-week-row-height-default:38px;--vxe-ui-input-date-time-week-row-height-medium:36px;--vxe-ui-input-date-time-week-row-height-small:34px;--vxe-ui-input-date-time-week-row-height-mini:32px;--vxe-ui-input-date-month-year-row-height-default:48px;--vxe-ui-input-date-month-year-row-height-medium:46px;--vxe-ui-input-date-month-year-row-height-small:44px;--vxe-ui-input-date-month-year-row-height-mini:42px;--vxe-ui-input-date-quarter-row-height-default:60px;--vxe-ui-input-date-quarter-row-height-medium:58px;--vxe-ui-input-date-quarter-row-height-small:56px;--vxe-ui-input-date-quarter-row-height-mini:54px;--vxe-ui-input-height-default:var(--vxe-ui-button-height-default);--vxe-ui-input-height-medium:var(--vxe-ui-button-height-medium);--vxe-ui-input-height-small:var(--vxe-ui-button-height-small);--vxe-ui-input-height-mini:var(--vxe-ui-button-height-mini);--vxe-ui-input-count-color:#999;--vxe-ui-input-count-error-color:var(--vxe-ui-status-error-color);--vxe-ui-anchor-link-color:var(--vxe-ui-font-secondary-color);--vxe-ui-anchor-link-active-color:var(--vxe-ui-font-primary-color);--vxe-ui-breadcrumb-color:var(--vxe-ui-font-secondary-color);--vxe-ui-breadcrumb-current-item-color:var(--vxe-ui-font-color);--vxe-ui-loading-color:var(--vxe-ui-font-primary-color);--vxe-ui-tooltip-dark-color:#fff;--vxe-ui-tooltip-dark-background-color:#303133;--vxe-ui-form-item-min-height-default:48px;--vxe-ui-form-item-min-height-medium:44px;--vxe-ui-form-item-min-height-small:40px;--vxe-ui-form-item-min-height-mini:36px;--vxe-ui-form-validate-error-color:var(--vxe-ui-status-error-color);--vxe-ui-form-validate-error-background-color:inherit;--vxe-ui-form-design-widget-item-font-size:.9em;--vxe-ui-checkbox-font-size-default:15px;--vxe-ui-checkbox-font-size-medium:14px;--vxe-ui-checkbox-font-size-small:13px;--vxe-ui-checkbox-font-size-mini:12px;--vxe-ui-checkbox-checked-width:.32em;--vxe-ui-checkbox-checked-height:.64em;--vxe-ui-checkbox-indeterminate-width:.6em;--vxe-ui-checkbox-indeterminate-height:2px;--vxe-ui-checkbox-border-width:2px;--vxe-ui-checkbox-border-radius:2px;--vxe-ui-checkbox-icon-background-color:#fff;--vxe-ui-checkbox-checked-icon-border-color:#fff;--vxe-ui-checkbox-indeterminate-icon-background-color:#fff;--vxe-ui-radio-font-size-default:15px;--vxe-ui-radio-font-size-medium:14px;--vxe-ui-radio-font-size-small:13px;--vxe-ui-radio-font-size-mini:12px;--vxe-ui-radio-border-width:.32em;--vxe-ui-radio-icon-background-color:#fff;--vxe-ui-radio-checked-icon-background-color:#fff;--vxe-ui-radio-indeterminate-icon-background-color:#fff;--vxe-ui-select-option-height-default:30px;--vxe-ui-select-option-height-medium:28px;--vxe-ui-select-option-height-small:26px;--vxe-ui-select-option-height-mini:24px;--vxe-ui-select-empty-color:#c0c4cc;--vxe-ui-select-title-color:#909399;--vxe-ui-pulldown-option-height-default:var(--vxe-ui-select-option-height-default);--vxe-ui-pulldown-option-height-medium:var(--vxe-ui-select-option-height-medium);--vxe-ui-pulldown-option-height-small:var(--vxe-ui-select-option-height-small);--vxe-ui-pulldown-option-height-mini:var(--vxe-ui-select-option-height-mini);--vxe-ui-switch-font-color:#fff;--vxe-ui-switch-icon-background-color:#fff;--vxe-ui-switch-open-background-color:var(--vxe-ui-font-primary-color);--vxe-ui-switch-disabled-background-color:rgba(0,0,0,.15);--vxe-ui-upload-file-button-border-style:dashed;--vxe-ui-upload-image-button-border-style:dashed;--vxe-ui-upload-image-wh-default:120px;--vxe-ui-upload-image-wh-medium:104px;--vxe-ui-upload-image-wh-small:88px;--vxe-ui-upload-image-wh-mini:72px;--vxe-ui-card-padding:12px;--vxe-ui-tree-node-height:2em;--vxe-ui-tree-node-line-color:#909399;--vxe-ui-tree-node-line-style:dotted;--vxe-ui-tree-node-line-width:1px;--vxe-ui-tabs-header-height-default:40px;--vxe-ui-tabs-header-height-medium:38px;--vxe-ui-tabs-header-height-small:36px;--vxe-ui-tabs-header-height-mini:32px;--vxe-ui-calendar-hover-background-color:#f2f6fc;--vxe-ui-calendar-selected-color:#fff;--vxe-ui-calendar-festival-selected-color:var(--vxe-ui-calendar-selected-color);--vxe-ui-calendar-notice-selected-background-color:var(--vxe-ui-calendar-selected-color)}[data-vxe-ui-theme=light]{--vxe-ui-font-color:#606266;--vxe-ui-font-tinge-color:#d4d5d7;--vxe-ui-font-lighten-color:#797b80;--vxe-ui-font-darken-color:#47494c;--vxe-ui-font-disabled-color:#bfbfbf;--vxe-ui-font-primary-color:#409eff;--vxe-ui-font-primary-hover-color:#f5f7fa;--vxe-ui-font-primary-tinge-color:#e8f3ff;--vxe-ui-font-primary-lighten-color:#73b8ff;--vxe-ui-font-primary-darken-color:#0d84ff;--vxe-ui-font-primary-disabled-color:#a6d2ff;--vxe-ui-status-success-color:#67c23a;--vxe-ui-status-info-color:#909399;--vxe-ui-status-warning-color:#e6a23c;--vxe-ui-status-danger-color:#f56c6c;--vxe-ui-status-error-color:#f56c6c;--vxe-ui-status-success-tinge-color:#eef8e9;--vxe-ui-status-info-tinge-color:#f5f5f6;--vxe-ui-status-warning-tinge-color:#fcf4e8;--vxe-ui-status-danger-tinge-color:var(--vxe-ui-status-error-tinge-color);--vxe-ui-status-error-tinge-color:#fef2f2;--vxe-ui-status-success-lighten-color:#85cf60;--vxe-ui-status-info-lighten-color:#abadb1;--vxe-ui-status-warning-lighten-color:#ecb869;--vxe-ui-status-danger-lighten-color:var(--vxe-ui-status-error-lighten-color);--vxe-ui-status-error-lighten-color:#f89c9c;--vxe-ui-status-success-darken-color:#529b2e;--vxe-ui-status-info-darken-color:#767980;--vxe-ui-status-warning-darken-color:#d48a1b;--vxe-ui-status-danger-darken-color:var(--vxe-ui-status-error-darken-color);--vxe-ui-status-error-darken-color:#f56c6c;--vxe-ui-status-success-disabled-color:#a3db87;--vxe-ui-status-info-disabled-color:#c5c7ca;--vxe-ui-status-warning-disabled-color:#f2cd96;--vxe-ui-status-danger-disabled-color:var(--vxe-ui-status-error-disabled-color);--vxe-ui-status-error-disabled-color:#f5a8a8;--vxe-ui-base-popup-border-color:#dadce0;--vxe-ui-base-popup-box-shadow:0 0 10px 0 rgba(0,0,0,.16);--vxe-ui-base-drag-background-color:#dde9fd;--vxe-ui-base-active-background-color:#e6f4ff;--vxe-ui-base-hover-background-color:rgba(0,0,0,.04);--vxe-ui-layout-background-color:#fff;--vxe-ui-input-border-color:#dcdfe6;--vxe-ui-input-placeholder-color:#c0c4cc;--vxe-ui-input-disabled-background-color:#f3f3f3;--vxe-ui-modal-header-background-color:#f8f8f8;--vxe-ui-tabs-card-header-background-color:#f5f7fa;--vxe-ui-tabs-close-hover-background-color:rgba(0,0,0,.1);--vxe-ui-tabs-bar-scrolling-box-shadow-color:rgba(0,0,0,.12);--vxe-ui-menu-item-hover-color:#409eff;--vxe-ui-menu-collapse-wrapper-box-shadow:var(--vxe-ui-base-popup-box-shadow);--vxe-ui-loading-background-color:hsla(0,0%,100%,.5);--vxe-ui-form-title-background-color:#f8f8f9;--vxe-ui-form-border-color:#e8eaec;--vxe-ui-form-design-widget-hover-background-color:var(--vxe-ui-base-hover-background-color);--vxe-ui-form-design-sub-widget-hover-background-color:rgba(0,0,0,.05);--vxe-ui-list-design-table-border-color:#e8eaec;--vxe-ui-list-design-table-header-background-color:#f8f8f9;--vxe-ui-switch-close-background-color:rgba(0,0,0,.35);--vxe-ui-upload-drag-over-background-color:rgba(255,255,200,.8);--vxe-ui-tree-node-hover-background-color:#f5f7fa;--vxe-ui-tree-node-radio-checked-background-color:#fff3e0;--vxe-ui-tree-node-hover-radio-checked-background-color:#ffebbc;--vxe-ui-tree-node-checkbox-checked-background-color:#fff3e0;--vxe-ui-tree-node-hover-checkbox-checked-background-color:#ffebbc;--vxe-ui-tree-node-current-background-color:#e6f7ff;--vxe-ui-tree-node-hover-current-background-color:#d7effb;--vxe-ui-rate-item-color:#f7ba2a}[data-vxe-ui-theme=dark]{--vxe-ui-font-color:#a0a3a7;--vxe-ui-font-tinge-color:#33353b;--vxe-ui-font-lighten-color:#797b80;--vxe-ui-font-darken-color:#47494c;--vxe-ui-font-disabled-color:#464646;--vxe-ui-font-primary-color:#409eff;--vxe-ui-font-primary-hover-color:#202326;--vxe-ui-font-primary-tinge-color:#3a4653;--vxe-ui-font-primary-lighten-color:#73b8ff;--vxe-ui-font-primary-darken-color:#0d84ff;--vxe-ui-font-primary-disabled-color:#a6d2ff;--vxe-ui-status-success-color:#67c23a;--vxe-ui-status-info-color:#909399;--vxe-ui-status-warning-color:#e6a23c;--vxe-ui-status-danger-color:#f56c6c;--vxe-ui-status-error-color:#f56c6c;--vxe-ui-status-success-tinge-color:#33412f;--vxe-ui-status-info-tinge-color:#38383b;--vxe-ui-status-warning-tinge-color:#332c22;--vxe-ui-status-danger-tinge-color:var(--vxe-ui-status-error-tinge-color);--vxe-ui-status-error-tinge-color:#372525;--vxe-ui-status-success-lighten-color:#85cf60;--vxe-ui-status-info-lighten-color:#abadb1;--vxe-ui-status-warning-lighten-color:#ecb869;--vxe-ui-status-danger-lighten-color:var(--vxe-ui-status-error-lighten-color);--vxe-ui-status-error-lighten-color:#f89c9c;--vxe-ui-status-success-darken-color:#529b2e;--vxe-ui-status-info-darken-color:#767980;--vxe-ui-status-warning-darken-color:#d48a1b;--vxe-ui-status-danger-darken-color:var(--vxe-ui-status-error-darken-color);--vxe-ui-status-error-darken-color:#f56c6c;--vxe-ui-status-success-disabled-color:#a3db87;--vxe-ui-status-info-disabled-color:#c5c7ca;--vxe-ui-status-warning-disabled-color:#f2cd96;--vxe-ui-status-danger-disabled-color:var(--vxe-ui-status-error-disabled-color);--vxe-ui-status-error-disabled-color:#f5a8a8;--vxe-ui-base-popup-border-color:#424242;--vxe-ui-base-popup-box-shadow:0px 12px 30px 8px rgba(0,0,0,.5);--vxe-ui-base-drag-background-color:#2e3741;--vxe-ui-base-active-background-color:#18222c;--vxe-ui-base-hover-background-color:#191a1c;--vxe-ui-layout-background-color:#121212;--vxe-ui-input-border-color:#424242;--vxe-ui-input-placeholder-color:#3c3d3e;--vxe-ui-input-disabled-background-color:#262727;--vxe-ui-modal-header-background-color:var(--vxe-ui-layout-background-color);--vxe-ui-tabs-card-header-background-color:#1d1e1f;--vxe-ui-tabs-close-hover-background-color:rgba(48,48,0,.8);--vxe-ui-tabs-bar-scrolling-box-shadow-color:rgba(0,0,0,.8);--vxe-ui-menu-item-hover-color:var(--vxe-ui-font-primary-color);--vxe-ui-menu-collapse-wrapper-box-shadow:var(--vxe-ui-base-popup-box-shadow);--vxe-ui-loading-background-color:hsla(0,0%,100%,.1);--vxe-ui-form-title-background-color:#28282a;--vxe-ui-form-border-color:#37373a;--vxe-ui-form-design-widget-hover-background-color:var(--vxe-ui-base-hover-background-color);--vxe-ui-form-design-sub-widget-hover-background-color:#27292b;--vxe-ui-list-design-table-border-color:#37373a;--vxe-ui-list-design-table-header-background-color:#28282a;--vxe-ui-switch-close-background-color:#4c4d4f;--vxe-ui-upload-drag-over-background-color:rgba(48,48,0,.8);--vxe-ui-tree-node-hover-background-color:#262727;--vxe-ui-tree-node-radio-checked-background-color:#604820;--vxe-ui-tree-node-hover-radio-checked-background-color:#6e5326;--vxe-ui-tree-node-checkbox-checked-background-color:#604820;--vxe-ui-tree-node-hover-checkbox-checked-background-color:#6e5326;--vxe-ui-tree-node-current-background-color:#18222c;--vxe-ui-tree-node-hover-current-background-color:#262727;--vxe-ui-rate-item-color:#bd9537;color-scheme:dark}[class*=vxe-],[class*=vxe-] :after,[class*=vxe-] :before,[class*=vxe-]:after,[class*=vxe-]:before{box-sizing:border-box}[class*=vxe-]{font-feature-settings:"tnum";font-variant:tabular-nums}._fc-upload-preview{border-radius:5px;display:inline-block;height:120px;overflow:hidden;width:120px}@font-face{font-family:fc-icon;src:url(data:font/woff;base64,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) format("woff")}.fc-icon{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:fc-icon!important;font-size:16px;font-style:normal}.icon-up:before{content:"\\e697";display:inline-block;transform:rotate(180deg)}.icon-down:before{content:"\\e609"}.icon-alignitems-flexstart:before{content:"\\e67f";display:inline-block;transform:rotate(180deg)}.icon-align-center:before{content:"\\e6a5";display:inline-block;transform:rotate(90deg)}.icon-align-flexstart:before{content:"\\e6a4";display:inline-block;transform:rotate(90deg)}.icon-align-spacearound:before{content:"\\e670";display:inline-block;transform:rotate(-90deg)}.icon-align-spacebetween:before{content:"\\e695";display:inline-block;transform:rotate(-90deg)}.icon-align-stretch:before{content:"\\e6a7";display:inline-block;transform:rotate(-90deg)}.icon-align-flexend:before{content:"\\e6a4";display:inline-block;transform:rotate(-90deg)}.icon-justify-flexend:before{content:"\\e6a4";display:inline-block;transform:rotate(180deg)}.icon-direction-row:before{content:"\\e68b";display:inline-block;transform:rotate(180deg)}.icon-direction-column:before{content:"\\e68b";display:inline-block;transform:rotate(-90deg)}.icon-direction-columnreverse:before{content:"\\e68b";display:inline-block;transform:rotate(90deg)}.icon-arrow:before{content:"\\e697";display:inline-block;transform:rotate(180deg)}.icon-cell:before{content:"\\e654"}.icon-table:before{content:"\\eb0a"}.icon-next-step:before{content:"\\e6b4";display:inline-block;transform:rotateY(180deg)}.icon-grid:before{content:"\\e65c";display:inline-block;transform:rotate(90deg)}.icon-alignitems-stretch:before{content:"\\e67e"}.icon-alignitems-flexend:before{content:"\\e67f"}.icon-check:before{content:"\\e680"}.icon-auto:before{content:"\\e681"}.icon-config-event:before{content:"\\e66e"}.icon-calendar:before{content:"\\e683"}.icon-config-style:before{content:"\\e684"}.icon-copy:before{content:"\\e676"}.icon-config-advanced:before{content:"\\e686"}.icon-config-props:before{content:"\\e687"}.icon-delete-circle2:before{content:"\\e688"}.icon-delete-circle:before,.icon-delete2:before{content:"\\e689"}.icon-delete:before{content:"\\e68a"}.icon-direction-rowreverse:before{content:"\\e68b"}.icon-display-flex:before{content:"\\e68c"}.icon-dialog:before{content:"\\e66f"}.icon-drag:before{content:"\\e68e"}.icon-display-block:before{content:"\\e68f"}.icon-data:before{content:"\\e690"}.icon-edit2:before{content:"\\e691"}.icon-edit:before{content:"\\e692"}.icon-add-col:before{content:"\\e693"}.icon-display-inlineblock:before{content:"\\e694"}.icon-config-base:before{content:"\\e6bf"}.icon-config-validate:before{content:"\\e696"}.icon-down:before{content:"\\e697"}.icon-display-inline:before{content:"\\e698"}.icon-eye:before{content:"\\e699"}.icon-eye-close:before{content:"\\e69a"}.icon-import:before{content:"\\e6a6"}.icon-preview:before{content:"\\e69b"}.icon-flex-nowrap:before{content:"\\e69c"}.icon-folder:before{content:"\\e69d"}.icon-form-circle:before{content:"\\e69e"}.icon-flex-wrap:before{content:"\\e69f"}.icon-form:before{content:"\\e6a0"}.icon-form-item:before{content:"\\e6a1"}.icon-icon:before{content:"\\e6a2"}.icon-image:before{content:"\\e6a3"}.icon-justify-flexstart:before{content:"\\e6a4"}.icon-justify-center:before{content:"\\e6a5"}.icon-justify-spacearound:before{content:"\\e670"}.icon-justify-stretch:before{content:"\\e6a7"}.icon-link2:before{content:"\\e6a8"}.icon-justify-spacebetween:before{content:"\\e695"}.icon-minus:before{content:"\\e6aa"}.icon-menu2:before{content:"\\e6ab"}.icon-more:before{content:"\\e6ac"}.icon-menu:before{content:"\\e6ad"}.icon-language:before{content:"\\e6ae"}.icon-pad:before{content:"\\e6af"}.icon-mobile:before{content:"\\e6b0"}.icon-page-max:before{content:"\\e6b1"}.icon-move:before{content:"\\e6b2"}.icon-page-min:before{content:"\\e6b3"}.icon-pre-step:before{content:"\\e6b4"}.icon-pc:before{content:"\\e6b5"}.icon-page:before{content:"\\e6b6"}.icon-refresh:before{content:"\\e6b7"}.icon-radius:before{content:"\\e6b8"}.icon-save-filled:before{content:"\\e6b9"}.icon-question:before{content:"\\e6ba"}.icon-scroll:before{content:"\\e6bb"}.icon-script:before{content:"\\e6bc"}.icon-setting:before{content:"\\e6bd"}.icon-save-online:before,.icon-save:before{content:"\\e6be"}.icon-task-add:before{content:"\\e68d"}.icon-shadow:before{content:"\\e6c0"}.icon-variable:before{content:"\\e6c1"}.icon-yes:before{content:"\\e6c2"}.icon-shadow-inset:before{content:"\\e6c3"}.icon-date:before{content:"\\e642"}.icon-date-range:before{content:"\\e643"}.icon-collapse:before{content:"\\e644"}.icon-slider:before{content:"\\e665"}.icon-switch:before{content:"\\e646"}.icon-subform:before{content:"\\e647"}.icon-time-range:before{content:"\\e685"}.icon-tree-select:before{content:"\\e649"}.icon-value:before{content:"\\e64a"}.icon-table-form3:before{content:"\\e6a9"}.icon-alert:before{content:"\\e64c"}.icon-card:before{content:"\\e64d"}.icon-checkbox:before{content:"\\e64e"}.icon-cascader:before{content:"\\e64f"}.icon-button:before{content:"\\e650"}.icon-data-table:before{content:"\\e651"}.icon-group:before{content:"\\e652"}.icon-divider:before{content:"\\e653"}.icon-flex:before{content:"\\e654"}.icon-descriptions:before{content:"\\e655"}.icon-html:before{content:"\\e656"}.icon-editor:before{content:"\\e657"}.icon-input:before{content:"\\e658"}.icon-link:before{content:"\\e659"}.icon-password:before{content:"\\e65a"}.icon-radio:before{content:"\\e65b"}.icon-row:before{content:"\\e65c"}.icon-inline:before{content:"\\e65d"}.icon-rate:before{content:"\\e65e"}.icon-color:before{content:"\\e65f"}.icon-select:before{content:"\\e660"}.icon-json:before{content:"\\e661"}.icon-number:before{content:"\\e662"}.icon-space:before{content:"\\e664"}.icon-step-form:before{content:"\\e663"}.icon-table-form:before{content:"\\e666"}.icon-table-form2:before{content:"\\e667"}.icon-time:before{content:"\\e668"}.icon-span:before{content:"\\e669"}.icon-textarea:before{content:"\\e66a"}.icon-tooltip:before{content:"\\e66b"}.icon-slot:before{content:"\\e66c"}.icon-transfer:before{content:"\\e66d"}.icon-upload:before{content:"\\e673"}.icon-tag:before{content:"\\e671"}.icon-watermark:before{content:"\\e672"}.icon-tab:before{content:"\\e674"}.icon-tree:before{content:"\\e675"}.icon-table:before{content:"\\e677"}.icon-add-child:before{content:"\\e678"}.icon-add2:before{content:"\\e679"}.icon-add:before{content:"\\e67a"}.icon-alignitems-baseline:before{content:"\\e67b"}.icon-add-circle:before{content:"\\e67c"}.icon-alignitems-center:before{content:"\\e67d"}@font-face{font-family:fc-icon-extend;src:url(data:font/woff2;base64,d09GMgABAAAAAAT0AAsAAAAACkgAAASmAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHFQGYACDSAqHLIYFATYCJAMYCw4ABCAFhFsHYxvQCMgehXHbksTCx8tNNRWVfHg88/2g1yU5iNo6wOzs+o9rWiRd9YUpylpgNeKDlwxCB+TkUNjZSbXy8M+9el/yMgfGciIYCwZsU8cE2dj/QQpWrNgGLVh//ljyxbMTiKZzjfx5FblI3IDOBzQcRaUdr0BvIBP1adgmaWeC2lUMeE3fAwLgOAlArSIOZ7nOVXGocn2MeJxAN0iuqrmVqx29GMkgIUaIdM/NGZkEFqgX6hyAidXvk3+4hBgobFV8k6STpZv7kxLpXFoikwD9h2IMBPanACyABthtzE/u5NEOxaZqh8ZRO5fEyEEgRmG8TiNAWiMdLp0rkzGwx0lCSP7lAQyCxqKA1IEIHOJqLEhJ5gZzowHAmNIauEGDDodZl87FElAAQORxH3UgK+TIEbFED2FeWxuFzWxxEzOUr10yHm5a+vpicaM+kctTYpXTJJfHXh18Zcyl7Jyzmyti5zYiDxDiRB7CLS+fohdMtV1cE3md5WqAz4uSVRwHvWmrxqzRIAYUB6/leRhg1jcylHZ5wWas+vR5ZtM4rrBZQ+jnrWd5+fL0ZlBPl8YzyRzNmTz/pjuT1NWYYyas0Jq202pLvjTtZxWo19WK7rW6d9cMMxhyF1kAi2H7plOcUJzZYuLeeHbapj5dojatN2SIKg6gvZ+dcj+wFTdhj752rBzFEJH1YwALJ6OAZTIfF9vHwDm+QLKPE54P8qVVKwAkvhfF1eNCq86k5MN/Nx40HFR4dDz4AZIva7+8D3ih9iLv7/RvYXDpBXPxuekLU5Mni78sDmD+MX8v/vlr+hedvwphChPGK7oauCqOX8Paxsu76LnI9y1YVWJnqTC172viH4obXtonXw4Qf+gEOd58ZdtjcEhP/7C+3iGDbrtrDlFu5szLHToxRe+1qmkq8w8170q5vF4lVXUtQmZzQ4lSnVKN8kqlnYojmTqFuQeNgrW3/1CVc4/S1zWt6B/W0z/i5MX9+hc5gyitU7+spdvhOVcSlIUq3TBd0aJFLTppOuTaED3LbkIvtJQqlUjPix7VNaoqCfIm8nsiZlH5J9bv143ScO+f4gzZZe6tk7lgm/0j3pFeU+cA2QX6Du1S1T/Sk2ilf+jf4M6OI8sLFf2+ifkEAE+bQv4xRzY+19IS4Dug0Db/H7eWl2sAmSzXHnOAKH9HDKm9s9otgEiNGnyDwxwOIENSxQNfTFW7HyDkqHYCCnQENBgLGLBSsXiOSMTBR8WxFXwxT1WdIpItgIVBUBEKlgso2Cqg4bCAgYsqlob7SAT4ouJkBLkezyIyQ31YIVwq6abqUq1YmgmZM2j7T8AjYflnaym9gB+85MnZwWnSWEPBNz+htYNP29oYVbRoSRF+HgYhNDW16Fc44bCqLTQzR8cKaiLD0kaZm/OBJQQuUiJDqjk0hRUorJKOATG9E8BFBItPrzJovwC+4GjC5ogzB05ywZoonVU3MLdVjJtqWxwRFvo0iURsCeHWLWikid7rFThCQ1UWZWPGMVmrQpcMl2Xyzd0AwIknKYpKVCOjFvVoYM/rLY5yW7Et0CxuD/WgoV3a8Ost5WxAoG4jepz1yF4g3FwOAAA=) format("woff2")}.fc-icon-extend{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:fc-icon-extend!important;font-size:16px;font-style:normal}.icon-extend-image:before{content:"\\e73e"}.icon-extend-table:before{content:"\\e79b"}.icon-extend-auto-number:before{content:"\\e76a"}.icon-extend-ref-table:before{content:"\\e701"}.icon-extend-ref-table-field:before{content:"\\e785"}')),document.head.appendChild(e)}}catch(i){console.error("vite-plugin-css-injected-by-js",i)}})();
import { defineComponent as q, toRef as ie, ref as le, watch as J, computed as ue, createVNode as _, resolveComponent as A, mergeProps as ee, nextTick as oe, createTextVNode as de, markRaw as ce, reactive as te, isVNode as kn, openBlock as E, createElementBlock as k, getCurrentInstance as Pt, createElementVNode as ne, provide as Ur, inject as zr, toRefs as an, onBeforeMount as Hr, watchEffect as Mn, onMounted as qt, onBeforeUnmount as Nn, onUpdated as qr, withDirectives as Bn, createApp as Gr, h as fe, resolveDirective as Ln, createBlock as W, withCtx as U, normalizeStyle as Jr, Fragment as we, renderList as Ke, renderSlot as mt, createCommentVNode as _e, toDisplayString as Pe, shallowRef as vt, resolveDynamicComponent as Qe, normalizeClass as Gt, onUnmounted as Un, createSlots as Yr, unref as Oe, toRaw as Wr } from "vue";
import { VxeModal as Kr, VxeUI as tt, VxeUpload as Xr } from "vxe-pc-ui";
import { VxeGrid as Qr } from "vxe-table";
import { createEditor as Zr, DomEditor as ei, createToolbar as ti, Boot as ni } from "@wangeditor/editor";
import { ElMessage as zn } from "element-plus";
import ri from "@wangeditor/plugin-upload-attachment";
/*!
 * @form-create/element-ui v3.2.14
 * (c) 2018-2024 xaboy
 * Github https://github.com/xaboy/form-create
 * Released under the MIT License.
 */
function on(t, n) {
  var e = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(t);
    n && (r = r.filter(function(i) {
      return Object.getOwnPropertyDescriptor(t, i).enumerable;
    })), e.push.apply(e, r);
  }
  return e;
}
function w(t) {
  for (var n = 1; n < arguments.length; n++) {
    var e = arguments[n] != null ? arguments[n] : {};
    n % 2 ? on(Object(e), !0).forEach(function(r) {
      Z(t, r, e[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(e)) : on(Object(e)).forEach(function(r) {
      Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(e, r));
    });
  }
  return t;
}
function z(t) {
  return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? z = function(n) {
    return typeof n;
  } : z = function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, z(t);
}
function ii(t, n) {
  if (!(t instanceof n))
    throw new TypeError("Cannot call a class as a function");
}
function Z(t, n, e) {
  return n in t ? Object.defineProperty(t, n, {
    value: e,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[n] = e, t;
}
function ai(t, n) {
  if (typeof n != "function" && n !== null)
    throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(n && n.prototype, {
    constructor: {
      value: t,
      writable: !0,
      configurable: !0
    }
  }), n && kt(t, n);
}
function gt(t) {
  return gt = Object.setPrototypeOf ? Object.getPrototypeOf : function(e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  }, gt(t);
}
function kt(t, n) {
  return kt = Object.setPrototypeOf || function(r, i) {
    return r.__proto__ = i, r;
  }, kt(t, n);
}
function oi() {
  if (typeof Reflect > "u" || !Reflect.construct || Reflect.construct.sham)
    return !1;
  if (typeof Proxy == "function")
    return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    })), !0;
  } catch {
    return !1;
  }
}
function li(t) {
  if (t === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return t;
}
function ui(t, n) {
  if (n && (typeof n == "object" || typeof n == "function"))
    return n;
  if (n !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return li(t);
}
function si(t) {
  var n = oi();
  return function() {
    var r = gt(t), i;
    if (n) {
      var a = gt(this).constructor;
      i = Reflect.construct(r, arguments, a);
    } else
      i = r.apply(this, arguments);
    return ui(this, i);
  };
}
function P(t) {
  return fi(t) || ci(t) || di(t) || pi();
}
function fi(t) {
  if (Array.isArray(t))
    return Mt(t);
}
function ci(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null)
    return Array.from(t);
}
function di(t, n) {
  if (!!t) {
    if (typeof t == "string")
      return Mt(t, n);
    var e = Object.prototype.toString.call(t).slice(8, -1);
    if (e === "Object" && t.constructor && (e = t.constructor.name), e === "Map" || e === "Set")
      return Array.from(t);
    if (e === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e))
      return Mt(t, n);
  }
}
function Mt(t, n) {
  (n == null || n > t.length) && (n = t.length);
  for (var e = 0, r = new Array(n); e < n; e++)
    r[e] = t[e];
  return r;
}
function pi() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function _t(t, n) {
  return Object.keys(t).reduce(function(e, r) {
    return (!n || n.indexOf(r) === -1) && e.push(t[r]), e;
  }, []);
}
function se(t) {
  return Array.isArray(t) ? t : [null, void 0, ""].indexOf(t) > -1 ? [] : [t];
}
var hi = "fcCheckbox", mi = q({
  name: hi,
  inheritAttrs: !1,
  props: {
    formCreateInject: Object,
    modelValue: {
      type: Array,
      default: function() {
        return [];
      }
    },
    type: String,
    options: Array,
    input: Boolean,
    inputValue: String
  },
  emits: ["update:modelValue", "fc.el"],
  setup: function(n, e) {
    var r = ie(n.formCreateInject, "options", []), i = ie(n, "options"), a = ie(n, "modelValue"), o = ie(n, "inputValue", ""), l = le(o.value), u = ie(n, "input", !1), s = function(p) {
      var m = P(se(a.value)), g = m.indexOf(l.value);
      l.value = p, g > -1 && (m.splice(g, 1), m.push(p), c(m));
    };
    J(o, function(d) {
      if (!u.value) {
        l.value = d;
        return;
      }
      s(d);
    });
    var f = ue(function() {
      var d = r.value || [];
      return i.value && (d = i.value || []), Array.isArray(d) ? d : [];
    });
    J(a, function(d) {
      var p = null;
      if (!o.value && d != null && Array.isArray(d) && d.length > 0 && u.value) {
        var m = f.value.map(function(g) {
          return g.value;
        });
        d.forEach(function(g) {
          m.indexOf(g) === -1 && (p = g);
        });
      }
      p != null && (l.value = p);
    }, {
      immediate: !0
    });
    var c = function(p) {
      e.emit("update:modelValue", p);
    };
    return {
      options: f,
      value: a,
      onInput: c,
      updateCustomValue: s,
      makeInput: function(p) {
        if (!!u.value)
          return _(p, {
            value: l.value || void 0,
            label: l.value || void 0
          }, {
            default: function() {
              return [_(A("ElInput"), {
                size: "small",
                modelValue: l.value,
                "onUpdate:modelValue": s
              }, null)];
            }
          });
      }
    };
  },
  render: function() {
    var n, e, r = this, i = this.type === "button" ? "ElCheckboxButton" : "ElCheckbox", a = A(i);
    return _(A("ElCheckboxGroup"), ee(this.$attrs, {
      modelValue: this.value,
      "onUpdate:modelValue": this.onInput,
      ref: "el"
    }), w({
      default: function() {
        return [r.options.map(function(l, u) {
          var s = w({}, l), f = s.value, c = s.label;
          return delete s.value, delete s.label, _(a, ee(s, {
            label: f,
            value: f,
            key: i + u + "-" + f
          }), {
            default: function() {
              return [c || f || ""];
            }
          });
        }), (n = (e = r.$slots).default) === null || n === void 0 ? void 0 : n.call(e), r.makeInput(a)];
      }
    }, _t(this.$slots, ["default"])));
  },
  mounted: function() {
    this.$emit("fc.el", this.$refs.el);
  }
});
function Hn(t) {
  t = t || /* @__PURE__ */ new Map();
  var n = {
    $on: function(r, i) {
      var a = t.get(r), o = a && a.push(i);
      o || t.set(r, [i]);
    },
    $once: function(r, i) {
      i._once = !0, n.$on(r, i);
    },
    $off: function(r, i) {
      var a = t.get(r);
      a && a.splice(a.indexOf(i) >>> 0, 1);
    },
    $emit: function(r) {
      for (var i = arguments.length, a = new Array(i > 1 ? i - 1 : 0), o = 1; o < i; o++)
        a[o - 1] = arguments[o];
      (t.get(r) || []).slice().map(function(l) {
        l._once && (n.$off(r, l), delete l._once), l.apply(void 0, a);
      }), (t.get("*") || []).slice().map(function(l) {
        l(r, a);
      });
    }
  };
  return n;
}
function $t(t, n) {
  n === void 0 && (n = {});
  var e = n.insertAt;
  if (!(!t || typeof document > "u")) {
    var r = document.head || document.getElementsByTagName("head")[0], i = document.createElement("style");
    i.type = "text/css", e === "top" && r.firstChild ? r.insertBefore(i, r.firstChild) : r.appendChild(i), i.styleSheet ? i.styleSheet.cssText = t : i.appendChild(document.createTextNode(t));
  }
}
var vi = "._fc-frame ._fc-files img{display:inline-block;height:100%;vertical-align:top;width:100%}._fc-frame ._fc-upload-btn{border:1px dashed #c0ccda;cursor:pointer}._fc-frame._fc-disabled ._fc-upload-btn,._fc-frame._fc-disabled .el-button{color:#999;cursor:not-allowed!important}._fc-frame ._fc-upload-cover{background:rgba(0,0,0,.6);bottom:0;left:0;opacity:0;position:absolute;right:0;top:0;-webkit-transition:opacity .3s;-o-transition:opacity .3s;transition:opacity .3s}._fc-frame ._fc-upload-cover i{color:#fff;cursor:pointer;font-size:20px;margin:0 2px}._fc-frame ._fc-files:hover ._fc-upload-cover{opacity:1}._fc-frame .el-upload{display:block}._fc-frame ._fc-upload-icon{cursor:pointer}._fc-files,._fc-frame ._fc-upload-btn{background:#fff;border:1px solid #c0ccda;border-radius:4px;-webkit-box-shadow:2px 2px 5px rgba(0,0,0,.1);box-shadow:2px 2px 5px rgba(0,0,0,.1);-webkit-box-sizing:border-box;box-sizing:border-box;display:inline-block;height:58px;line-height:58px;margin-right:4px;overflow:hidden;position:relative;text-align:center;width:58px}";
$t(vi);
var qn = {
  name: "IconCircleClose"
}, gi = {
  class: "icon",
  viewBox: "0 0 1024 1024",
  xmlns: "http://www.w3.org/2000/svg"
}, yi = /* @__PURE__ */ ne("path", {
  fill: "currentColor",
  d: "M466.752 512l-90.496-90.496a32 32 0 0145.248-45.248L512 466.752l90.496-90.496a32 32 0 1145.248 45.248L557.248 512l90.496 90.496a32 32 0 11-45.248 45.248L512 557.248l-90.496 90.496a32 32 0 01-45.248-45.248L466.752 512z"
}, null, -1), bi = /* @__PURE__ */ ne("path", {
  fill: "currentColor",
  d: "M512 896a384 384 0 100-768 384 384 0 000 768zm0 64a448 448 0 110-896 448 448 0 010 896z"
}, null, -1), _i = [yi, bi];
function $i(t, n, e, r, i, a) {
  return E(), k("svg", gi, _i);
}
qn.render = $i;
var Gn = {
  name: "IconDocument"
}, Ci = {
  class: "icon",
  viewBox: "0 0 1024 1024",
  xmlns: "http://www.w3.org/2000/svg"
}, wi = /* @__PURE__ */ ne("path", {
  fill: "currentColor",
  d: "M832 384H576V128H192v768h640V384zm-26.496-64L640 154.496V320h165.504zM160 64h480l256 256v608a32 32 0 01-32 32H160a32 32 0 01-32-32V96a32 32 0 0132-32zm160 448h384v64H320v-64zm0-192h160v64H320v-64zm0 384h384v64H320v-64z"
}, null, -1), Fi = [wi];
function Si(t, n, e, r, i, a) {
  return E(), k("svg", Ci, Fi);
}
Gn.render = Si;
var Jn = {
  name: "IconDelete"
}, Ei = {
  class: "icon",
  viewBox: "0 0 1024 1024",
  xmlns: "http://www.w3.org/2000/svg"
}, Oi = /* @__PURE__ */ ne("path", {
  fill: "currentColor",
  d: "M160 256H96a32 32 0 010-64h256V95.936a32 32 0 0132-32h256a32 32 0 0132 32V192h256a32 32 0 110 64h-64v672a32 32 0 01-32 32H192a32 32 0 01-32-32V256zm448-64v-64H416v64h192zM224 896h576V256H224v640zm192-128a32 32 0 01-32-32V416a32 32 0 0164 0v320a32 32 0 01-32 32zm192 0a32 32 0 01-32-32V416a32 32 0 0164 0v320a32 32 0 01-32 32z"
}, null, -1), Vi = [Oi];
function xi(t, n, e, r, i, a) {
  return E(), k("svg", Ei, Vi);
}
Jn.render = xi;
var Yn = {
  name: "IconView"
}, Ri = {
  class: "icon",
  viewBox: "0 0 1024 1024",
  xmlns: "http://www.w3.org/2000/svg"
}, Di = /* @__PURE__ */ ne("path", {
  fill: "currentColor",
  d: "M512 160c320 0 512 352 512 352S832 864 512 864 0 512 0 512s192-352 512-352zm0 64c-225.28 0-384.128 208.064-436.8 288 52.608 79.872 211.456 288 436.8 288 225.28 0 384.128-208.064 436.8-288-52.608-79.872-211.456-288-436.8-288zm0 64a224 224 0 110 448 224 224 0 010-448zm0 64a160.192 160.192 0 00-160 160c0 88.192 71.744 160 160 160s160-71.808 160-160-71.744-160-160-160z"
}, null, -1), Ai = [Di];
function Ti(t, n, e, r, i, a) {
  return E(), k("svg", Ri, Ai);
}
Yn.render = Ti;
var Wn = {
  name: "IconFolderOpened"
}, Ii = {
  class: "icon",
  viewBox: "0 0 1024 1024",
  xmlns: "http://www.w3.org/2000/svg"
}, ji = /* @__PURE__ */ ne("path", {
  fill: "currentColor",
  d: "M878.08 448H241.92l-96 384h636.16l96-384zM832 384v-64H485.76L357.504 192H128v448l57.92-231.744A32 32 0 01216.96 384H832zm-24.96 512H96a32 32 0 01-32-32V160a32 32 0 0132-32h287.872l128.384 128H864a32 32 0 0132 32v96h23.04a32 32 0 0131.04 39.744l-112 448A32 32 0 01807.04 896z"
}, null, -1), Pi = [ji];
function ki(t, n, e, r, i, a) {
  return E(), k("svg", Ii, Pi);
}
Wn.render = ki;
function ln(t) {
  return typeof t == "function" || Object.prototype.toString.call(t) === "[object Object]" && !kn(t);
}
var Mi = "fcFrame", Ni = q({
  name: Mi,
  props: {
    type: {
      type: String,
      default: "input"
    },
    field: String,
    helper: {
      type: Boolean,
      default: !0
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    src: {
      type: String,
      required: !0
    },
    icon: {
      type: String,
      default: "IconFolderOpened"
    },
    width: {
      type: String,
      default: "500px"
    },
    height: {
      type: String,
      default: "370px"
    },
    maxLength: {
      type: Number,
      default: 0
    },
    okBtnText: {
      type: String,
      default: "\u786E\u5B9A"
    },
    closeBtnText: {
      type: String,
      default: "\u5173\u95ED"
    },
    modalTitle: String,
    handleIcon: {
      type: [String, Boolean],
      default: void 0
    },
    title: String,
    allowRemove: {
      type: Boolean,
      default: !0
    },
    onOpen: {
      type: Function,
      default: function() {
      }
    },
    onOk: {
      type: Function,
      default: function() {
      }
    },
    onCancel: {
      type: Function,
      default: function() {
      }
    },
    onLoad: {
      type: Function,
      default: function() {
      }
    },
    onBeforeRemove: {
      type: Function,
      default: function() {
      }
    },
    onRemove: {
      type: Function,
      default: function() {
      }
    },
    onHandle: Function,
    modal: {
      type: Object,
      default: function() {
        return {};
      }
    },
    srcKey: [String, Number],
    modelValue: [Array, String, Number, Object],
    previewMask: void 0,
    footer: {
      type: Boolean,
      default: !0
    },
    reload: {
      type: Boolean,
      default: !0
    },
    closeBtn: {
      type: Boolean,
      default: !0
    },
    okBtn: {
      type: Boolean,
      default: !0
    },
    formCreateInject: Object
  },
  emits: ["update:modelValue", "change"],
  components: {
    IconFolderOpened: Wn,
    IconView: Yn
  },
  data: function() {
    return {
      fileList: se(this.modelValue),
      previewVisible: !1,
      frameVisible: !1,
      previewImage: "",
      bus: new Hn()
    };
  },
  watch: {
    modelValue: function(n) {
      this.fileList = se(n);
    }
  },
  methods: {
    close: function() {
      this.closeModel(!0);
    },
    closeModel: function(n) {
      this.bus.$emit(n ? "$close" : "$ok"), this.reload && (this.bus.$off("$ok"), this.bus.$off("$close")), this.frameVisible = !1;
    },
    handleCancel: function() {
      this.previewVisible = !1;
    },
    showModel: function() {
      this.disabled || this.onOpen() === !1 || (this.frameVisible = !0);
    },
    input: function() {
      var n = this.fileList, e = this.maxLength === 1 ? n[0] || "" : n;
      this.$emit("update:modelValue", e), this.$emit("change", e);
    },
    makeInput: function() {
      var n = this;
      return _(A("ElInput"), ee({
        type: "text",
        modelValue: this.fileList.map(function(e) {
          return n.getSrc(e);
        }).toString(),
        readonly: !0
      }, {
        key: 1
      }), {
        append: function() {
          return _(A("ElButton"), {
            icon: A(n.icon),
            onClick: function() {
              return n.showModel();
            }
          }, null);
        },
        suffix: function() {
          return n.fileList.length && !n.disabled ? _(A("ElIcon"), {
            class: "el-input__icon _fc-upload-icon",
            onClick: function() {
              n.fileList = [], n.input();
            }
          }, {
            default: function() {
              return [_(qn, null, null)];
            }
          }) : null;
        }
      });
    },
    makeGroup: function(n) {
      return (!this.maxLength || this.fileList.length < this.maxLength) && n.push(this.makeBtn()), _("div", {
        key: 2
      }, [n]);
    },
    makeItem: function(n, e) {
      return _("div", {
        class: "_fc-files",
        key: "3" + n
      }, [e]);
    },
    valid: function(n) {
      var e = this.formCreateInject.field || this.field;
      if (e && n !== e)
        throw new Error("[frame]\u65E0\u6548\u7684\u5B57\u6BB5\u503C");
    },
    makeIcons: function(n, e) {
      if (this.handleIcon !== !1 || this.allowRemove === !0) {
        var r = [];
        return (this.type !== "file" && this.handleIcon !== !1 || this.type === "file" && this.handleIcon) && r.push(this.makeHandleIcon(n, e)), this.allowRemove && r.push(this.makeRemoveIcon(n, e)), _("div", {
          class: "_fc-upload-cover",
          key: 4
        }, [r]);
      }
    },
    makeHandleIcon: function(n, e) {
      var r = this, i = A(this.handleIcon === !0 || this.handleIcon === void 0 ? "icon-view" : this.handleIcon);
      return _(A("ElIcon"), {
        onClick: function() {
          return r.handleClick(n);
        },
        key: "5" + e
      }, {
        default: function() {
          return [_(i, null, null)];
        }
      });
    },
    makeRemoveIcon: function(n, e) {
      var r = this;
      return _(A("ElIcon"), {
        onClick: function() {
          return r.handleRemove(n);
        },
        key: "6" + e
      }, {
        default: function() {
          return [_(Jn, null, null)];
        }
      });
    },
    makeFiles: function() {
      var n = this;
      return this.makeGroup(this.fileList.map(function(e, r) {
        return n.makeItem(r, [_(A("ElIcon"), {
          onClick: function() {
            return n.handleClick(e);
          }
        }, {
          default: function() {
            return [_(Gn, null, null)];
          }
        }), n.makeIcons(e, r)]);
      }));
    },
    makeImages: function() {
      var n = this;
      return this.makeGroup(this.fileList.map(function(e, r) {
        return n.makeItem(r, [_("img", {
          src: n.getSrc(e)
        }, null), n.makeIcons(e, r)]);
      }));
    },
    makeBtn: function() {
      var n = this, e = A(this.icon);
      return _("div", {
        class: "_fc-upload-btn",
        onClick: function() {
          return n.showModel();
        },
        key: 7
      }, [_(A("ElIcon"), null, {
        default: function() {
          return [_(e, null, null)];
        }
      })]);
    },
    handleClick: function(n) {
      if (this.onHandle)
        return this.onHandle(n);
      this.previewImage = this.getSrc(n), this.previewVisible = !0;
    },
    handleRemove: function(n) {
      this.disabled || this.onBeforeRemove(n) !== !1 && (this.fileList.splice(this.fileList.indexOf(n), 1), this.input(), this.onRemove(n));
    },
    getSrc: function(n) {
      return this.srcKey ? n[this.srcKey] : n;
    },
    frameLoad: function(n) {
      var e = this;
      this.onLoad(n);
      try {
        this.helper === !0 && (n.form_create_helper = {
          api: this.formCreateInject.api,
          close: function(i) {
            e.valid(i), e.closeModel();
          },
          set: function(i, a) {
            e.valid(i), !e.disabled && e.$emit("update:modelValue", a);
          },
          get: function(i) {
            return e.valid(i), e.modelValue;
          },
          onOk: function(i) {
            return e.bus.$on("$ok", i);
          },
          onClose: function(i) {
            return e.bus.$on("$close", i);
          }
        });
      } catch (r) {
        console.error(r);
      }
    },
    makeFooter: function() {
      var n = this, e = this.$props, r = e.okBtnText, i = e.closeBtnText, a = e.closeBtn, o = e.okBtn, l = e.footer;
      if (!!l)
        return _("div", null, [a ? _(A("ElButton"), {
          onClick: function() {
            return n.onCancel() !== !1 && (n.frameVisible = !1);
          }
        }, ln(i) ? i : {
          default: function() {
            return [i];
          }
        }) : null, o ? _(A("ElButton"), {
          type: "primary",
          onClick: function() {
            return n.onOk() !== !1 && n.closeModel();
          }
        }, ln(r) ? r : {
          default: function() {
            return [r];
          }
        }) : null]);
    }
  },
  render: function() {
    var n = this, e = this.type, r;
    e === "input" ? r = this.makeInput() : e === "image" ? r = this.makeImages() : r = this.makeFiles();
    var i = this.$props, a = i.width, o = a === void 0 ? "30%" : a, l = i.height, u = i.src, s = i.title, f = i.modalTitle;
    return oe(function() {
      n.$refs.frame && n.frameLoad(n.$refs.frame.contentWindow || {});
    }), _("div", {
      class: {
        "_fc-frame": !0,
        "_fc-disabled": this.disabled
      }
    }, [r, _(A("ElDialog"), {
      appendToBody: !0,
      modal: this.previewMask,
      title: f,
      modelValue: this.previewVisible,
      onClose: this.handleCancel
    }, {
      default: function() {
        return [_("img", {
          style: "width: 100%",
          src: n.previewImage
        }, null)];
      }
    }), _(A("ElDialog"), ee({
      appendToBody: !0
    }, w({
      width: o,
      title: s
    }, this.modal), {
      modelValue: this.frameVisible,
      onClose: function() {
        return n.closeModel(!0);
      }
    }), {
      default: function() {
        return [n.frameVisible || !n.reload ? _("iframe", {
          ref: "frame",
          src: u,
          frameBorder: "0",
          style: {
            height: l,
            border: "0 none",
            width: "100%"
          }
        }, null) : null];
      },
      footer: function() {
        return n.makeFooter();
      }
    })]);
  },
  beforeMount: function() {
    var n = this.formCreateInject, e = n.name, r = n.field, i = n.api;
    e && i.on("fc:closeModal:" + e, this.close), r && i.on("fc:closeModal:" + r, this.close);
  },
  beforeUnmount: function() {
    var n = this.formCreateInject, e = n.name, r = n.field, i = n.api;
    e && i.off("fc:closeModal:" + e, this.close), r && i.off("fc:closeModal:" + r, this.close);
  }
}), Bi = "fcRadio", Li = q({
  name: Bi,
  inheritAttrs: !1,
  props: {
    formCreateInject: Object,
    modelValue: {
      type: [String, Number, Boolean],
      default: ""
    },
    options: Array,
    type: String,
    input: Boolean,
    inputValue: String
  },
  emits: ["update:modelValue", "fc.el"],
  setup: function(n, e) {
    var r = ie(n.formCreateInject, "options", []), i = ie(n, "options"), a = ie(n, "modelValue"), o = ie(n, "inputValue", ""), l = le(o.value), u = ie(n, "input", !1);
    J(o, function(d) {
      if (!u.value) {
        l.value = d;
        return;
      }
      c(d);
    });
    var s = ue(function() {
      var d = r.value || [];
      return i.value && (d = i.value || []), Array.isArray(d) ? d : [];
    });
    J(a, function(d) {
      var p = !1;
      !o.value && d != null && u.value && (p = s.value.map(function(m) {
        return m.value;
      }).indexOf(d) === -1), p && (l.value = d);
    }, {
      immediate: !0
    });
    var f = function(p) {
      e.emit("update:modelValue", p);
    }, c = function(p) {
      var m = l.value;
      l.value = p, a.value === m && f(p);
    };
    return {
      options: s,
      value: a,
      onInput: f,
      updateCustomValue: c,
      customValue: l,
      makeInput: function(p) {
        if (!!u.value)
          return _(p, {
            checked: !1,
            value: l.value || void 0,
            label: l.value || void 0
          }, {
            default: function() {
              return [_(A("ElInput"), {
                size: "small",
                modelValue: l.value,
                "onUpdate:modelValue": c
              }, null)];
            }
          });
      }
    };
  },
  render: function() {
    var n, e, r = this, i = this.type === "button" ? "ElRadioButton" : "ElRadio", a = A(i);
    return _(A("ElRadioGroup"), ee(this.$attrs, {
      modelValue: this.value,
      "onUpdate:modelValue": this.onInput,
      ref: "el"
    }), w({
      default: function() {
        return [r.options.map(function(l, u) {
          var s = w({}, l), f = s.value, c = s.label;
          return delete s.value, delete s.label, _(a, ee(s, {
            label: f,
            value: f,
            key: i + u + "-" + f
          }), {
            default: function() {
              return [c || f || ""];
            }
          });
        }), (n = (e = r.$slots).default) === null || n === void 0 ? void 0 : n.call(e), r.makeInput(a)];
      }
    }, _t(this.$slots, ["default"])));
  },
  mounted: function() {
    this.$emit("fc.el", this.$refs.el);
  }
}), y = {
  type: function(n, e) {
    return Object.prototype.toString.call(n) === "[object " + e + "]";
  },
  Undef: function(n) {
    return n == null;
  },
  Element: function(n) {
    return z(n) === "object" && n !== null && n.nodeType === 1 && !y.Object(n);
  },
  trueArray: function(n) {
    return Array.isArray(n) && n.length > 0;
  },
  Function: function(n) {
    var e = this.getType(n);
    return e === "Function" || e === "AsyncFunction";
  },
  getType: function(n) {
    var e = Object.prototype.toString.call(n);
    return /^\[object (.*)\]$/.exec(e)[1];
  },
  empty: function(n) {
    return n == null || Array.isArray(n) && Array.isArray(n) && !n.length ? !0 : typeof n == "string" && !n;
  }
};
["Date", "Object", "String", "Boolean", "Array", "Number"].forEach(function(t) {
  y[t] = function(n) {
    return y.type(n, t);
  };
});
function H(t, n) {
  return {}.hasOwnProperty.call(t, n);
}
var Ui = "fcSelect", zi = q({
  name: Ui,
  inheritAttrs: !1,
  props: {
    formCreateInject: Object,
    modelValue: {
      type: [Array, String, Number, Boolean, Object],
      default: void 0
    },
    type: String
  },
  emits: ["update:modelValue", "fc.el"],
  setup: function(n) {
    var e = ie(n.formCreateInject, "options", []), r = ie(n, "modelValue"), i = function() {
      return Array.isArray(e.value) ? e.value : [];
    };
    return {
      options: i,
      value: r
    };
  },
  render: function() {
    var n = this, e, r, i = function(u, s) {
      return _(A("ElOption"), ee(u, {
        key: "" + s + "-" + u.value
      }), null);
    }, a = function(u, s) {
      return _(A("ElOptionGroup"), {
        label: u.label,
        key: "" + s + "-" + u.label
      }, {
        default: function() {
          return [y.trueArray(u.options) && u.options.map(function(c, d) {
            return i(c, d);
          })];
        }
      });
    }, o = this.options();
    return _(A("ElSelect"), ee(this.$attrs, {
      modelValue: this.value,
      "onUpdate:modelValue": function(u) {
        return n.$emit("update:modelValue", u);
      },
      ref: "el"
    }), w({
      default: function() {
        return [o.map(function(u, s) {
          return H(u || "", "options") ? a(u, s) : i(u, s);
        }), (e = (r = n.$slots).default) === null || e === void 0 ? void 0 : e.call(r)];
      }
    }, _t(this.$slots, ["default"])));
  },
  mounted: function() {
    this.$emit("fc.el", this.$refs.el);
  }
}), Hi = "fcTree", qi = q({
  name: Hi,
  inheritAttrs: !1,
  formCreateParser: {
    mergeProp: function(n) {
      var e = n.prop.props;
      e.nodeKey || (e.nodeKey = "id"), e.props || (e.props = {
        label: "title"
      });
    }
  },
  props: {
    type: String,
    modelValue: {
      type: [Array, String, Number],
      default: function() {
        return [];
      }
    }
  },
  emits: ["update:modelValue", "fc.el"],
  watch: {
    modelValue: function() {
      this.setValue();
    }
  },
  methods: {
    updateValue: function() {
      if (!!this.$refs.tree) {
        var n;
        this.type === "selected" ? n = this.$refs.tree.getCurrentKey() : n = this.$refs.tree.getCheckedKeys(), this.$emit("update:modelValue", n);
      }
    },
    setValue: function() {
      if (!!this.$refs.tree) {
        var n = this.type;
        n === "selected" ? this.$refs.tree.setCurrentKey(this.modelValue) : this.$refs.tree.setCheckedKeys(se(this.modelValue));
      }
    }
  },
  render: function() {
    return _(A("ElTree"), ee(this.$attrs, {
      ref: "tree",
      onCheck: this.updateValue,
      onNodeClick: this.updateValue
    }), this.$slots);
  },
  mounted: function() {
    this.setValue(), this.$emit("fc.el", this.$refs.tree);
  }
}), Gi = "._fc-upload{width:100%}._fc-exceed .el-upload{display:none}.el-upload-list.is-disabled .el-upload{cursor:not-allowed!important}";
$t(Gi);
var Kn = {
  name: "IconUpload"
}, Ji = {
  class: "icon",
  viewBox: "0 0 1024 1024",
  xmlns: "http://www.w3.org/2000/svg"
}, Yi = /* @__PURE__ */ ne("path", {
  fill: "currentColor",
  d: "M160 832h704a32 32 0 110 64H160a32 32 0 110-64zm384-578.304V704h-64V247.296L237.248 490.048 192 444.8 508.8 128l316.8 316.8-45.312 45.248L544 253.696z"
}, null, -1), Wi = [Yi];
function Ki(t, n, e, r, i, a) {
  return E(), k("svg", Ji, Wi);
}
Kn.render = Ki;
function un(t, n) {
  return z(t) === "object" ? t : {
    url: t,
    is_string: !0,
    name: Xi(t),
    uid: n
  };
}
function sn(t) {
  return w(w({}, t), {}, {
    file: t,
    value: t
  });
}
function Xi(t) {
  return ("" + t).split("/").pop();
}
var Qi = "fcUpload", Zi = q({
  name: Qi,
  inheritAttrs: !1,
  formCreateParser: {
    toFormValue: function(n) {
      return se(n);
    },
    toValue: function(n, e) {
      return e.prop.props.limit === 1 ? n[0] || "" : n;
    }
  },
  props: {
    previewMask: void 0,
    onPreview: Function,
    modalTitle: String,
    listType: String,
    modelValue: [Array, String]
  },
  emits: ["update:modelValue", "change", "remove", "fc.el"],
  data: function() {
    return {
      previewVisible: !1,
      previewImage: "",
      fileList: []
    };
  },
  created: function() {
    this.fileList = se(this.modelValue).map(un).map(sn);
  },
  watch: {
    modelValue: function(n) {
      this.fileList = se(n).map(un).map(sn);
    }
  },
  methods: {
    handlePreview: function(n) {
      this.onPreview ? this.onPreview.apply(this, arguments) : this.listType === "text" ? window.open(n.url) : (this.previewImage = n.url, this.previewVisible = !0);
    },
    update: function(n) {
      var e = n.map(function(r) {
        return r.is_string ? r.url : r.value || r.url;
      }).filter(function(r) {
        return r !== void 0 && r.indexOf("blob:") !== 0;
      });
      this.$emit("update:modelValue", e);
    },
    handleCancel: function() {
      this.previewVisible = !1;
    },
    handleChange: function(n, e) {
      this.$emit.apply(this, ["change"].concat(Array.prototype.slice.call(arguments))), n.status === "success" && this.update(e);
    },
    handleRemove: function(n, e) {
      this.$emit.apply(this, ["remove"].concat(Array.prototype.slice.call(arguments))), this.update(e);
    }
  },
  render: function() {
    var n, e, r = this, i = se(this.modelValue).length;
    return _("div", {
      class: "_fc-upload"
    }, [_(A("ElUpload"), ee({
      key: i
    }, this.$attrs, {
      listType: this.listType || "picture-card",
      class: {
        "_fc-exceed": this.$attrs.limit ? this.$attrs.limit <= i : !1
      },
      onPreview: this.handlePreview,
      onChange: this.handleChange,
      onRemove: this.handleRemove,
      fileList: this.fileList,
      ref: "upload"
    }), w({
      default: function() {
        return [((n = (e = r.$slots).default) === null || n === void 0 ? void 0 : n.call(e)) || (["text", "picture"].indexOf(r.listType) === -1 ? _(A("ElIcon"), null, {
          default: function() {
            return [_(Kn, null, null)];
          }
        }) : _(A("ElButton"), {
          type: "primary"
        }, {
          default: function() {
            return [de("\u70B9\u51FB\u4E0A\u4F20")];
          }
        }))];
      }
    }, _t(this.$slots, ["default"]))), _(A("ElDialog"), {
      appendToBody: !0,
      modal: this.previewMask,
      title: this.modalTitle,
      modelValue: this.previewVisible,
      onClose: this.handleCancel
    }, {
      default: function() {
        return [_("img", {
          style: "width: 100%",
          src: r.previewImage
        }, null)];
      }
    })]);
  },
  mounted: function() {
    this.$emit("fc.el", this.$refs.upload);
  }
});
function he(t, n, e) {
  t[n] = e;
}
function Le(t, n) {
  delete t[n];
}
function at(t) {
  var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, e = arguments.length > 2 ? arguments[2] : void 0, r = !1;
  for (var i in n)
    if (Object.prototype.hasOwnProperty.call(n, i)) {
      var a = n[i];
      if ((r = Array.isArray(a)) || y.Object(a)) {
        var o = t[i] === void 0;
        if (r)
          r = !1, o && he(t, i, []);
        else if (a._clone && e !== void 0)
          if (e)
            a = a.getRule(), o && he(t, i, {});
          else {
            he(t, i, a._clone());
            continue;
          }
        else
          o && he(t, i, {});
        t[i] = at(t[i], a, e);
      } else
        he(t, i, a), y.Undef(a) || (y.Undef(a.__json) || (t[i].__json = a.__json), y.Undef(a.__origin) || (t[i].__origin = a.__origin));
    }
  return e !== void 0 && Array.isArray(t) ? t.filter(function(l) {
    return !l || !l.__ctrl;
  }) : t;
}
function ve(t) {
  return at({}, {
    value: t
  }).value;
}
var ea = Object.assign || function(t) {
  for (var n, e = 1; e < arguments.length; e++)
    for (var r in n = arguments[e], n)
      Object.prototype.hasOwnProperty.call(n, r) && he(t, r, n[r]);
  return t;
};
function I() {
  return ea.apply(this, arguments);
}
function Nt(t) {
  return z(t) !== "object" || t === null ? t : t instanceof Array ? P(t) : w({}, t);
}
var ta = '._fc-group{display:flex;flex-direction:column;justify-content:center;min-height:38px;width:100%}._fc-group-disabled ._fc-group-add,._fc-group-disabled ._fc-group-btn{cursor:not-allowed}._fc-group-handle{background-color:#fff;border:1px dashed #d9d9d9;border-radius:15px;bottom:-15px;display:flex;flex-direction:row;padding:3px 8px;position:absolute;right:30px}._fc-group-btn{cursor:pointer}._fc-group-idx{align-items:center;background:#eee;border-radius:15px;bottom:-15px;display:flex;font-weight:700;height:30px;justify-content:center;left:10px;position:absolute;width:30px}._fc-group-handle ._fc-group-btn+._fc-group-btn{margin-left:7px}._fc-group-container{border:1px dashed #d9d9d9;border-radius:5px;display:flex;flex-direction:column;margin:5px 5px 25px;padding:20px 20px 25px;position:relative}._fc-group-arrow{height:20px;position:relative;width:20px}._fc-group-arrow:before{border-left:2px solid #999;border-top:2px solid #999;content:"";height:9px;left:5px;position:absolute;top:8px;transform:rotate(45deg);width:9px}._fc-group-arrow._fc-group-down{transform:rotate(180deg)}._fc-group-plus-minus{cursor:pointer;height:20px;position:relative;width:20px}._fc-group-plus-minus:after,._fc-group-plus-minus:before{background-color:#409eff;content:"";height:2px;left:50%;position:absolute;top:50%;transform:translate(-50%,-50%);width:60%}._fc-group-plus-minus:before{transform:translate(-50%,-50%) rotate(90deg)}._fc-group-plus-minus._fc-group-minus:before{display:none}._fc-group-plus-minus._fc-group-minus:after{background-color:#f56c6c}._fc-group-add{border:1px solid rgba(64,158,255,.5);border-radius:15px;cursor:pointer;height:25px;width:25px}._fc-group-add._fc-group-plus-minus:after,._fc-group-add._fc-group-plus-minus:before{width:50%}';
$t(ta);
var na = "fcGroup", ra = q({
  name: na,
  props: {
    field: String,
    rule: Array,
    expand: Number,
    options: Object,
    button: {
      type: Boolean,
      default: !0
    },
    max: {
      type: Number,
      default: 0
    },
    min: {
      type: Number,
      default: 0
    },
    modelValue: {
      type: Array,
      default: function() {
        return [];
      }
    },
    defaultValue: Object,
    sortBtn: {
      type: Boolean,
      default: !0
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    syncDisabled: {
      type: Boolean,
      default: !0
    },
    onBeforeRemove: {
      type: Function,
      default: function() {
      }
    },
    onBeforeAdd: {
      type: Function,
      default: function() {
      }
    },
    formCreateInject: Object,
    parse: Function
  },
  data: function() {
    return {
      len: 0,
      cacheRule: {},
      cacheValue: {},
      sort: [],
      form: ce(this.formCreateInject.form.$form())
    };
  },
  emits: ["update:modelValue", "change", "itemMounted", "remove", "add"],
  watch: {
    rule: {
      handler: function(n, e) {
        var r = this;
        Object.keys(this.cacheRule).forEach(function(i) {
          var a = r.cacheRule[i];
          if (a.$f) {
            var o = a.$f.formData();
            if (n === e)
              a.$f.deferSyncValue(function() {
                at(a.rule, n), a.$f.setValue(o);
              }, !0);
            else {
              var l = a.$f.formData();
              a.$f.once("reloading", function() {
                a.$f.setValue(l);
              }), a.rule = ve(n);
            }
          }
        });
      },
      deep: !0
    },
    expand: function(n) {
      var e = n - this.modelValue.length;
      e > 0 && this.expandRule(e);
    },
    modelValue: {
      handler: function(n) {
        var e = this;
        n = n || [];
        var r = this.sort, i = r.length, a = i - n.length;
        if (a < 0) {
          for (var o = a; o < 0; o++)
            this.addRule(n.length + o, !0);
          for (var l = 0; l < i; l++)
            this.setValue(r[l], n[l]);
        } else {
          if (a > 0)
            for (var u = 0; u < a; u++)
              this.removeRule(r[i - u - 1]);
          n.forEach(function(s, f) {
            e.setValue(r[f], n[f]);
          });
        }
      },
      deep: !0
    }
  },
  methods: {
    _value: function(n) {
      return n && H(n, this.field) ? n[this.field] : n;
    },
    cache: function(n, e) {
      this.cacheValue[n] = JSON.stringify(e);
    },
    input: function(n) {
      this.$emit("update:modelValue", n), this.$emit("change", n);
    },
    formData: function(n, e) {
      var r = this, i = this.cacheRule, a = this.sort;
      if (a.filter(function(l) {
        return i[l].$f;
      }).length === a.length) {
        var o = a.map(function(l) {
          var u = n === l ? e : w({}, r.cacheRule[l].$f.form), s = r.field ? u[r.field] || null : u;
          return r.cache(l, s), s;
        });
        this.input(o);
      }
    },
    setValue: function(n, e) {
      var r = this.field;
      r && (e = Z({}, r, this._value(e))), this.cacheValue[n] !== JSON.stringify(r ? e[r] : e) && this.cache(n, e);
    },
    addRule: function(n, e) {
      var r = this, i = this.formCreateInject.form.copyRules(this.rule || []), a = this.options ? w({}, this.options) : {
        submitBtn: !1,
        resetBtn: !1
      };
      if (this.defaultValue) {
        a.formData || (a.formData = {});
        var o = ve(this.defaultValue);
        I(a.formData, this.field ? Z({}, this.field, o) : o);
      }
      this.parse && this.parse({
        rule: i,
        options: a,
        index: this.sort.length
      }), this.cacheRule[++this.len] = {
        rule: i,
        options: a
      }, e && oe(function() {
        return r.$emit("add", i, Object.keys(r.cacheRule).length - 1);
      });
    },
    add$f: function(n, e, r) {
      var i = this;
      this.cacheRule[e].$f = r, oe(function() {
        i.$emit("itemMounted", r, Object.keys(i.cacheRule).indexOf(e));
      });
    },
    removeRule: function(n, e) {
      var r = this, i = Object.keys(this.cacheRule).indexOf(n);
      delete this.cacheRule[n], delete this.cacheValue[n], e && oe(function() {
        return r.$emit("remove", i);
      });
    },
    add: function(n) {
      if (!(this.disabled || this.onBeforeAdd(this.modelValue) === !1)) {
        var e = P(this.modelValue);
        e.push(this.defaultValue ? ve(this.defaultValue) : this.field ? null : {}), this.input(e);
      }
    },
    del: function(n, e) {
      if (!(this.disabled || this.onBeforeRemove(this.modelValue, n) === !1)) {
        this.removeRule(e, !0);
        var r = P(this.modelValue);
        r.splice(n, 1), this.input(r);
      }
    },
    addIcon: function(n) {
      return _("div", {
        class: "_fc-group-btn _fc-group-plus-minus",
        onClick: this.add
      }, null);
    },
    delIcon: function(n, e) {
      var r = this;
      return _("div", {
        class: "_fc-group-btn _fc-group-plus-minus _fc-group-minus",
        onClick: function() {
          return r.del(n, e);
        }
      }, null);
    },
    sortUpIcon: function(n) {
      var e = this;
      return _("div", {
        class: "_fc-group-btn _fc-group-arrow _fc-group-up",
        onClick: function() {
          return e.changeSort(n, -1);
        }
      }, null);
    },
    sortDownIcon: function(n) {
      var e = this;
      return _("div", {
        class: "_fc-group-btn _fc-group-arrow _fc-group-down",
        onClick: function() {
          return e.changeSort(n, 1);
        }
      }, null);
    },
    changeSort: function(n, e) {
      var r = this, i = this.sort[n];
      this.sort[n] = this.sort[n + e], this.sort[n + e] = i, this.formCreateInject.subForm(this.sort.map(function(a) {
        return r.cacheRule[a].$f;
      })), this.formData(0);
    },
    makeIcon: function(n, e, r) {
      var i = this;
      if (this.$slots.button)
        return this.$slots.button({
          total: n,
          index: e,
          vm: this,
          key: r,
          del: function() {
            return i.del(e, r);
          },
          add: this.add
        });
      var a = [];
      return (!this.max || n < this.max) && n === e + 1 && a.push(this.addIcon(r)), n > this.min && a.push(this.delIcon(e, r)), this.sortBtn && e && a.push(this.sortUpIcon(e)), this.sortBtn && e !== n - 1 && a.push(this.sortDownIcon(e)), a;
    },
    emitEvent: function(n, e, r, i) {
      this.$emit.apply(this, [n].concat(P(e), [this.cacheRule[i].$f, r]));
    },
    expandRule: function(n) {
      for (var e = 0; e < n; e++)
        this.addRule(e);
    }
  },
  created: function() {
    var n = this;
    J(function() {
      return w({}, n.cacheRule);
    }, function(i) {
      n.sort = Object.keys(i);
    }, {
      immediate: !0
    });
    for (var e = (this.expand || 0) - this.modelValue.length, r = 0; r < this.modelValue.length; r++)
      this.addRule(r);
    e > 0 && this.expandRule(e);
  },
  render: function() {
    var n = this, e = this.sort, r = this.button, i = this.form, a = this.disabled, o = e.length === 0 ? this.$slots.default ? this.$slots.default({
      vm: this,
      add: this.add
    }) : _("div", {
      key: "a_def",
      class: "_fc-group-plus-minus _fc-group-add fc-clock",
      onClick: this.add
    }, null) : e.map(function(l, u) {
      var s = n.cacheRule[l], f = s.rule, c = s.options, d = r && !a ? n.makeIcon(e.length, u, l) : [];
      return _("div", {
        class: "_fc-group-container",
        key: l
      }, [_(i, ee({
        key: l
      }, {
        disabled: a,
        "onUpdate:modelValue": function(m) {
          return n.formData(l, m);
        },
        "onEmit-event": function(m) {
          for (var g = arguments.length, $ = new Array(g > 1 ? g - 1 : 0), S = 1; S < g; S++)
            $[S - 1] = arguments[S];
          return n.emitEvent(m, $, u, l);
        },
        "onUpdate:api": function(m) {
          return n.add$f(u, l, m);
        },
        inFor: !0,
        modelValue: n.field ? Z({}, n.field, n._value(n.modelValue[u])) : n.modelValue[u],
        rule: f,
        option: c,
        extendOption: !0
      }), null), _("div", {
        class: "_fc-group-idx"
      }, [u + 1]), d.length ? _("div", {
        class: "_fc-group-handle fc-clock"
      }, [d]) : null]);
    });
    return _("div", {
      key: "con",
      class: "_fc-group " + (a ? "_fc-group-disabled" : "")
    }, [o]);
  }
}), ia = "fcSubForm", aa = q({
  name: ia,
  props: {
    rule: Array,
    options: {
      type: Object,
      default: function() {
        return te({
          submitBtn: !1,
          resetBtn: !1
        });
      }
    },
    modelValue: {
      type: Object,
      default: function() {
        return {};
      }
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    syncDisabled: {
      type: Boolean,
      default: !0
    },
    formCreateInject: Object
  },
  data: function() {
    return {
      cacheValue: {},
      subApi: {},
      form: ce(this.formCreateInject.form.$form())
    };
  },
  emits: ["fc:subform", "update:modelValue", "change", "itemMounted"],
  watch: {
    modelValue: function(n) {
      this.setValue(n);
    }
  },
  methods: {
    formData: function(n) {
      this.cacheValue = JSON.stringify(n), this.$emit("update:modelValue", n), this.$emit("change", n);
    },
    setValue: function(n) {
      var e = JSON.stringify(n);
      this.cacheValue !== e && (this.cacheValue = e, this.subApi.coverValue(n || {}));
    },
    add$f: function(n) {
      var e = this;
      this.subApi = n, oe(function() {
        e.$emit("itemMounted", n);
      });
    }
  },
  render: function() {
    var n = this.form;
    return _(n, {
      disabled: this.disabled,
      "onUpdate:modelValue": this.formData,
      modelValue: this.modelValue,
      "onEmit-event": this.$emit,
      "onUpdate:api": this.add$f,
      rule: this.rule,
      option: this.options,
      extendOption: !0
    }, null);
  }
}), Xn = {
  name: "IconWarning"
}, oa = {
  class: "icon",
  viewBox: "0 0 1024 1024",
  xmlns: "http://www.w3.org/2000/svg"
}, la = /* @__PURE__ */ ne("path", {
  fill: "currentColor",
  d: "M512 64a448 448 0 110 896 448 448 0 010-896zm0 832a384 384 0 000-768 384 384 0 000 768zm48-176a48 48 0 11-96 0 48 48 0 0196 0zm-48-464a32 32 0 0132 32v288a32 32 0 01-64 0V288a32 32 0 0132-32z"
}, null, -1), ua = [la];
function sa(t, n, e, r, i, a) {
  return E(), k("svg", oa, ua);
}
Xn.render = sa;
var fa = [mi, Ni, Li, zi, qi, Zi, ra, aa, Xn];
function qe(t, n) {
  var e = null;
  return function() {
    for (var r = this, i = arguments.length, a = new Array(i), o = 0; o < i; o++)
      a[o] = arguments[o];
    e !== null && clearTimeout(e), e = setTimeout(function() {
      return t.call.apply(t, [r].concat(a));
    }, n);
  };
}
function rt(t) {
  var n = t.replace(/([A-Z])/g, "-$1").toLocaleLowerCase();
  return n.indexOf("-") === 0 && (n = n.substr(1)), n;
}
function ca(t) {
  return t.replace(t[0], t[0].toLocaleUpperCase());
}
var dt = function(n, e) {
  if (!(!n || n === e)) {
    if (n.props.formCreateInject)
      return n.props.formCreateInject;
    if (n.parent)
      return dt(n.parent, e);
  }
};
function da(t, n, e) {
  return q({
    name: "FormCreate" + (t.isMobile ? "Mobile" : ""),
    components: n,
    directives: e,
    props: {
      rule: {
        type: Array,
        required: !0,
        default: function() {
          return [];
        }
      },
      option: {
        type: Object,
        default: function() {
          return {};
        }
      },
      extendOption: Boolean,
      driver: [String, Object],
      modelValue: Object,
      disabled: {
        type: Boolean,
        default: void 0
      },
      preview: {
        type: Boolean,
        default: void 0
      },
      index: [String, Number],
      api: Object,
      locale: [String, Object],
      name: String,
      subForm: {
        type: Boolean,
        default: !0
      },
      inFor: Boolean
    },
    emits: ["update:api", "update:modelValue", "mounted", "submit", "reset", "change", "emit-event", "control", "remove-rule", "remove-field", "sync", "reload", "repeat-field", "update", "validate-field-fail", "validate-fail", "created"],
    render: function() {
      return this.fc.render();
    },
    setup: function(i) {
      var a = Pt();
      Ur("parentFC", a);
      var o = zr("parentFC", null), l = o;
      if (o)
        for (; l.setupState.parent; )
          l = l.setupState.parent;
      else
        l = a;
      var u = an(i), s = u.rule, f = u.modelValue, c = u.subForm, d = u.inFor, p = te({
        ctxInject: {},
        destroyed: !1,
        isShow: !0,
        unique: 1,
        renderRule: P(s.value || []),
        updateValue: JSON.stringify(f.value || {})
      }), m = new t(a), g = m.api(), $ = d.value, S = function() {
        if (o) {
          var V = dt(a, o);
          if (V) {
            var M;
            $ ? (M = se(V.getSubForm()), M.push(g)) : M = g, V.subForm(M);
          }
        }
      }, R = function() {
        var V = dt(a, o);
        if (V)
          if ($) {
            var M = se(V.getSubForm()), X = M.indexOf(g);
            X > -1 && M.splice(X, 1);
          } else
            V.subForm();
      }, D = null;
      Hr(function() {
        Mn(function() {
          var T = "", V = i.option && i.option.globalClass || {};
          Object.keys(V).forEach(function(M) {
            var X = "";
            V[M].style && Object.keys(V[M].style).forEach(function($e) {
              X += rt($e) + ":" + V[M].style[$e] + ";";
            }), V[M].content && (X += V[M].content + ";"), X && (T += ".".concat(M, "{").concat(X, "}"));
          }), i.option && i.option.style && (T += i.option.style), D || (D = document.createElement("style"), D.type = "text/css", document.head.appendChild(D)), D.innerHTML = T || "";
        });
      });
      var N = qe(function() {
        m.bus.$emit("$loadData.$topForm");
      }, 100), F = qe(function() {
        m.bus.$emit("$loadData.$form");
      }, 100), O = function(V) {
        m.bus.$emit("change-$form." + V);
      };
      return qt(function() {
        o && (g.top.bus.$on("$loadData.$form", N), g.top.bus.$on("change", O)), m.mounted();
      }), Nn(function() {
        o && (g.top.bus.$off("$loadData.$form", N), g.top.bus.$off("change", O)), D && document.head.removeChild(D), R(), p.destroyed = !0, m.unmount();
      }), qr(function() {
        m.updated();
      }), J(c, function(T) {
        T ? S() : R();
      }, {
        immediate: !0
      }), J(function() {
        return P(s.value);
      }, function(T) {
        m.$handle.isBreakWatch() || T.length === p.renderRule.length && T.every(function(V) {
          return p.renderRule.indexOf(V) > -1;
        }) || (m.$handle.updateAppendData(), m.$handle.reloadRule(s.value), a.setupState.renderRule());
      }), J(function() {
        return i.option;
      }, function() {
        m.initOptions(), g.refresh();
      }, {
        deep: !0
      }), J(function() {
        return [i.disabled, i.preview];
      }, function() {
        g.refresh();
      }), J(f, function(T) {
        JSON.stringify(T || {}) !== p.updateValue && (g.config.forceCoverValue ? g.coverValue(T || {}) : g.setValue(T || {}));
      }, {
        deep: !0,
        flush: "post"
      }), J(function() {
        return i.index;
      }, function() {
        g.coverValue({}), m.$handle.updateAppendData(), oe(function() {
          oe(function() {
            g.clearValidateState();
          });
        });
      }, {
        flush: "sync"
      }), w(w({
        fc: ce(m),
        parent: o && ce(o),
        top: ce(l),
        fapi: ce(g)
      }, an(p)), {}, {
        getGroupInject: function() {
          return dt(a, o);
        },
        refresh: function() {
          ++p.unique;
        },
        renderRule: function() {
          p.renderRule = P(s.value || []);
        },
        updateValue: function(V) {
          if (!p.destroyed) {
            var M = JSON.stringify(V);
            p.updateValue !== M && (p.updateValue = M, a.emit("update:modelValue", V), oe(function() {
              F(), o || N();
            }));
          }
        }
      });
    },
    created: function() {
      var i = Pt();
      i.emit("update:api", i.setupState.fapi), i.setupState.fc.init();
    }
  });
}
var Qn = ["props"], Zn = ["class", "style", "directives"], er = ["on", "hook"], ke = function t(n) {
  var e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, i = [].concat(Qn, P(r.normal || [])), a = [].concat(Zn, P(r.array || [])), o = [].concat(er, P(r.functional || [])), l = r.props || [];
  return n.reduce(function(u, s) {
    for (var f in s)
      if (u[f])
        if (l.indexOf(f) > -1)
          u[f] = t([s[f]], u[f]);
        else if (i.indexOf(f) > -1)
          u[f] = w(w({}, u[f]), s[f]);
        else if (a.indexOf(f) > -1) {
          var c = u[f] instanceof Array ? u[f] : [u[f]], d = s[f] instanceof Array ? s[f] : [s[f]];
          u[f] = [].concat(P(c), P(d));
        } else if (o.indexOf(f) > -1)
          for (var p in s[f])
            if (u[f][p]) {
              var m = u[f][p] instanceof Array ? u[f][p] : [u[f][p]], g = s[f][p] instanceof Array ? s[f][p] : [s[f][p]];
              u[f][p] = [].concat(P(m), P(g));
            } else
              u[f][p] = s[f][p];
        else if (f === "hook")
          for (var $ in s[f])
            u[f][$] ? u[f][$] = pa(u[f][$], s[f][$]) : u[f][$] = s[f][$];
        else
          u[f] = s[f];
      else
        i.indexOf(f) > -1 || o.indexOf(f) > -1 || l.indexOf(f) > -1 ? u[f] = w({}, s[f]) : a.indexOf(f) > -1 ? u[f] = s[f] instanceof Array ? P(s[f]) : z(s[f]) === "object" ? w({}, s[f]) : s[f] : u[f] = s[f];
    return u;
  }, e);
}, pa = function(n, e) {
  return function() {
    n && n.apply(this, arguments), e && e.apply(this, arguments);
  };
}, Bt = ["type", "slot", "ignore", "emitPrefix", "value", "name", "native", "hidden", "display", "inject", "options", "emit", "link", "prefix", "suffix", "update", "sync", "optionsTo", "key", "slotUpdate", "computed", "preview", "component", "cache", "modelEmit"], yt = ["validate", "children", "control"], bt = ["effect", "deep"];
function tr() {
  return [].concat(Bt, P(Qn), P(Zn), P(er), yt, bt);
}
function nr(t, n, e) {
  return "[form-create ".concat(t, "]: ").concat(n) + (e ? `

rule: ` + JSON.stringify(e.getRule ? e.getRule() : e) : "");
}
function Jt(t, n) {
  console.error(nr("err", t, n));
}
function ha(t) {
  Jt(t.toString()), console.error(t);
}
function be(t) {
  var n = t.replace(/(-[a-z])/g, function(e) {
    return e.replace("-", "").toLocaleUpperCase();
  });
  return rr(n);
}
function rr(t) {
  return t.replace(t[0], t[0].toLowerCase());
}
var Lt = "[[FORM-CREATE-PREFIX-", Ut = "-FORM-CREATE-SUFFIX]]";
function ir(t, n) {
  return JSON.stringify(at(Array.isArray(t) ? [] : {}, t, !0), function(e, r) {
    if (!(r && r._isVue === !0)) {
      if (typeof r != "function")
        return r;
      if (r.__json)
        return r.__json;
      if (r.__origin && (r = r.__origin), !r.__emit)
        return Lt + r + Ut;
    }
  }, n);
}
function fn(t) {
  return new Function("return " + t)();
}
function xe(t, n) {
  if (t && y.String(t) && t.length > 4) {
    var e = t.trim(), r = !1;
    try {
      if (e.indexOf(Ut) > 0 && e.indexOf(Lt) === 0)
        e = e.replace(Ut, "").replace(Lt, ""), r = !0;
      else if (e.indexOf("$FN:") === 0)
        e = e.substring(4), r = !0;
      else if (e.indexOf("$EXEC:") === 0)
        e = e.substring(6), r = !0;
      else if (e.indexOf("$GLOBAL:") === 0) {
        var i = e.substring(8);
        return e = function() {
          for (var l = arguments.length, u = new Array(l), s = 0; s < l; s++)
            u[s] = arguments[s];
          var f = u[0].api.getGlobalEvent(i);
          if (f)
            return f.call.apply(f, [this].concat(u));
        }, e.__json = t, e.__inject = !0, e;
      } else {
        if (e.indexOf("$FNX:") === 0)
          return e = fn("function($inject){" + e.substring(5) + "}"), e.__json = t, e.__inject = !0, e;
        (!n && e.indexOf("function ") === 0 && e !== "function " || !n && e.indexOf("function(") === 0 && e !== "function(") && (r = !0);
      }
      if (!r)
        return t;
      var a = fn(e);
      return a.__json = t, a;
    } catch (o) {
      Jt("\u89E3\u6790\u5931\u8D25:".concat(e, `

err: `).concat(o));
      return;
    }
  }
  return t;
}
function ma(t, n) {
  return JSON.parse(t, function(e, r) {
    return y.Undef(r) || !r.indexOf ? r : xe(r, n);
  });
}
function ar(t, n) {
  return {
    value: t,
    enumerable: !1,
    configurable: !1,
    writable: !!n
  };
}
function Yt(t, n) {
  return or([t], n || !1)[0];
}
function or(t, n) {
  return at([], P(t), n || !1);
}
function Ve(t, n) {
  return ke(Array.isArray(n) ? n : [n], t, {
    array: yt,
    normal: bt
  }), t;
}
function cn(t) {
  var n = y.Function(t.getRule) ? t.getRule() : t;
  return n.type || (n.type = "input"), n;
}
function va(t, n) {
  return t ? (Object.keys(n || {}).forEach(function(e) {
    n[e] && (t[e] = Ve(t[e] || {}, n[e]));
  }), t) : n;
}
function lr(t, n) {
  Object.defineProperties(t, Object.keys(n).reduce(function(e, r) {
    return e[r] = {
      get: function() {
        return n[r]();
      }
    }, e;
  }, {}));
}
function ze(t) {
  return t.__fc__ || (t.__origin__ ? t.__origin__.__fc__ : null);
}
function B(t, n) {
  try {
    n = t();
  } catch (e) {
    ha(e);
  }
  return n;
}
function Vt() {
  var t = {}, n = function(r) {
    return r || "default";
  };
  return {
    setSlot: function(r, i) {
      r = n(r), !(!i || Array.isArray(i) && i.length) && (t[r] || (t[r] = []), t[r].push(i));
    },
    getSlot: function(r, i) {
      r = n(r);
      var a = [];
      return (t[r] || []).forEach(function(o) {
        if (Array.isArray(o))
          a.push.apply(a, P(o));
        else if (y.Function(o)) {
          var l = o.apply(void 0, P(i || []));
          Array.isArray(l) ? a.push.apply(a, P(l)) : a.push(l);
        } else
          y.Undef(o) || a.push(o);
      }), a;
    },
    getSlots: function() {
      var r = this, i = {};
      return Object.keys(t).forEach(function(a) {
        i[a] = function() {
          for (var o = arguments.length, l = new Array(o), u = 0; u < o; u++)
            l[u] = arguments[u];
          return r.getSlot(a, l);
        };
      }), i;
    },
    slotLen: function(r) {
      return r = n(r), t[r] ? t[r].length : 0;
    },
    mergeBag: function(r) {
      var i = this;
      if (!r)
        return this;
      var a = y.Function(r.getSlots) ? r.getSlots() : r;
      return Array.isArray(r) || kn(r) ? this.setSlot(void 0, function() {
        return r;
      }) : Object.keys(a).forEach(function(o) {
        i.setSlot(o, a[o]);
      }), this;
    }
  };
}
function dn(t) {
  var n = w({}, t.props || {});
  return Object.keys(t.on || {}).forEach(function(e) {
    e.indexOf("-") > 0 && (e = be(e));
    var r = "on".concat(ca(e));
    Array.isArray(n[r]) ? n[r] = [].concat(P(n[r]), [t.on[e]]) : n[r] ? n[r] = [n[r], t.on[e]] : n[r] = t.on[e];
  }), n.key = t.key, n.ref = t.ref, n.class = t.class, n.id = t.id, n.style = t.style, n.slot && delete n.slot, n;
}
function ut(t, n) {
  return Object.setPrototypeOf(t, n), t;
}
var pn = function(n, e) {
  return typeof n == "string" ? String(e) : typeof n == "number" ? Number(e) : e;
}, He = {
  "==": function(n, e) {
    return JSON.stringify(n) === JSON.stringify(pn(n, e));
  },
  "!=": function(n, e) {
    return !He["=="](n, e);
  },
  ">": function(n, e) {
    return n > e;
  },
  ">=": function(n, e) {
    return n >= e;
  },
  "<": function(n, e) {
    return n < e;
  },
  "<=": function(n, e) {
    return n <= e;
  },
  on: function(n, e) {
    return n && n.indexOf && n.indexOf(pn(n[0], e)) > -1;
  },
  notOn: function(n, e) {
    return !He.on(n, e);
  },
  in: function(n, e) {
    return e && e.indexOf && e.indexOf(n) > -1;
  },
  notIn: function(n, e) {
    return !He.in(n, e);
  },
  between: function(n, e) {
    return n > e[0] && n < e[1];
  },
  notBetween: function(n, e) {
    return n < e[0] || n > e[1];
  },
  empty: function(n) {
    return y.empty(n);
  },
  notEmpty: function(n) {
    return !y.empty(n);
  },
  pattern: function(n, e) {
    return new RegExp(e, "g").test(n);
  }
};
function ye(t, n) {
  return (Array.isArray(n) ? n : (n || "").split(".")).forEach(function(e) {
    t != null && (t = t[e]);
  }), t;
}
function ga(t) {
  for (var n = /{{\s*(.*?)\s*}}/g, e, r = {}; (e = n.exec(t)) !== null; )
    e[1] && (r[e[1]] = !0);
  return Object.keys(r);
}
function ur() {
  return {
    props: {},
    on: {},
    options: [],
    children: [],
    hidden: !1,
    display: !0,
    value: void 0
  };
}
function ae(t, n) {
  return function(e, r, i) {
    var a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {}, o = new Wt(t, e, r, i, a);
    return n && (y.Function(n) ? n(o) : o.props(n)), o;
  };
}
function Wt(t, n, e, r, i) {
  this._data = I(ur(), {
    type: t,
    title: n,
    field: e,
    value: r,
    props: i || {}
  }), this.event = this.on;
}
I(Wt.prototype, {
  getRule: function() {
    return this._data;
  },
  setProp: function(n, e) {
    return he(this._data, n, e), this;
  },
  modelField: function(n) {
    return this._data.modelField = n, this;
  },
  _clone: function() {
    var n = new this.constructor();
    return n._data = Yt(this._data), n;
  }
});
function sr(t) {
  t.forEach(function(n) {
    Wt.prototype[n] = function(e) {
      return Ve(this._data, Z({}, n, arguments.length < 2 ? e : Z({}, e, arguments[1]))), this;
    };
  });
}
sr(tr());
var ya = ae("");
function ba(t, n, e) {
  var r = ya("", n);
  return r._data.type = t, r._data.title = e, r;
}
function _a() {
  return {
    create: ba,
    factory: ae
  };
}
function $a(t, n, e) {
  var r = "fail to ".concat(t, " ").concat(e.status, "'"), i = new Error(r);
  return i.status = e.status, i.url = t, i;
}
function hn(t) {
  var n = t.responseText || t.response;
  if (!n)
    return n;
  try {
    return JSON.parse(n);
  } catch {
    return n;
  }
}
function fr(t) {
  if (!(typeof XMLHttpRequest > "u")) {
    var n = new XMLHttpRequest(), e = t.action || "";
    if (t.query) {
      var r = new URLSearchParams(t.query).toString();
      e.includes("?") ? e += "&".concat(r) : e += "?".concat(r);
    }
    n.onerror = function(l) {
      t.onError(l);
    }, n.onload = function() {
      if (n.status < 200 || n.status >= 300)
        return t.onError($a(e, t, n), hn(n));
      t.onSuccess(hn(n));
    }, n.open(t.method || "get", e, !0);
    var i;
    t.data && ((t.dataType || "").toLowerCase() !== "json" ? (i = new FormData(), Object.keys(t.data).map(function(o) {
      i.append(o, t.data[o]);
    })) : (i = JSON.stringify(t.data), n.setRequestHeader("content-type", "application/json"))), t.withCredentials && "withCredentials" in n && (n.withCredentials = !0);
    var a = t.headers || {};
    Object.keys(a).forEach(function(o) {
      a[o] != null && n.setRequestHeader(o, a[o]);
    }), n.send(i);
  }
}
function mn(t, n, e) {
  return new Promise(function(r, i) {
    (n || fr)(w(w({}, t), {}, {
      onSuccess: function(o) {
        var l = function(f) {
          return f;
        }, u = xe(t.parse);
        y.Function(u) ? l = u : u && y.String(u) && (l = function(f) {
          return ye(f, u);
        }), r(l(o, void 0, e));
      },
      onError: function(o) {
        i(o);
      }
    }));
  });
}
function Ze(t) {
  return ve(t);
}
function Ca(t) {
  function n(a) {
    return y.Undef(a) ? a = t.fields() : Array.isArray(a) || (a = [a]), a;
  }
  function e(a, o, l) {
    n(a).forEach(function(u) {
      t.getCtxs(u).forEach(function(s) {
        he(s.rule, o, l), t.$render.clearCache(s);
      });
    });
  }
  function r() {
    var a = t.subForm;
    return Object.keys(a).reduce(function(o, l) {
      var u = a[l];
      return u && (Array.isArray(u) ? o.push.apply(o, P(u)) : o.push(u)), o;
    }, []);
  }
  var i = {
    get config() {
      return t.options;
    },
    set config(a) {
      t.fc.options.value = a;
    },
    get options() {
      return t.options;
    },
    set options(a) {
      t.fc.options.value = a;
    },
    get form() {
      return t.form;
    },
    get rule() {
      return t.rules;
    },
    get parent() {
      return t.vm.setupState.parent && t.vm.setupState.parent.setupState.fapi;
    },
    get top() {
      return i.parent ? i.parent.top : i;
    },
    get children() {
      return r();
    },
    get siblings() {
      var a = t.vm.setupState.getGroupInject();
      if (a) {
        var o = a.getSubForm();
        if (Array.isArray(o))
          return P(o);
      }
    },
    get index() {
      var a = i.siblings;
      if (a) {
        var o = a.indexOf(i);
        return o > -1 ? o : void 0;
      }
    },
    formData: function(o) {
      if (o == null) {
        var l = {};
        return Object.keys(t.form).forEach(function(u) {
          t.ignoreFields.indexOf(u) === -1 && (l[u] = Ze(t.form[u]));
        }), l;
      } else
        return n(o).reduce(function(u, s) {
          return u[s] = i.getValue(s), u;
        }, {});
    },
    getValue: function(o) {
      var l = t.getFieldCtx(o);
      return l ? Ze(l.rule.value) : t.options.appendValue !== !1 && H(t.appendData, o) ? Ze(t.appendData[o]) : void 0;
    },
    coverValue: function(o) {
      var l = w({}, o || {});
      t.deferSyncValue(function() {
        t.appendData = {}, i.fields().forEach(function(u) {
          var s = t.fieldCtx[u];
          if (s) {
            var f = H(o, u);
            s.forEach(function(c) {
              c.rule.value = f ? o[u] : void 0;
            }), delete l[u];
          }
        }), I(t.appendData, l);
      }, !0);
    },
    setValue: function(o) {
      var l = o;
      arguments.length >= 2 && (l = Z({}, o, arguments[1])), t.deferSyncValue(function() {
        Object.keys(l).forEach(function(u) {
          var s = t.fieldCtx[u];
          if (!s)
            return t.appendData[u] = l[u];
          s.forEach(function(f) {
            f.rule.value = l[u];
          });
        });
      }, !0);
    },
    removeField: function(o) {
      var l = t.getCtx(o);
      return t.deferSyncValue(function() {
        t.getCtxs(o).forEach(function(u) {
          u.rm();
        });
      }, !0), l ? l.origin : void 0;
    },
    removeRule: function(o) {
      var l = o && ze(o);
      if (!!l)
        return l.rm(), l.origin;
    },
    fields: function() {
      return t.fields();
    },
    append: function(o, l, u) {
      var s = t.sort.length - 1, f, c = t.getCtx(l);
      if (c)
        if (u) {
          if (f = c.getPending("children", c.rule.children), !Array.isArray(f))
            return;
          s = c.rule.children.length - 1;
        } else
          s = c.root.indexOf(c.origin), f = c.root;
      else
        f = t.rules;
      f.splice(s + 1, 0, o);
    },
    prepend: function(o, l, u) {
      var s = 0, f, c = t.getCtx(l);
      if (c)
        if (u) {
          if (f = c.getPending("children", c.rule.children), !Array.isArray(f))
            return;
        } else
          s = c.root.indexOf(c.origin), f = c.root;
      else
        f = t.rules;
      f.splice(s, 0, o);
    },
    hidden: function(o, l) {
      e(l, "hidden", !!o), t.refresh();
    },
    hiddenStatus: function(o) {
      var l = t.getCtx(o);
      if (!!l)
        return !!l.rule.hidden;
    },
    display: function(o, l) {
      e(l, "display", !!o), t.refresh();
    },
    displayStatus: function(o) {
      var l = t.getCtx(o);
      if (!!l)
        return !!l.rule.display;
    },
    disabled: function(o, l) {
      n(l).forEach(function(u) {
        t.getCtxs(u).forEach(function(s) {
          he(s.rule.props, "disabled", !!o);
        });
      }), t.refresh();
    },
    all: function(o) {
      return Object.keys(t.ctxs).map(function(l) {
        var u = t.ctxs[l];
        return o ? u.origin : u.rule;
      });
    },
    model: function(o) {
      return t.fields().reduce(function(l, u) {
        var s = t.fieldCtx[u][0];
        return l[u] = o ? s.origin : s.rule, l;
      }, {});
    },
    component: function(o) {
      return Object.keys(t.nameCtx).reduce(function(l, u) {
        var s = t.nameCtx[u].map(function(f) {
          return o ? f.origin : f.rule;
        });
        return l[u] = s.length === 1 ? s[0] : s, l;
      }, {});
    },
    bind: function() {
      return i.form;
    },
    reload: function(o) {
      t.reloadRule(o);
    },
    updateOptions: function(o) {
      t.fc.updateOptions(o), i.refresh();
    },
    onSubmit: function(o) {
      i.updateOptions({
        onSubmit: o
      });
    },
    sync: function(o) {
      if (Array.isArray(o)) {
        o.forEach(function(u) {
          return i.sync(u);
        });
        return;
      }
      var l = y.Object(o) ? ze(o) : t.getCtxs(o);
      !l || (l = Array.isArray(l) ? l : [l], l.forEach(function(u) {
        if (!u.deleted) {
          var s = t.subForm[u.id];
          s && (Array.isArray(s) ? s.forEach(function(f) {
            f.refresh();
          }) : s && s.refresh()), t.$render.clearCache(u);
        }
      }), t.refresh());
    },
    refresh: function() {
      r().forEach(function(o) {
        o.refresh();
      }), t.$render.clearCacheAll(), t.refresh();
    },
    refreshOptions: function() {
      t.$manager.updateOptions(t.options), i.refresh();
    },
    hideForm: function(o) {
      t.vm.setupState.isShow = !o;
    },
    changeStatus: function() {
      return t.changeStatus;
    },
    clearChangeStatus: function() {
      t.changeStatus = !1;
    },
    updateRule: function(o, l) {
      t.getCtxs(o).forEach(function(u) {
        I(u.rule, l);
      });
    },
    updateRules: function(o) {
      Object.keys(o).forEach(function(l) {
        i.updateRule(l, o[l]);
      });
    },
    mergeRule: function(o, l) {
      t.getCtxs(o).forEach(function(u) {
        Ve(u.rule, l);
      });
    },
    mergeRules: function(o) {
      Object.keys(o).forEach(function(l) {
        i.mergeRule(l, o[l]);
      });
    },
    getRule: function(o, l) {
      var u = t.getCtx(o);
      if (u)
        return l ? u.origin : u.rule;
    },
    getRenderRule: function(o) {
      var l = t.getCtx(o);
      if (l)
        return l.prop;
    },
    getRefRule: function(o) {
      var l = t.getCtxs(o);
      if (l) {
        var u = l.map(function(s) {
          return s.rule;
        });
        return u.length === 1 ? u[0] : u;
      }
    },
    setEffect: function(o, l, u) {
      var s = t.getCtx(o);
      s && l && (l[0] === "$" && (l = l.substr(1)), H(s.rule, "$" + l) && he(s.rule, "$" + l, u), H(s.rule, "effect") || (s.rule.effect = {}), he(s.rule.effect, l, u));
    },
    clearEffectData: function(o, l) {
      var u = t.getCtx(o);
      u && (l && l[0] === "$" && (l = l.substr(1)), u.clearEffectData(l), i.sync(o));
    },
    updateValidate: function(o, l, u) {
      u ? i.mergeRule(o, {
        validate: l
      }) : e(o, "validate", l);
    },
    updateValidates: function(o, l) {
      Object.keys(o).forEach(function(u) {
        i.updateValidate(u, o[u], l);
      });
    },
    refreshValidate: function() {
      i.refresh();
    },
    resetFields: function(o) {
      n(o).forEach(function(l) {
        t.getCtxs(l).forEach(function(u) {
          t.$render.clearCache(u), u.rule.value = Ze(u.defaultValue);
        });
      }), oe(function() {
        i.clearValidateState();
      }), o == null && (y.Function(t.options.onReset) && B(function() {
        return t.options.onReset(i);
      }), t.vm.emit("reset", i));
    },
    method: function(o, l) {
      var u = i.el(o);
      if (!u || !u[l])
        throw new Error(nr("err", "".concat(l, " \u65B9\u6CD5\u4E0D\u5B58\u5728")));
      return function() {
        return u[l].apply(u, arguments);
      };
    },
    exec: function(o, l) {
      for (var u = arguments.length, s = new Array(u > 2 ? u - 2 : 0), f = 2; f < u; f++)
        s[f - 2] = arguments[f];
      return B(function() {
        return i.method(o, l).apply(void 0, s);
      });
    },
    toJson: function(o) {
      return ir(i.rule, o);
    },
    trigger: function(o, l) {
      for (var u = i.el(o), s = arguments.length, f = new Array(s > 2 ? s - 2 : 0), c = 2; c < s; c++)
        f[c - 2] = arguments[c];
      u && u.$emit.apply(u, [l].concat(f));
    },
    el: function(o) {
      var l = t.getCtx(o);
      if (l)
        return l.el || t.vm.refs[l.ref];
    },
    closeModal: function(o) {
      t.bus.$emit("fc:closeModal:" + o);
    },
    getSubForm: function(o) {
      var l = t.getCtx(o);
      return l ? t.subForm[l.id] : void 0;
    },
    getChildrenRuleList: function(o) {
      var l = z(o) === "object", u = l ? ze(o) : t.getCtx(o), s = u ? u.rule : l ? o : i.getRule(o);
      if (!s)
        return [];
      var f = [], c = function(p) {
        p && p.forEach(function(m) {
          z(m) === "object" && (m.field && f.push(m), f.push.apply(f, P(i.getChildrenRuleList(m))));
        });
      };
      return c(u ? u.loadChildrenPending() : s.children), f;
    },
    getParentRule: function(o) {
      var l = z(o) === "object", u = l ? ze(o) : t.getCtx(o);
      return u.parent.rule;
    },
    getParentSubRule: function(o) {
      var l = z(o) === "object", u = l ? ze(o) : t.getCtx(o);
      if (u) {
        var s = u.getParentGroup();
        if (s)
          return s.rule;
      }
    },
    getChildrenFormData: function(o) {
      var l = i.getChildrenRuleList(o);
      return l.reduce(function(u, s) {
        return u[s.field] = Ze(s.value), u;
      }, {});
    },
    setChildrenFormData: function(o, l, u) {
      var s = i.getChildrenRuleList(o);
      t.deferSyncValue(function() {
        s.forEach(function(f) {
          H(l, f.field) ? f.value = l[f.field] : u && (f.value = void 0);
        });
      });
    },
    getGlobalEvent: function(o) {
      var l = i.options.globalEvent[o];
      if (l)
        return z(l) === "object" && (l = l.handle), xe(l);
    },
    getGlobalData: function(o) {
      return new Promise(function(l, u) {
        var s = i.options.globalData[o];
        s || l(t.fc.loadData[o]), s.type === "fetch" ? i.fetch(s).then(function(f) {
          l(f);
        }).catch(u) : l(s.data);
      });
    },
    nextTick: function(o) {
      t.bus.$once("next-tick", o), t.refresh();
    },
    nextRefresh: function(o) {
      t.nextRefresh(), o && B(o);
    },
    deferSyncValue: function(o, l) {
      t.deferSyncValue(o, l);
    },
    emit: function(o) {
      for (var l, u = arguments.length, s = new Array(u > 1 ? u - 1 : 0), f = 1; f < u; f++)
        s[f - 1] = arguments[f];
      (l = t.vm).emit.apply(l, [o].concat(s));
    },
    bus: t.bus,
    fetch: function(o) {
      return new Promise(function(l, u) {
        o = ve(o), o = t.loadFetchVar(o), t.beforeFetch(o).then(function() {
          return mn(o, t.fc.create.fetch, i).then(function(s) {
            B(function() {
              return o.onSuccess && o.onSuccess(s);
            }), l(s);
          }).catch(function(s) {
            B(function() {
              return o.onError && o.onError(s);
            }), u(s);
          });
        });
      });
    },
    watchFetch: function(o, l, u) {
      return t.fc.watchLoadData(function(s, f) {
        var c = ve(o);
        c = t.loadFetchVar(c, s), t.beforeFetch(c).then(function() {
          return mn(c, t.fc.create.fetch, i).then(function(d) {
            B(function() {
              return c.onSuccess && c.onSuccess(d);
            }), l && l(d, f);
          }).catch(function(d) {
            B(function() {
              return c.onError && c.onError(d);
            }), u && u(d);
          });
        });
      });
    },
    getData: function(o, l) {
      return t.fc.getLoadData(o, l);
    },
    setData: function(o, l, u) {
      return t.fc.setData(o, l, u);
    },
    refreshData: function(o) {
      return t.fc.refreshData(o);
    },
    t: function(o, l) {
      return t.fc.t(o, l);
    },
    getLocale: function() {
      return t.fc.getLocale();
    },
    helper: {
      tidyFields: n,
      props: e
    }
  };
  return ["on", "once", "off"].forEach(function(a) {
    i[a] = function() {
      var o;
      (o = t.bus)["$".concat(a)].apply(o, arguments);
    };
  }), i.changeValue = i.changeField = i.setValue, i;
}
function wa(t) {
  I(t.prototype, {
    initCache: function() {
      this.clearCacheAll();
    },
    clearCache: function(e) {
      if (!e.rule.cache) {
        if (!this.cache[e.id]) {
          e.parent && this.clearCache(e.parent);
          return;
        }
        (this.cache[e.id].use === !0 || this.cache[e.id].parent) && this.$handle.refresh(), this.cache[e.id].parent && this.clearCache(this.cache[e.id].parent), this.cache[e.id] = null;
      }
    },
    clearCacheAll: function() {
      this.cache = {};
    },
    setCache: function(e, r, i) {
      this.cache[e.id] = {
        vnode: r,
        use: !1,
        parent: i,
        slot: e.rule.slot
      };
    },
    getCache: function(e) {
      var r = this.cache[e.id];
      if (r)
        return r.use = !0, r.vnode;
    }
  });
}
function cr(t) {
  return t == null ? "" : z(t) === "object" ? JSON.stringify(t, null, 2) : String(t);
}
var Fa = 0;
function Ct() {
  var t = 370 + ++Fa;
  return "F" + Math.random().toString(36).substr(3, 3) + Number("".concat(Date.now())).toString(36) + t.toString(36) + "c";
}
function Me(t, n, e) {
  var r = t, i;
  return (n || "").split(".").forEach(function(a) {
    i && ((!r[i] || z(r[i]) != "object") && (r[i] = {}), r = r[i]), i = a;
  }), r[i] = e, r;
}
function Sa(t) {
  I(t.prototype, {
    initRender: function() {
      this.cacheConfig = {};
    },
    getTypeSlot: function(e) {
      var r = function i(a) {
        if (a) {
          var o = void 0;
          return e.rule.field && (o = a.slots["field-" + rt(e.rule.field)] || a.slots["field-" + e.rule.field]), o || (o = a.slots["type-" + rt(e.type)] || a.slots["type-" + e.type]), o || i(a.setupState.parent);
        }
      };
      return r(this.vm);
    },
    render: function() {
      var e = this;
      if (!!this.vm.setupState.isShow) {
        this.$manager.beforeRender();
        var r = Vt();
        return this.sort.forEach(function(i) {
          e.renderSlot(r, e.$handle.ctxs[i]);
        }), this.$manager.render(r);
      }
    },
    renderSlot: function(e, r, i) {
      if (this.isFragment(r)) {
        r.initProp(), this.mergeGlobal(r), r.initNone();
        var a = this.renderChildren(r.loadChildrenPending(), r), o = a.default;
        o && e.setSlot(r.rule.slot, function() {
          return o();
        }), delete a.default, e.mergeBag(a);
      } else
        e.setSlot(r.rule.slot, this.renderCtx(r, i));
    },
    mergeGlobal: function(e) {
      var r = this, i = this.$handle.options.global;
      !i || (this.cacheConfig[e.trueType] || (this.cacheConfig[e.trueType] = ue(function() {
        var a = r.$handle.options.global;
        return Ve({}, [a["*"], a[e.originType] || a[e.type] || a[e.type] || {}]);
      })), e.prop = Ve({}, [this.cacheConfig[e.trueType].value, e.prop]));
    },
    setOptions: function(e) {
      var r = e.loadPending({
        key: "options",
        origin: e.prop.options,
        def: []
      });
      e.prop.options = r, e.prop.optionsTo && r && Me(e.prop, e.prop.optionsTo, r);
    },
    deepSet: function(e) {
      var r = e.rule.deep;
      r && Object.keys(r).sort(function(i, a) {
        return i.length < a.length ? -1 : 1;
      }).forEach(function(i) {
        Me(e.prop, i, r[i]);
      });
    },
    parseSide: function(e, r) {
      return y.Object(e) ? Ve({
        props: {
          formCreateInject: r.prop.props.formCreateInject
        }
      }, e) : e;
    },
    renderSides: function(e, r, i) {
      var a = r[i ? "rule" : "prop"];
      return [this.renderRule(this.parseSide(a.prefix, r)), e, this.renderRule(this.parseSide(a.suffix, r))];
    },
    renderId: function(e, r) {
      var i = this, a = this.$handle[r === "field" ? "fieldCtx" : "nameCtx"][e];
      return a ? a.map(function(o) {
        return i.renderCtx(o, o.parent);
      }) : void 0;
    },
    renderCtx: function(e, r) {
      var i = this;
      try {
        if (e.type === "hidden")
          return;
        var a = e.rule;
        if (!this.cache[e.id] || this.cache[e.id].slot !== a.slot) {
          var o;
          e.initProp(), this.mergeGlobal(e), e.initNone(), this.$manager.tidyRule(e), this.deepSet(e), this.setOptions(e), this.ctxProp(e);
          var l = e.prop;
          l.preview = !!(l.preview != null ? l.preview : this.$handle.preview), l.props.formCreateInject = this.injectProp(e);
          var u = l.cache !== !1, s = l.preview;
          if (l.hidden) {
            this.setCache(e, void 0, r);
            return;
          }
          o = function() {
            for (var c = arguments.length, d = new Array(c), p = 0; p < c; p++)
              d[p] = arguments[p];
            var m = {
              rule: a,
              prop: l,
              preview: s,
              api: i.$handle.api,
              model: l.model || {},
              slotValue: d
            };
            d.length && a.slotUpdate && B(function() {
              return a.slotUpdate(m);
            });
            var g = {}, $ = e.loadChildrenPending();
            e.parser.renderChildren ? g = e.parser.renderChildren($, e) : e.parser.loadChildren !== !1 && (g = i.renderChildren($, e));
            var S = i.getTypeSlot(e), R;
            return S ? (m.children = g, R = S(m)) : R = s ? e.parser.preview(Nt(g), e) : e.parser.render(Nt(g), e), R = i.renderSides(R, e), !(!e.input && y.Undef(l.native)) && l.native !== !0 && (i.fc.targetFormDriver("updateWrap", e), R = i.$manager.makeWrap(e, R)), e.none && (Array.isArray(R) ? R = R.map(function(D) {
              return !D || !D.__v_isVNode ? D : i.none(D);
            }) : R = i.none(R)), u && i.setCache(e, function() {
              return i.stable(R);
            }, r), R;
          }, this.setCache(e, o, r);
        }
        return function() {
          var f = i.getCache(e);
          if (f)
            return f.apply(void 0, arguments);
          if (i.cache[e.id])
            return;
          var c = i.renderCtx(e, e.parent);
          if (c)
            return c();
        };
      } catch (f) {
        console.error(f);
        return;
      }
    },
    none: function(e) {
      if (e)
        return e.props.class = this.mergeClass(e.props.class, "fc-none"), e;
    },
    mergeClass: function(e, r) {
      if (Array.isArray(e))
        e.push(r);
      else
        return e ? [e, r] : r;
      return e;
    },
    stable: function(e) {
      var r = this, i = Array.isArray(e) ? e : [e];
      return i.forEach(function(a) {
        a && a.__v_isVNode && a.children && z(a.children) === "object" && (a.children.$stable = !0, r.stable(a.children));
      }), e;
    },
    getModelField: function(e) {
      return e.prop.modelField || e.parser.modelField || this.fc.modelFields[this.vNode.aliasMap[e.type]] || this.fc.modelFields[e.type] || this.fc.modelFields[e.originType] || "modelValue";
    },
    isFragment: function(e) {
      return e.type === "fragment" || e.type === "template";
    },
    injectProp: function(e) {
      var r = this, i = this.vm.setupState;
      i.ctxInject[e.id] || (i.ctxInject[e.id] = {
        api: this.$handle.api,
        form: this.fc.create,
        subForm: function(l) {
          r.$handle.addSubForm(e, l);
        },
        getSubForm: function() {
          return r.$handle.subForm[e.id];
        },
        slots: function() {
          return r.vm.setupState.top.slots;
        },
        options: [],
        children: [],
        preview: !1,
        id: e.id,
        field: e.field,
        rule: e.rule,
        input: e.input,
        updateValue: function(l) {
          r.$handle.onUpdateValue(e, l);
        }
      });
      var a = i.ctxInject[e.id];
      return I(a, {
        preview: e.prop.preview,
        options: e.prop.options,
        children: e.loadChildrenPending()
      }), a;
    },
    ctxProp: function(e) {
      var r = this, i = e.ref, a = e.key, o = e.rule;
      this.$manager.mergeProp(e), e.parser.mergeProp(e);
      var l = [{
        ref: i,
        key: o.key || "".concat(a, "fc"),
        slot: void 0,
        on: {
          vnodeMounted: function(c) {
            c.el.__rule__ = e.rule, r.onMounted(e, c.el);
          },
          "fc.updateValue": function(c) {
            r.$handle.onUpdateValue(e, c);
          },
          "fc.el": function(c) {
            e.exportEl = c, c && ((c.$el || c).__rule__ = e.rule);
          }
        }
      }];
      if (e.input) {
        this.vm.props.disabled === !0 && (e.prop.props.disabled = !0);
        var u = this.getModelField(e), s = {
          callback: function(c) {
            r.onInput(e, c);
          },
          modelField: u,
          value: this.$handle.getFormData(e)
        };
        l.push({
          on: w(Z({}, "update:".concat(u), s.callback), e.prop.modelEmit ? Z({}, e.prop.modelEmit, function() {
            return r.onEmitInput(e);
          }) : {}),
          props: Z({}, u, s.value)
        }), e.prop.model = s;
      }
      return ke(l, e.prop), e.prop;
    },
    onMounted: function(e, r) {
      e.el = this.vm.refs[e.ref] || r, e.parser.mounted(e), this.$handle.effect(e, "mounted"), this.$handle.targetHook(e, "mounted");
    },
    onInput: function(e, r) {
      if (e.prop.modelEmit) {
        this.$handle.onBaseInput(e, r);
        return;
      }
      this.$handle.onInput(e, r);
    },
    onEmitInput: function(e) {
      this.$handle.setValue(e, e.parser.toValue(e.modelValue, e), e.modelValue);
    },
    renderChildren: function(e, r) {
      var i = this;
      if (!y.trueArray(e))
        return {};
      var a = Vt();
      return e.map(function(o) {
        if (!!o) {
          if (y.String(o))
            return a.setSlot(null, o);
          if (o.__fc__)
            return i.renderSlot(a, o.__fc__, r);
          o.type && oe(function() {
            i.$handle.loadChildren(e, r), i.$handle.refresh();
          });
        }
      }), a.getSlots();
    },
    defaultRender: function(e, r) {
      var i = e.prop;
      return i.component ? typeof i.component == "string" ? this.vNode.make(i.component, i, r) : this.vNode.makeComponent(i.component, i, r) : this.vNode[e.type] ? this.vNode[e.type](i, r) : this.vNode[e.originType] ? this.vNode[e.originType](i, r) : this.vNode.make(rr(i.type), i, r);
    },
    renderRule: function(e, r, i) {
      var a = this;
      if (!!e) {
        if (y.String(e))
          return e;
        var o;
        if (i)
          o = e.type;
        else if (o = e.is, e.type) {
          o = be(e.type);
          var l = this.vNode.aliasMap[o];
          l && (o = be(l));
        }
        if (!!o) {
          var u = Vt();
          y.trueArray(e.children) && e.children.forEach(function(f) {
            f && u.setSlot(f == null ? void 0 : f.slot, function() {
              return a.renderRule(f);
            });
          });
          var s = w({}, e);
          return delete s.type, delete s.is, this.vNode.make(o, s, u.mergeBag(r).getSlots());
        }
      }
    }
  });
}
var Ea = 1;
function Kt(t) {
  I(this, {
    $handle: t,
    fc: t.fc,
    vm: t.vm,
    $manager: t.$manager,
    vNode: new t.fc.CreateNode(t.vm),
    id: Ea++
  }), lr(this, {
    options: function() {
      return t.options;
    },
    sort: function() {
      return t.sort;
    }
  }), this.initCache(), this.initRender();
}
wa(Kt);
Sa(Kt);
function Oa(t) {
  I(t.prototype, {
    parseInjectEvent: function(e, r) {
      var i = e.inject || this.options.injectEvent;
      return this.parseEventLst(e, r, i);
    },
    parseEventLst: function(e, r, i, a) {
      var o = this;
      return Object.keys(r).forEach(function(l) {
        var u = o.parseEvent(e, r[l], i, a);
        u && (r[l] = u);
      }), r;
    },
    parseEvent: function(e, r, i, a) {
      if (y.Function(r) && (i !== !1 && !y.Undef(i) || r.__inject))
        return this.inject(e, r, i);
      if (!a && Array.isArray(r) && r[0] && (y.String(r[0]) || y.Function(r[0])))
        return this.parseEventLst(e, r, i, !0);
      if (y.String(r)) {
        var o = xe(r);
        if (o && r !== o)
          return o.__inject ? this.parseEvent(e, o, i, !0) : o;
      }
    },
    parseEmit: function(e) {
      var r = this, i = {}, a = e.rule, o = a.emitPrefix, l = a.field, u = a.name, s = a.inject, f = a.emit || [];
      return y.trueArray(f) && f.forEach(function(c) {
        if (!!c) {
          var d, p = o || l || u;
          if (y.Object(c) && (d = c.inject, c = c.name, p = c.prefix || p), p) {
            var m = rt("".concat(p, "-").concat(c)), g = function() {
              var R, D, N;
              r.vm.emitsOptions && (r.vm.emitsOptions[m] = null);
              for (var F = arguments.length, O = new Array(F), T = 0; T < F; T++)
                O[T] = arguments[T];
              (R = r.vm).emit.apply(R, [m].concat(O)), (D = r.vm).emit.apply(D, ["emit-event", m].concat(O)), (N = r.bus).$emit.apply(N, [m].concat(O));
            };
            if (g.__emit = !0, !d && s === !1)
              i[c] = g;
            else {
              var $ = d || s || r.options.injectEvent;
              i[c] = y.Undef($) ? g : r.inject(a, g, $);
            }
          }
        }
      }), e.computed.on = i, i;
    },
    getInjectData: function(e, r) {
      var i = e.__fc__ && e.__fc__.$api, a = e.__fc__ && e.__fc__.$handle.vm || this.vm.props, o = a.props, l = o.option, u = o.rule;
      return {
        $f: i || this.api,
        api: i || this.api,
        rule: u,
        self: e.__origin__,
        option: l,
        inject: r
      };
    },
    inject: function(e, r, i) {
      if (r.__origin) {
        if (this.watching && !this.loading)
          return r;
        r = r.__origin;
      }
      var a = this, o = function() {
        for (var u = a.getInjectData(e, i), s = arguments.length, f = new Array(s), c = 0; c < s; c++)
          f[c] = arguments[c];
        return u.args = [].concat(f), f.unshift(u), r.apply(this, f);
      };
      return o.__origin = r, o.__json = r.__json, o;
    },
    loadStrVar: function(e, r) {
      var i = this;
      if (e && typeof e == "string" && e.indexOf("{{") > -1 && e.indexOf("}}") > -1) {
        var a = e, o = ga(e), l;
        if (o.forEach(function(u) {
          var s = u.split("||"), f = s[0].trim();
          if (f) {
            var c = (s[1] || "").trim(), d = r ? r(f, c) : i.fc.getLoadData(f, c);
            l = d, e = e.replaceAll("{{".concat(u, "}}"), d == null ? "" : d);
          }
        }), o.length === 1 && a === "{{".concat(o[0], "}}"))
          return l;
      }
      return e;
    },
    loadFetchVar: function(e, r) {
      var i = this, a = function(s) {
        return i.loadStrVar(s, r);
      };
      if (e.action = a(e.action), e.headers) {
        var o = {};
        Object.keys(e.headers).forEach(function(u) {
          o[a(u)] = a(e.headers[u]);
        }), e.headers = o;
      }
      if (e.data) {
        var l = {};
        Object.keys(e.data).forEach(function(u) {
          l[a(u)] = a(e.data[u]);
        }), e.data = l;
      }
      return e;
    }
  });
}
var vn = ["hook:updated", "hook:mounted"];
function Va(t) {
  I(t.prototype, {
    usePage: function() {
      var e = this, r = this.options.page;
      if (!!r) {
        var i = 25, a = xa(this.rules);
        y.Object(r) && (r.first && (i = parseInt(r.first, 10) || i), r.limit && (a = parseInt(r.limit, 10) || a)), I(this, {
          first: i,
          limit: a,
          pageEnd: this.rules.length <= i
        }), this.bus.$on("page-end", function() {
          return e.vm.emit("page-end", e.api);
        }), this.pageLoad();
      }
    },
    pageLoad: function() {
      var e = this, r = function i() {
        e.pageEnd ? (e.bus.$off(vn, i), e.bus.$emit("page-end")) : (e.first += e.limit, e.pageEnd = e.rules.length <= e.first, e.loadRule(), e.refresh());
      };
      this.bus.$on(vn, r);
    }
  });
}
function xa(t) {
  return t.length < 31 ? 31 : Math.ceil(t.length / 3);
}
function Ra(t) {
  I(t.prototype, {
    clearNextTick: function() {
      this.nextTick && clearTimeout(this.nextTick), this.nextTick = null;
    },
    bindNextTick: function(e) {
      var r = this;
      this.clearNextTick(), this.nextTick = setTimeout(function() {
        e(), r.nextTick = null;
      }, 10);
    },
    render: function() {
      return ++this.loadedId, this.vm.setupState.unique > 0 ? this.$render.render() : (this.vm.setupState.unique = 1, []);
    }
  });
}
function Da(t) {
  Object.defineProperties(t.origin, {
    __fc__: ar(ce(t), !0)
  });
}
function dr(t, n, e) {
  var r = Ct(), i = !!n.field;
  I(this, {
    id: r,
    ref: r,
    wrapRef: r + "fi",
    rule: n,
    origin: n.__origin__ || n,
    name: n.name,
    pending: {},
    none: !1,
    watch: [],
    linkOn: [],
    root: [],
    ctrlRule: [],
    children: [],
    parent: null,
    group: n.subRule ? this : null,
    cacheConfig: null,
    prop: w({}, n),
    computed: {},
    payload: {},
    refRule: {},
    input: i,
    el: void 0,
    exportEl: void 0,
    defaultValue: i ? ve(e) : void 0,
    field: n.field || void 0
  }), this.updateKey(), Da(this), this.update(t, !0);
}
I(dr.prototype, {
  getParentGroup: function() {
    for (var n = this.parent; n; ) {
      if (n.group)
        return n;
      n = n.parent;
    }
  },
  loadChildrenPending: function() {
    var n = this, e = this.rule.children || [];
    return Array.isArray(e) ? e : this.loadPending({
      key: "children",
      origin: e,
      def: [],
      onLoad: function(i) {
        n.$handle && n.$handle.loadChildren(i, n);
      },
      onUpdate: function(i, a) {
        n.$handle && (i === a ? n.$handle.loadChildren(i, n) : n.$handle.updateChildren(n, i, a));
      },
      onReload: function(i) {
        n.$handle ? n.$handle.updateChildren(n, [], i) : delete n.pending.children;
      }
    });
  },
  loadPending: function(n) {
    var e = this, r = n.key, i = n.origin, a = n.def, o = n.onLoad, l = n.onReload, u = n.onUpdate;
    if (this.pending[r] && this.pending[r].origin === i)
      return this.getPending(r, a);
    delete this.pending[r];
    var s = i;
    if (y.Function(i)) {
      var f = B(function() {
        return i({
          rule: e.rule,
          api: e.$api,
          update: function(d) {
            var p = d || a, m = e.getPending(r, a);
            e.setPending(r, i, p), u && u(p, m);
          },
          reload: function() {
            var d = e.getPending(r, a);
            delete e.pending[r], l && l(d), e.$api && e.$api.sync(e.rule);
          }
        });
      });
      f && y.Function(f.then) ? (f.then(function(c) {
        var d = c || a;
        e.setPending(r, i, d), o && o(d), e.$api && e.$api.sync(e.rule);
      }).catch(function(c) {
        console.error(c);
      }), s = a, this.setPending(r, i, s)) : (s = f || a, this.setPending(r, i, s), o && o(s));
    }
    return s;
  },
  getPending: function(n, e) {
    return this.pending[n] && this.pending[n].value || e;
  },
  setPending: function(n, e, r) {
    this.pending[n] = {
      origin: e,
      value: te(r)
    };
  },
  effectData: function(n) {
    return this.payload[n] || (this.payload[n] = {}), this.payload[n];
  },
  clearEffectData: function(n) {
    n === void 0 ? this.payload = {} : delete this.payload[n];
  },
  updateKey: function(n) {
    this.key = Ct(), n && this.parent && this.parent.updateKey(n);
  },
  updateType: function() {
    this.originType = this.rule.type, this.type = be(this.rule.type), this.trueType = this.$handle.getType(this.originType);
  },
  setParser: function(n) {
    this.parser = n, n.init(this);
  },
  initProp: function() {
    var n = this, e = w({}, this.rule);
    delete e.children, delete e.validate, this.prop = Ve({}, [e].concat(P(Object.keys(this.payload).map(function(r) {
      return n.payload[r];
    })), [this.computed])), this.prop.validate = [].concat(P(this.refRule.__$validate.value || []), P(this.prop.validate || []));
  },
  initNone: function() {
    this.none = !(y.Undef(this.prop.display) || !!this.prop.display);
  },
  injectValidate: function() {
    return this.prop.validate;
  },
  check: function(n) {
    return this.vm === n.vm;
  },
  unwatch: function() {
    this.watch.forEach(function(n) {
      return n();
    }), this.watch = [], this.refRule = {};
  },
  unlink: function() {
    this.linkOn.forEach(function(n) {
      return n();
    }), this.linkOn = [];
  },
  link: function() {
    this.unlink(), this.$handle.appendLink(this);
  },
  watchTo: function() {
    this.$handle.watchCtx(this);
  },
  delete: function() {
    this.unwatch(), this.unlink(), this.rmCtrl(), this.parent && this.parent.children.splice(this.parent.children.indexOf(this) >>> 0, 1), I(this, {
      deleted: !0,
      computed: {},
      parent: null,
      children: [],
      cacheConfig: null,
      none: !1
    });
  },
  rmCtrl: function() {
    this.ctrlRule.forEach(function(n) {
      return n.__fc__ && n.__fc__.rm();
    }), this.ctrlRule = [];
  },
  rm: function() {
    var n = this, e = function() {
      var i = n.root.indexOf(n.origin);
      i > -1 && (n.root.splice(i, 1), n.$handle && n.$handle.refresh());
    };
    if (this.deleted) {
      e();
      return;
    }
    this.$handle.noWatch(function() {
      n.$handle.deferSyncValue(function() {
        n.rmCtrl(), e(), n.$handle.rmCtx(n), I(n, {
          root: []
        });
      }, n.input);
    });
  },
  update: function(n, e) {
    I(this, {
      deleted: !1,
      $handle: n,
      $render: n.$render,
      $api: n.api,
      vm: n.vm,
      vNode: n.$render.vNode,
      updated: !1,
      cacheValue: this.rule.value
    }), !e && this.unwatch(), this.watchTo(), this.link(), this.updateType();
  }
});
function Aa(t) {
  I(t.prototype, {
    nextRefresh: function(e) {
      var r = this, i = this.loadedId;
      oe(function() {
        i === r.loadedId && (e ? e() : r.refresh());
      });
    },
    parseRule: function(e) {
      var r = this, i = cn(e);
      return Object.defineProperties(i, {
        __origin__: ar(e, !0)
      }), Ta(i), this.appendValue(i), [i, i.prefix, i.suffix].forEach(function(a) {
        !a || r.loadFn(a, i);
      }), this.loadCtrl(i), i.update && (i.update = xe(i.update)), i;
    },
    loadFn: function(e, r) {
      var i = this;
      ["on", "props", "deep"].forEach(function(a) {
        e[a] && i.parseInjectEvent(r, e[a]);
      });
    },
    loadCtrl: function(e) {
      e.control && e.control.forEach(function(r) {
        r.handle && (r.handle = xe(r.handle));
      });
    },
    syncProp: function(e) {
      var r = this, i = e.rule;
      y.trueArray(i.sync) && ke([{
        on: i.sync.reduce(function(a, o) {
          return a["update:".concat(o)] = function(l) {
            i.props[o] = l, r.vm.emit("sync", o, l, i, r.fapi);
          }, a;
        }, {})
      }], e.computed);
    },
    loadRule: function() {
      var e = this;
      this.cycleLoad = !1, this.loading = !0, this.pageEnd && this.bus.$emit("load-start"), this.deferSyncValue(function() {
        if (e._loadRule(e.rules), e.loading = !1, e.cycleLoad && e.pageEnd)
          return e.loadRule();
        e.syncForm(), e.pageEnd && e.bus.$emit("load-end"), e.vm.setupState.renderRule();
      });
    },
    loadChildren: function(e, r) {
      if (this.cycleLoad = !1, this.loading = !0, this.bus.$emit("load-start"), this._loadRule(e, r), this.loading = !1, this.cycleLoad)
        return this.loadRule();
      this.syncForm(), this.bus.$emit("load-end"), this.$render.clearCache(r);
    },
    _loadRule: function(e, r) {
      var i = this, a = function u(s) {
        var f = e[s - 1];
        if (!f || !f.__fc__)
          return s > 0 ? u(s - 1) : -1;
        var c = i.sort.indexOf(f.__fc__.id);
        return c > -1 ? c : u(s - 1);
      }, o = function(s, f) {
        y.trueArray(s) && i._loadRule(s, f);
      }, l = e.map(function(u, s) {
        if (!(r && !y.Object(u)) && !(!i.pageEnd && !r && s >= i.first)) {
          if (u.__fc__ && u.__fc__.root === e && i.ctxs[u.__fc__.id])
            return o(u.__fc__.loadChildrenPending(), u.__fc__), u.__fc__;
          var f = cn(u), c = function() {
            return !!(f.field && i.fieldCtx[f.field] && i.fieldCtx[f.field][0] !== u.__fc__);
          };
          i.fc.targetFormDriver("loadRule", {
            rule: f,
            api: i.api
          }, i.fc), i.ruleEffect(f, "init", {
            repeat: c()
          }), c() && i.vm.emit("repeat-field", u, i.api);
          var d, p = !1, m = !!u.__fc__, g = f.value;
          if (m) {
            if (d = u.__fc__, g = d.defaultValue, d.deleted) {
              if (gn(d))
                return;
              d.update(i);
            } else if (!d.check(i)) {
              if (gn(d))
                return;
              e[s] = u = u._clone ? u._clone() : Yt(u), d = null, p = !0;
            }
          }
          if (d)
            d.originType !== d.rule.type && d.updateType(), i.bindParser(d), i.appendValue(d.rule), d.parent && d.parent !== r && i.rmSubRuleData(d);
          else {
            var $ = i.parseRule(u);
            d = new dr(i, $, g), i.bindParser(d);
          }
          i.parseEmit(d), i.syncProp(d), d.parent = r || null, d.root = e, i.setCtx(d), !p && !m && (i.effect(d, "load"), i.targetHook(d, "load")), i.effect(d, "created");
          var S = d.loadChildrenPending();
          if (d.parser.loadChildren === !1 || o(S, d), !r) {
            var R = a(s);
            R > -1 || !s ? i.sort.splice(R + 1, 0, d.id) : i.sort.push(d.id);
          }
          var D = d.rule;
          return d.updated || (d.updated = !0, y.Function(D.update) && i.bus.$once("load-end", function() {
            i.refreshUpdate(d, D.value, "init");
          }), i.effect(d, "loaded")), i.refreshControl(d) && (i.cycleLoad = !0), d;
        }
      }).filter(function(u) {
        return !!u;
      });
      r && (r.children = l);
    },
    refreshControl: function(e) {
      return e.input && e.rule.control && this.useCtrl(e);
    },
    useCtrl: function(e) {
      var r = this, i = Ia(e), a = [], o = this.api;
      if (!i.length)
        return !1;
      for (var l = function(p) {
        var m = i[p], g = m.handle || function(S) {
          return (He[m.condition || "=="] || He["=="])(S, m.value);
        };
        if (!y.trueArray(m.rule))
          return "continue";
        var $ = w(w({}, m), {}, {
          valid: B(function() {
            return g(e.rule.value, o);
          }),
          ctrl: ja(e, m.rule),
          isHidden: y.String(m.rule[0])
        });
        if ($.valid && $.ctrl || !$.valid && !$.ctrl && !$.isHidden)
          return "continue";
        a.push($);
      }, u = 0; u < i.length; u++)
        var s = l(u);
      if (!a.length)
        return !1;
      var f = [], c = !1;
      return this.deferSyncValue(function() {
        a.reverse().forEach(function(d) {
          var p = d.isHidden, m = d.valid, g = d.rule, $ = d.prepend, S = d.append, R = d.child, D = d.ctrl, N = d.method;
          if (p) {
            m ? e.ctrlRule.push({
              __ctrl: !0,
              children: g,
              valid: m
            }) : D && e.ctrlRule.splice(e.ctrlRule.indexOf(D) >>> 0, 1), f[m ? "push" : "unshift"](function() {
              N === "disabled" || N === "enabled" ? r.api.disabled(!m, g) : N === "display" ? r.api.display(m, g) : N === "required" ? (g.forEach(function(T) {
                r.api.setEffect(T, "required", m);
              }), m || r.api.clearValidateState(g)) : r.api.hidden(!m, g);
            });
            return;
          }
          if (m) {
            c = !0;
            var F = {
              type: "fragment",
              native: !0,
              __ctrl: !0,
              children: g
            };
            e.ctrlRule.push(F), r.bus.$once("load-start", function() {
              $ ? o.prepend(F, $, R) : S || R ? o.append(F, S || e.id, R) : e.root.splice(e.root.indexOf(e.origin) + 1, 0, F);
            });
          } else {
            e.ctrlRule.splice(e.ctrlRule.indexOf(D), 1);
            var O = ze(D);
            O && O.rm();
          }
        });
      }), f.length && (this.loading ? f.length && this.bus.$once("load-end", function() {
        f.forEach(function(d) {
          return d();
        });
      }) : f.length && oe(function() {
        f.forEach(function(d) {
          return d();
        });
      })), this.vm.emit("control", e.origin, this.api), this.effect(e, "control"), c;
    },
    reloadRule: function(e) {
      return this._reloadRule(e);
    },
    _reloadRule: function(e) {
      var r = this;
      e || (e = this.rules);
      var i = w({}, this.ctxs);
      this.clearNextTick(), this.initData(e), this.fc.rules = e, this.deferSyncValue(function() {
        r.bus.$once("load-end", function() {
          Object.keys(i).filter(function(a) {
            return r.ctxs[a] === void 0;
          }).forEach(function(a) {
            return r.rmCtx(i[a]);
          }), r.$render.clearCacheAll();
        }), r.reloading = !0, r.loadRule(), r.reloading = !1, r.refresh(), r.bus.$emit("reloading", r.api);
      }), this.bus.$off("next-tick", this.nextReload), this.bus.$once("next-tick", this.nextReload), this.bus.$emit("update", this.api);
    },
    refresh: function() {
      this.vm.setupState.refresh();
    }
  });
}
function Ta(t) {
  var n = ur();
  return Object.keys(n).forEach(function(e) {
    H(t, e) || (t[e] = n[e]);
  }), t;
}
function Ia(t) {
  var n = t.rule.control || [];
  return y.Object(n) ? [n] : n;
}
function ja(t, n) {
  for (var e = 0; e < t.ctrlRule.length; e++) {
    var r = t.ctrlRule[e];
    if (r.children === n)
      return r;
  }
}
function gn(t) {
  return !!t.rule.__ctrl;
}
function Pa(t) {
  I(t.prototype, {
    setValue: function(e, r, i, a) {
      e.deleted || (e.rule.value = r, this.changeStatus = !0, this.nextRefresh(), this.$render.clearCache(e), this.setFormData(e, i), this.syncValue(), this.valueChange(e, r), this.vm.emit("change", e.field, r, e.origin, this.api, a || !1), this.effect(e, "value"), this.targetHook(e, "value", {
        value: r
      }), this.emitEvent("change", e.field, r, {
        rule: e.origin,
        api: this.api,
        setFlag: a || !1
      }));
    },
    onInput: function(e, r) {
      var i;
      e.input && (this.isQuote(e, i = e.parser.toValue(r, e)) || this.isChange(e, r)) && this.setValue(e, i, r);
    },
    onUpdateValue: function(e, r) {
      var i = this;
      this.deferSyncValue(function() {
        var a = e.getParentGroup(), o = a ? i.subRuleData[a.id] : null, l = {};
        Object.keys(r || {}).forEach(function(u) {
          o && H(o, u) ? l[u] = r[u] : H(i.api.form, u) ? i.api.form[u] = r[u] : i.api.top !== i.api && H(i.api.top.form, u) && (i.api.top.form[u] = r[u]);
        }), Object.keys(l).length && i.api.setChildrenFormData(a.rule, l);
      });
    },
    onBaseInput: function(e, r) {
      this.setFormData(e, r), e.modelValue = r, this.nextRefresh(), this.$render.clearCache(e);
    },
    setFormData: function(e, r) {
      e.modelValue = r;
      var i = e.getParentGroup();
      i && (this.subRuleData[i.id] || (this.subRuleData[i.id] = {}), this.subRuleData[i.id][e.field] = e.rule.value), he(this.formData, e.id, r);
    },
    rmSubRuleData: function(e) {
      var r = e.getParentGroup();
      r && this.subRuleData[r.id] && delete this.subRuleData[r.id][e.field];
    },
    getFormData: function(e) {
      return this.formData[e.id];
    },
    syncForm: function() {
      var e = this, r = te({}), i = this.fields(), a = [];
      this.options.appendValue !== !1 && Object.keys(this.appendData).reduce(function(o, l) {
        return i.indexOf(l) === -1 && (o[l] = ie(e.appendData, l)), o;
      }, r), i.reduce(function(o, l) {
        var u = (e.fieldCtx[l] || []).filter(function(s) {
          return !e.isIgnore(s.rule);
        })[0] || e.fieldCtx[l][0];
        return e.isIgnore(u.rule) && a.push(l), o[l] = ie(u.rule, "value"), o;
      }, r), this.form = r, this.ignoreFields = a, this.syncValue();
    },
    isIgnore: function(e) {
      return e.ignore === !0 || e.ignore === "hidden" && e.hidden || this.options.ignoreHiddenFields && e.hidden;
    },
    appendValue: function(e) {
      (!e.field || !H(this.appendData, e.field)) && !this.options.forceCoverValue || (e.value = this.appendData[e.field], delete this.appendData[e.field]);
    },
    addSubForm: function(e, r) {
      this.subForm[e.id] = r;
    },
    deferSyncValue: function(e, r) {
      this.deferSyncFn || (this.deferSyncFn = e), this.deferSyncFn.sync || (this.deferSyncFn.sync = r), B(e), this.deferSyncFn === e && (this.deferSyncFn = null, e.sync && this.syncForm());
    },
    syncValue: function() {
      var e = this;
      if (this.deferSyncFn)
        return this.deferSyncFn.sync = !0;
      var r = {};
      Object.keys(this.form).forEach(function(i) {
        e.ignoreFields.indexOf(i) === -1 && (r[i] = e.form[i]);
      }), this.vm.setupState.updateValue(r);
    },
    isChange: function(e, r) {
      return JSON.stringify(this.getFormData(e), yn) !== JSON.stringify(r, yn);
    },
    isQuote: function(e, r) {
      return (y.Object(r) || Array.isArray(r)) && r === e.rule.value;
    },
    refreshUpdate: function(e, r, i, a) {
      var o = this;
      if (y.Function(e.rule.update)) {
        var l = B(function() {
          return e.rule.update(r, e.origin, o.api, {
            origin: i || "change",
            linkField: a
          });
        });
        if (l === void 0)
          return;
        e.rule.hidden = l === !0;
      }
    },
    valueChange: function(e, r) {
      this.refreshRule(e, r), this.bus.$emit("change-" + e.field, r);
    },
    refreshRule: function(e, r, i, a) {
      this.refreshControl(e) && (this.$render.clearCacheAll(), this.loadRule(), this.bus.$emit("update", this.api), this.refresh()), this.refreshUpdate(e, r, i, a);
    },
    appendLink: function(e) {
      var r = this, i = e.rule.link;
      y.trueArray(i) && i.forEach(function(a) {
        var o = function() {
          return r.refreshRule(e, e.rule.value, "link", a);
        };
        r.bus.$on("change-" + a, o), e.linkOn.push(function() {
          return r.bus.$off("change-" + a, o);
        });
      });
    },
    fields: function() {
      return Object.keys(this.fieldCtx);
    }
  });
}
function yn(t, n) {
  return typeof n == "function" ? "" + n : n;
}
var pt = {
  init: function(n) {
  },
  toFormValue: function(n, e) {
    return n;
  },
  toValue: function(n, e) {
    return n;
  },
  mounted: function(n) {
  },
  render: function(n, e) {
    return e.$handle.fc.renderDriver && e.$handle.fc.renderDriver.defaultRender ? e.$handle.fc.renderDriver.defaultRender(e, n) : e.$render.defaultRender(e, n);
  },
  preview: function(n, e) {
    return e.$handle.fc.renderDriver && e.$handle.fc.renderDriver.defaultPreview ? e.$handle.fc.renderDriver.defaultPreview(e, n) : this.render(n, e);
  },
  mergeProp: function(n) {
  }
}, ka = ["field", "value", "vm", "template", "name", "config", "control", "inject", "sync", "payload", "optionsTo", "update", "slotUpdate", "computed", "component", "cache"];
function Ma(t) {
  I(t.prototype, {
    getCtx: function(e) {
      return this.getFieldCtx(e) || this.getNameCtx(e)[0] || this.ctxs[e];
    },
    getCtxs: function(e) {
      return this.fieldCtx[e] || this.nameCtx[e] || (this.ctxs[e] ? [this.ctxs[e]] : []);
    },
    setIdCtx: function(e, r, i) {
      var a = "".concat(i, "Ctx");
      this[a][r] ? this[a][r].push(e) : this[a][r] = [e];
    },
    rmIdCtx: function(e, r, i) {
      var a = "".concat(i, "Ctx"), o = this[a][r];
      if (!o)
        return !1;
      var l = o.splice(o.indexOf(e) >>> 0, 1).length > 0;
      return o.length || delete this[a][r], l;
    },
    getFieldCtx: function(e) {
      return (this.fieldCtx[e] || [])[0];
    },
    getNameCtx: function(e) {
      return this.nameCtx[e] || [];
    },
    setCtx: function(e) {
      var r = e.id, i = e.field, a = e.name, o = e.rule;
      this.ctxs[r] = e, a && this.setIdCtx(e, a, "name"), e.input && (this.setIdCtx(e, i, "field"), this.setFormData(e, e.parser.toFormValue(o.value, e)), this.isMounted && !this.reloading && this.vm.emit("change", e.field, o.value, e.origin, this.api));
    },
    getParser: function(e) {
      var r = this.fc.parsers, i = this.fc.renderDriver;
      if (i) {
        var a = i.parsers || {}, o = a[e.originType] || a[be(e.type)] || a[e.trueType];
        if (o)
          return o;
      }
      return r[e.originType] || r[be(e.type)] || r[e.trueType] || pt;
    },
    bindParser: function(e) {
      e.setParser(this.getParser(e));
    },
    getType: function(e) {
      var r = this.fc.CreateNode.aliasMap, i = r[e] || r[be(e)] || e;
      return be(i);
    },
    noWatch: function(e) {
      this.noWatchFn || (this.noWatchFn = e), B(e), this.noWatchFn === e && (this.noWatchFn = null);
    },
    watchCtx: function(e) {
      var r = this, i = tr();
      if (i.filter(function(o) {
        return o[0] !== "_" && o[0] !== "$" && ka.indexOf(o) === -1;
      }).forEach(function(o) {
        var l = ie(e.rule, o), u = o === "children";
        e.refRule[o] = l, e.watch.push(J(u ? function() {
          return y.Function(l.value) ? l.value : P(l.value || []);
        } : function() {
          return l.value;
        }, function(s, f) {
          var c = l.value;
          if (!r.isBreakWatch()) {
            if (u && e.parser.loadChildren === !1) {
              r.$render.clearCache(e), r.nextRefresh();
              return;
            }
            if (r.watching = !0, oe(function() {
              r.targetHook(e, "watch", {
                key: o,
                oldValue: f,
                newValue: c
              });
            }), o === "hidden" && Boolean(c) !== Boolean(f) && (r.$render.clearCacheAll(), oe(function() {
              r.targetHook(e, "hidden", {
                value: c
              });
            })), o === "ignore" && e.input || o === "hidden" && e.input && (e.rule.ignore === "hidden" || r.options.ignoreHiddenFields))
              r.syncForm();
            else if (o === "link") {
              e.link();
              return;
            } else
              ["props", "on", "deep"].indexOf(o) > -1 ? (r.parseInjectEvent(e.rule, c || {}), o === "props" && e.input && r.setFormData(e, e.parser.toFormValue(e.rule.value, e))) : o === "emit" ? r.parseEmit(e) : ["prefix", "suffix"].indexOf(o) > -1 ? c && r.loadFn(c, e.rule) : o === "type" ? (e.updateType(), r.bindParser(e)) : u && (y.Function(f) && (f = e.getPending("children", [])), y.Function(c) && (c = e.loadChildrenPending()), r.updateChildren(e, c, f));
            r.$render.clearCache(e), r.refresh(), r.watching = !1;
          }
        }, {
          deep: !u,
          sync: u
        }));
      }), e.refRule.__$title = ue(function() {
        var o = (z(e.rule.title) === "object" ? e.rule.title.title : e.rule.title) || "";
        if (o) {
          var l = o.match(/^\{\{\s*\$t\.(.+)\s*\}\}$/);
          l && (o = r.api.t(l[1]));
        }
        return o;
      }), e.refRule.__$info = ue(function() {
        var o = (z(e.rule.info) === "object" ? e.rule.info.info : e.rule.info) || "";
        if (o) {
          var l = o.match(/^\{\{\s*\$t\.(.+)\s*\}\}$/);
          l && (o = r.api.t(l[1]));
        }
        return o;
      }), e.refRule.__$validate = ue(function() {
        return se(e.rule.validate).map(function(o) {
          var l = w({}, o);
          if (l.message) {
            var u = l.message.match(/^\{\{\s*\$t\.(.+)\s*\}\}$/);
            u && (l.message = r.api.t(u[1], {
              title: e.refRule.__$title.value
            }));
          }
          if (y.Function(l.validator)) {
            var s = e;
            return l.validator = function() {
              for (var f, c = arguments.length, d = new Array(c), p = 0; p < c; p++)
                d[p] = arguments[p];
              return (f = o.validator).call.apply(f, [{
                that: this,
                id: s.id,
                field: s.field,
                rule: s.rule,
                api: s.$handle.api
              }].concat(d));
            }, l;
          }
          return l;
        });
      }), e.input) {
        var a = ie(e.rule, "value");
        e.watch.push(J(function() {
          return a.value;
        }, function() {
          var o = e.parser.toFormValue(a.value, e);
          r.isChange(e, o) && r.setValue(e, a.value, o, !0);
        }));
      }
      this.bus.$once("load-end", function() {
        var o = e.rule.computed;
        !o || (z(o) !== "object" && (o = {
          value: o
        }), Object.keys(o).forEach(function(l) {
          var u = void 0, s = ue(function() {
            var c = o[l];
            if (!!c) {
              var d = r.compute(e, c);
              return c.linkage && d === void 0 ? u : d;
            }
          }), f = function(d) {
            l === "value" ? r.onInput(e, d) : l[0] === "$" ? r.api.setEffect(e.id, l, d) : Me(e.rule, l, d);
          };
          (l === "value" ? [void 0, null, ""].indexOf(e.rule.value) > -1 : s.value !== ye(e.rule, l)) && f(s.value), e.watch.push(J(s, function(c) {
            u = c, setTimeout(function() {
              f(c);
            });
          }));
        }));
      }), this.watchEffect(e);
    },
    compute: function(e, r) {
      var i = this, a;
      if (z(r) === "object") {
        var o = e.getParentGroup(), l = function f(c) {
          if (c = Array.isArray(c) ? {
            mode: "AND",
            group: c
          } : c, !y.trueArray(c.group))
            return !0;
          for (var d = c.mode === "OR", p = !0, m = function(R) {
            var D = c.group[R], N = void 0, F = D.field;
            if (D.variable && (F = JSON.stringify(i.fc.getLoadData(D.variable) || "")), D.mode ? N = f(D) : He[D.condition] ? y.Function(D.handler) ? N = B(function() {
              return D.handler(i.api, e.rule);
            }) : N = new Function("$condition", "$val", "$form", "$group", "$rule", "with($form){with(this){with($group){ return $condition['".concat(D.condition, "'](").concat(F, ", ").concat(D.compare ? D.compare : "$val", "); }}}")).call(i.api.form, He, D.value, i.api.top.form, o ? i.subRuleData[o.id] || {} : {}, e.rule) : N = !1, d && N)
              return {
                v: !0
              };
            d || (p = p && N);
          }, g = 0; g < c.group.length; g++) {
            var $ = m(g);
            if (z($) === "object")
              return $.v;
          }
          return d ? !1 : p;
        }, u = l(r);
        return u = r.invert === !0 ? !u : u, r.linkage ? u ? B(function() {
          return i.computeValue(r.linkage, e, o);
        }, void 0) : void 0 : u;
      } else if (y.Function(r))
        a = function() {
          return r(i.api.form, i.api);
        };
      else {
        var s = e.getParentGroup();
        a = function() {
          return i.computeValue(r, e, s);
        };
      }
      return B(a, void 0);
    },
    computeValue: function(e, r, i) {
      var a = this, o = Object.keys(this.fc.formulas).reduce(function(l, u) {
        return l[u] = function() {
          for (var s, f = arguments.length, c = new Array(f), d = 0; d < f; d++)
            c[d] = arguments[d];
          return (s = a.fc.formulas[u]).call.apply(s, [{
            that: this,
            rule: r.rule,
            api: a.api,
            fc: a.fc
          }].concat(c));
        }, l;
      }, {});
      return new Function("$formulas", "$form", "$group", "$rule", "$api", "with($form){with(this){with($group){with($formulas){ return ".concat(e, " }}}}")).call(this.api.form, o, this.api.top.form, i ? this.subRuleData[i.id] || {} : {}, r.rule, this.api);
    },
    updateChildren: function(e, r, i) {
      var a = this;
      this.deferSyncValue(function() {
        i && i.forEach(function(o) {
          (r || []).indexOf(o) === -1 && o && !y.String(o) && o.__fc__ && o.__fc__.parent === e && a.rmCtx(o.__fc__);
        }), y.trueArray(r) && (a.loadChildren(r, e), a.bus.$emit("update", a.api));
      });
    },
    rmSub: function(e) {
      var r = this;
      y.trueArray(e) && e.forEach(function(i) {
        i && i.__fc__ && r.rmCtx(i.__fc__);
      });
    },
    rmCtx: function(e) {
      var r = this;
      if (!e.deleted) {
        var i = e.id, a = e.field, o = e.input, l = e.name;
        Le(this.ctxs, i), Le(this.formData, i), Le(this.subForm, i), Le(this.vm.setupState.ctxInject, i);
        var u = e.getParentGroup();
        u && this.subRuleData[u.id] && Le(this.subRuleData[u.id], a), e.group && Le(this.subRuleData, i), o && this.rmIdCtx(e, a, "field"), l && this.rmIdCtx(e, l, "name"), o && !H(this.fieldCtx, a) && Le(this.form, a), this.deferSyncValue(function() {
          if (!r.reloading) {
            if (e.parser.loadChildren !== !1) {
              var f = e.getPending("children", e.rule.children);
              y.trueArray(f) && f.forEach(function(c) {
                return c.__fc__ && r.rmCtx(c.__fc__);
              });
            }
            e.root === r.rules && r.vm.setupState.renderRule();
          }
        }, o);
        var s = this.sort.indexOf(i);
        return s > -1 && this.sort.splice(s, 1), this.$render.clearCache(e), e.delete(), this.effect(e, "deleted"), this.targetHook(e, "deleted"), o && !this.fieldCtx[a] && this.vm.emit("remove-field", a, e.rule, this.api), e.rule.__ctrl || this.vm.emit("remove-rule", e.rule, this.api), e;
      }
    }
  });
}
function Na(t) {
  I(t.prototype, {
    mounted: function() {
      var e = this, r = function() {
        e.isMounted = !0, e.lifecycle("mounted");
      };
      this.pageEnd ? r() : this.bus.$once("page-end", r);
    },
    lifecycle: function(e) {
      this.fc.targetFormDriver(e, this.api, this.fc), this.vm.emit(e, this.api), this.emitEvent(e, this.api);
    },
    emitEvent: function(e) {
      for (var r, i = arguments.length, a = new Array(i > 1 ? i - 1 : 0), o = 1; o < i; o++)
        a[o - 1] = arguments[o];
      var l = this.options[e] || this.options[be("on-" + e)];
      if (l) {
        var u = xe(l);
        y.Function(u) && B(function() {
          return u.apply(void 0, a);
        });
      }
      (r = this.bus).$emit.apply(r, [e].concat(a));
    },
    targetHook: function(e, r, i) {
      var a, o, l = this, u = (a = e.prop) === null || a === void 0 || (o = a.hook) === null || o === void 0 ? void 0 : o[r];
      u && (u = Array.isArray(u) ? u : [u], u.forEach(function(s) {
        B(function() {
          return s(w(w({}, i || {}), {}, {
            rule: e.rule,
            api: l.api
          }));
        });
      }));
    }
  });
}
function Ba(t) {
  I(t.prototype, {
    useProvider: function() {
      var e = this, r = this.fc.providers;
      Object.keys(r).forEach(function(i) {
        var a = r[i];
        y.Function(a) && (a = a(e.fc)), a._c = Ua(a), e.onEffect(a), e.providers[i] = a;
      });
    },
    onEffect: function(e) {
      var r = this, i = [];
      (e._c || ["*"]).forEach(function(a) {
        var o = a === "*" ? "*" : r.getType(a);
        i.indexOf(o) > -1 || (i.push(o), r.bus.$on("p:".concat(e.name, ":").concat(o, ":").concat(e.input ? 1 : 0), function(l, u) {
          e[l] && e[l].apply(e, P(u));
        }));
      }), e._used = i;
    },
    watchEffect: function(e) {
      var r = this, i = {
        required: function() {
          var o, l;
          return (H(e.rule, "$required") ? e.rule.$required : (o = e.rule) === null || o === void 0 || (l = o.effect) === null || l === void 0 ? void 0 : l.required) || !1;
        }
      };
      Object.keys(e.rule.effect || {}).forEach(function(a) {
        i[a] = function() {
          return e.rule.effect[a];
        };
      }), Object.keys(e.rule).forEach(function(a) {
        a[0] === "$" && (i[a.substr(1)] = function() {
          return e.rule[a];
        });
      }), Object.keys(i).forEach(function(a) {
        e.watch.push(J(i[a], function(o) {
          r.effect(e, "watch", Z({}, a, o));
        }, {
          deep: !0
        }));
      });
    },
    ruleEffect: function(e, r, i) {
      this.emitEffect({
        rule: e,
        input: !!e.field,
        type: this.getType(e.type)
      }, r, i);
    },
    effect: function(e, r, i) {
      this.emitEffect({
        rule: e.rule,
        input: e.input,
        type: e.trueType,
        ctx: e,
        custom: i
      }, r);
    },
    getEffect: function(e, r) {
      if (H(e, "$" + r))
        return e["$" + r];
      if (H(e, "effect") && H(e.effect, r))
        return e.effect[r];
    },
    emitEffect: function(e, r, i) {
      var a = this, o = e.ctx, l = e.rule, u = e.input, s = e.type, f = e.custom;
      if (!(!s || ["fcFragment", "fragment"].indexOf(s) > -1)) {
        var c = f || Object.keys(l).reduce(function(d, p) {
          return p[0] === "$" && (d[p.substr(1)] = l[p]), d;
        }, w({}, l.effect || {}));
        Object.keys(c).forEach(function(d) {
          var p = a.providers[d];
          if (!(!p || p.input && !u)) {
            var m;
            if (!p._c)
              m = "*";
            else if (p._used.indexOf(s) > -1)
              m = s;
            else
              return;
            var g = w({
              value: c[d],
              getValue: function() {
                return a.getEffect(l, d);
              }
            }, i || {});
            o && (g.getProp = function() {
              return o.effectData(d);
            }, g.clearProp = function() {
              return o.clearEffectData(d);
            }, g.mergeProp = function($) {
              return Ve(g.getProp(), [$]);
            }, g.id = o.id), a.bus.$emit("p:".concat(d, ":").concat(m, ":").concat(p.input ? 1 : 0), r, [g, l, a.api]);
          }
        });
      }
    }
  });
}
function La(t) {
  return t.filter(function(n, e, r) {
    return r.indexOf(n, 0) === e;
  });
}
function Ua(t) {
  var n = t.components;
  if (Array.isArray(n)) {
    var e = La(n.filter(function(r) {
      return r !== "*";
    }));
    return e.length ? e : !1;
  } else
    return y.String(n) ? [n] : !1;
}
function Fe(t) {
  var n = this;
  lr(this, {
    options: function() {
      return t.options.value || {};
    },
    bus: function() {
      return t.bus;
    },
    preview: function() {
      return t.vm.props.preview != null ? t.vm.props.preview : t.options.value.preview || !1;
    }
  }), I(this, {
    fc: t,
    vm: t.vm,
    watching: !1,
    loading: !1,
    reloading: !1,
    noWatchFn: null,
    deferSyncFn: null,
    isMounted: !1,
    formData: te({}),
    subRuleData: te({}),
    subForm: {},
    form: te({}),
    appendData: {},
    ignoreFields: [],
    providers: {},
    cycleLoad: null,
    loadedId: 1,
    nextTick: null,
    changeStatus: !1,
    pageEnd: !0,
    nextReload: function() {
      n.lifecycle("reload");
    }
  }), this.initData(t.rules), this.$manager = new t.manager(this), this.$render = new Kt(this), this.api = t.extendApiFn.reduce(function(e, r) {
    return I(e, B(function() {
      return r(e, n);
    }, {})), e;
  }, Ca(this));
}
I(Fe.prototype, {
  initData: function(n) {
    I(this, {
      ctxs: {},
      fieldCtx: {},
      nameCtx: {},
      sort: [],
      rules: n
    });
  },
  init: function() {
    this.updateAppendData(), this.useProvider(), this.usePage(), this.loadRule(), this.$manager.__init(), this.lifecycle("created");
  },
  updateAppendData: function() {
    this.appendData = w(w(w({}, this.options.formData || {}), this.fc.vm.props.modelValue || {}), this.appendData);
  },
  isBreakWatch: function() {
    return this.loading || this.noWatchFn || this.reloading;
  },
  beforeFetch: function(n) {
    var e = this;
    return new Promise(function(r) {
      var i = e.options.beforeFetch && B(function() {
        return e.options.beforeFetch(n, {
          api: e.api
        });
      });
      i && y.Function(i.then) ? i.then(r) : r();
    });
  }
});
Oa(Fe);
Va(Fe);
Ra(Fe);
Aa(Fe);
Pa(Fe);
Ma(Fe);
Na(Fe);
Ba(Fe);
var za = "fcFragment", xt = q({
  name: za,
  inheritAttrs: !1,
  props: ["vnode"],
  render: function() {
    return this.vnode;
  }
});
function Ha(t) {
  return Object.keys(t).map(function(n) {
    var e = t[n], r = Ln(n);
    if (!!r)
      return [r, e.value, e.arg, e.modifiers];
  }).filter(function(n) {
    return !!n;
  });
}
function bn(t, n) {
  var e = t.directives;
  return e ? (Array.isArray(e) || (e = [e]), Bn(n, e.reduce(function(r, i) {
    return r.concat(Ha(i));
  }, []))) : n;
}
function qa() {
  var t = {};
  function n() {
  }
  return I(n.prototype, {
    make: function(r, i, a) {
      return bn(i, this.h(r, dn(i), a));
    },
    makeComponent: function(r, i, a) {
      try {
        return bn(i, _(r, dn(i), a));
      } catch (o) {
        return console.error(o), _("");
      }
    },
    h: function(r, i, a) {
      var o = Pt().appContext.config.isNativeTag(r);
      o && delete i.formCreateInject;
      try {
        return _(o ? r : A(r), i, a);
      } catch (l) {
        return console.error(l), _("");
      }
    },
    aliasMap: t
  }), I(n, {
    aliasMap: t,
    alias: function(r, i) {
      t[r] = i;
    },
    use: function(r) {
      Object.keys(r).forEach(function(i) {
        var a = rt(i), o = cr(i).toLocaleLowerCase(), l = r[i];
        [i, a, o].forEach(function(u) {
          n.alias(i, l), n.prototype[u] = function(s, f) {
            return this.make(l, s, f);
          };
        });
      });
    }
  }), n;
}
function Ga(t) {
  var n = /* @__PURE__ */ function(e) {
    ai(i, e);
    var r = si(i);
    function i() {
      return ii(this, i), r.apply(this, arguments);
    }
    return i;
  }(pr);
  return Object.assign(n.prototype, t), n;
}
function pr(t) {
  I(this, {
    $handle: t,
    vm: t.vm,
    options: {},
    ref: "fcForm",
    mergeOptionsRule: {
      normal: ["form", "row", "info", "submitBtn", "resetBtn"]
    }
  }), this.updateKey(), this.init();
}
I(pr.prototype, {
  __init: function() {
    var n = this;
    this.$render = this.$handle.$render, this.$r = function() {
      var e;
      return (e = n.$render).renderRule.apply(e, arguments);
    };
  },
  updateKey: function() {
    this.key = Ct();
  },
  init: function() {
  },
  update: function() {
  },
  beforeRender: function() {
  },
  form: function() {
    return this.vm.refs[this.ref];
  },
  getSlot: function(n) {
    var e = function r(i) {
      if (i) {
        var a = i.slots[n];
        return a || r(i.setupState.parent);
      }
    };
    return e(this.vm);
  },
  mergeOptions: function(n, e) {
    var r = this;
    return ke(n.map(function(i) {
      return r.tidyOptions(i);
    }), e, this.mergeOptionsRule);
  },
  updateOptions: function(n) {
    this.$handle.fc.targetFormDriver("updateOptions", n, {
      handle: this.$handle,
      api: this.$handle.api
    }), this.options = this.mergeOptions([n], this.getDefaultOptions()), this.update();
  },
  tidyOptions: function(n) {
    return n;
  },
  tidyRule: function(n) {
  },
  mergeProp: function(n) {
  },
  getDefaultOptions: function() {
    return {};
  },
  render: function(n) {
  }
});
var Ja = function(n) {
  var e = {
    name: "loadData",
    _fn: [],
    mounted: function(i, a, o) {
      this.deleted(i);
      var l = se(i.getValue()), u = [];
      l.forEach(function(s) {
        if (s && (s.attr || s.template)) {
          var f = function(m) {
            var g;
            s.template ? g = n.$handle.loadStrVar(s.template, m) : g = m(s.attr, s.default), s.copy !== !1 && (g = ve(g));
            var $ = s.modify ? a : i.getProp();
            s.to === "child" ? $.children ? $.children[0] = g : $.children = [g] : Me($, s.to || "options", g), o.sync(a);
          }, c = function(m) {
            return f(m);
          }, d = n.watchLoadData(c);
          f = qe(f, s.wait || 300), s.watch !== !1 ? u.push(d) : d();
        }
      }), this._fn[i.id] = u;
    },
    deleted: function(i) {
      this._fn[i.id] && this._fn[i.id].forEach(function(a) {
        a();
      }), i.clearProp();
    }
  };
  return e.watch = e.mounted, e;
}, Ya = function(n) {
  var e = {
    name: "t",
    _fn: [],
    loaded: function(i, a, o) {
      this.deleted(i);
      var l = i.getValue() || {}, u = [];
      Object.keys(l).forEach(function(s) {
        var f = l[s];
        if (f) {
          var c = z(f) === "object", d = function($) {
            var S = n.t(c ? f.attr : f, c ? f.params : null, $), R = c && f.modify ? a : i.getProp();
            s === "child" ? R.children ? R.children[0] = S : R.children = [S] : Me(R, s, S), o.sync(a);
          }, p = function($) {
            return d($);
          }, m = n.watchLoadData(p);
          d = qe(d, f.wait || 300), f.watch !== !1 ? u.push(m) : m();
        }
      }), this._fn[i.id] = u;
    },
    deleted: function(i) {
      this._fn[i.id] && this._fn[i.id].forEach(function(a) {
        a();
      }), i.clearProp();
    }
  };
  return e.watch = e.loaded, e;
}, zt = {
  name: "componentValidate",
  load: function(n, e, r) {
    var i = n.getValue();
    if (!i || i.method === !1)
      n.clearProp(), r.clearValidateState([e.field]);
    else {
      y.Object(i) || (i = {
        method: i
      });
      var a = i.method;
      delete i.method, n.getProp().validate = [w(w({}, i), {}, {
        validator: function() {
          var l = ze(e);
          if (l) {
            for (var u = arguments.length, s = new Array(u), f = 0; f < u; f++)
              s[f] = arguments[f];
            return r.exec.apply(r, [l.id, y.String(a) ? a : "formCreateValidate"].concat(s, [{
              attr: n,
              rule: e,
              api: r
            }]));
          }
        }
      })];
    }
  },
  watch: function() {
    zt.load.apply(zt, arguments);
  }
}, Wa = function(n) {
  function e(a) {
    return y.String(a) && (a = {
      action: a,
      to: "options"
    }), a;
  }
  function r(a, o, l) {
    var u = a.value;
    i.deleted(a), y.Function(u) && (u = u(o, l)), u = e(u);
    var s = function(m) {
      m === void 0 ? a.clearProp() : Me(a.getProp(), u.to || "options", m), l.sync(o);
    };
    if (!u || !u.action && !u.key) {
      s(void 0);
      return;
    }
    if (u = ve(u), u.to || (u.to = "options"), u.key) {
      var f = n.$handle.options.globalData[u.key];
      if (!f) {
        s(void 0);
        return;
      }
      if (f.type === "static") {
        s(f.data);
        return;
      } else
        u = w(w({}, u), f);
    }
    var c = u.onError, d = function() {
      if (!a.getValue())
        return a.clearProp(), l.sync(o), !0;
    };
    i._fn[a.id] = n.watchLoadData(qe(function(p, m) {
      if (m && u.watch === !1)
        return i._fn[a.id]();
      var g = n.$handle.loadFetchVar(ve(u), p), $ = w(w({
        headers: {}
      }, g), {}, {
        onSuccess: function(R, D) {
          if (!d()) {
            var N = function(T) {
              return D ? T : H(T, "data") ? T.data : T;
            }, F = xe(g.parse);
            y.Function(F) ? N = F : F && y.String(F) && (N = function(T) {
              return ye(T, F);
            }), s(N(R, o, l)), l.sync(o);
          }
        },
        onError: function(R) {
          s(void 0), !d() && (c || function(D) {
            return Jt(D.message || "fetch fail " + g.action);
          })(R, o, l);
        }
      });
      n.$handle.beforeFetch($, {
        rule: o,
        api: l
      }).then(function() {
        if (y.Function(g.action)) {
          g.action(o, l).then(function(S) {
            $.onSuccess(S, !0);
          }).catch(function(S) {
            $.onError(S);
          });
          return;
        }
        B(function() {
          return n.create.fetch($, {
            inject: a,
            rule: o,
            api: l
          });
        });
      });
    }, u.wait || 600));
  }
  var i = {
    name: "fetch",
    _fn: [],
    mounted: function() {
      r.apply(void 0, arguments);
    },
    watch: function() {
      r.apply(void 0, arguments);
    },
    deleted: function(o) {
      this._fn[o.id] && this._fn[o.id](), o.clearProp();
    }
  };
  return i;
}, Ka = {
  fetch: Wa,
  loadData: Ja,
  t: Ya,
  componentValidate: zt
}, Xa = "html", Qa = {
  name: Xa,
  loadChildren: !1,
  render: function(n, e) {
    return e.prop.props.innerHTML = n.default(), e.vNode.make(e.prop.props.tag || "div", e.prop);
  },
  renderChildren: function(n) {
    return {
      default: function() {
        return n.filter(function(r) {
          return y.String(r);
        }).join("");
      }
    };
  }
};
function Za(t) {
  t = t + "=";
  for (var n = decodeURIComponent(document.cookie), e = n.split(";"), r = 0; r < e.length; r++) {
    for (var i = e[r]; i.charAt(0) === " "; )
      i = i.substring(1);
    if (i.indexOf(t) === 0) {
      i = i.substring(t.length, i.length);
      try {
        return JSON.parse(i);
      } catch {
        return i;
      }
    }
  }
  return null;
}
function eo(t) {
  var n = localStorage.getItem(t);
  if (n)
    try {
      return JSON.parse(n);
    } catch {
      return n;
    }
  return null;
}
function hr(t, n) {
  if (!n)
    return null;
  var e = n.split("."), r = t(e.shift());
  return e.length ? r == null ? null : ye(r, e) : r;
}
function to(t) {
  return hr(Za, t);
}
function no(t) {
  return hr(eo, t);
}
function ro(t, n) {
  var e;
  return arguments.length === 2 ? (e = arguments[1], n = e[t]) : e = arguments[2], {
    id: n,
    prop: e
  };
}
function Rt() {
  return ro.apply(void 0, ["name"].concat(Array.prototype.slice.call(arguments)));
}
function io(t) {
  var n = t.key || [], e = t.array || [], r = t.normal || [];
  Bt.push.apply(Bt, P(n)), yt.push.apply(yt, P(e)), bt.push.apply(bt, P(r)), sr([].concat(P(n), P(e), P(r)));
}
var ao = 1, pe = {};
function mr(t) {
  var n = Z({}, xt.name, xt), e = {}, r = {}, i = {}, a = {}, o = [], l = [], u = [t.extendApi], s = w({}, Ka), f = _a(), c = {
    global: {}
  }, d = te({}), p = qa(), m = {}, g = t.isMobile === !0, $ = {};
  io(t.attrs || {});
  function S(v) {
    var h = pe[v];
    if (Array.isArray(h))
      return h.map(function(b) {
        return b.api();
      });
    if (h)
      return h.api();
  }
  function R(v) {
    o.push(v);
  }
  function D() {
    var v = Rt.apply(void 0, arguments);
    v.id && v.prop && (r[v.id] = v.prop);
  }
  function N() {
    var v = Rt.apply(void 0, arguments);
    v.id && v.prop && (s[v.id] = y.Function(v.prop) ? v.prop : w(w({}, v.prop), {}, {
      name: v.id
    }));
  }
  function F(v) {
    p.use(v);
  }
  function O() {
    var v = Rt.apply(void 0, arguments);
    if (!v.id || !v.prop)
      return pt;
    var h = be(v.id), b = v.prop, C = b.merge === !0 ? e[h] : void 0;
    e[h] = ut(b, C || pt), f[h] = ae(h), b.maker && I(f, b.maker);
  }
  function T(v, h) {
    var b;
    if (y.String(v)) {
      if (b = v, h === void 0)
        return n[b];
    } else
      b = v.displayName || v.name, h = v;
    if (!(!b || !h)) {
      var C = be(b);
      n[b] = h, n[C] = h, delete p.aliasMap[b], delete p.aliasMap[C], delete e[b], delete e[C], h.formCreateParser && O(b, h.formCreateParser);
    }
  }
  function V() {
    return da(Et, n, r);
  }
  function M(v, h) {
    var b = V();
    return Gr({
      data: function() {
        return te({
          rule: v,
          option: h
        });
      },
      render: function() {
        return fe(b, w({
          ref: "fc"
        }, this.$data));
      }
    });
  }
  function X() {
    return xt;
  }
  function $e(v, h) {
    return y.Function(v.install) ? v.install(De, h) : y.Function(v) && v(De, h), this;
  }
  function De(v, h) {
    var b = M(v, h || {});
    o.forEach(function(j) {
      B(function() {
        return j(De, b);
      });
    });
    var C = document.createElement("div");
    ((h == null ? void 0 : h.el) || document.body).appendChild(C);
    var x = b.mount(C);
    return x.$refs.fc.fapi;
  }
  ut(De, $);
  function Ir(v) {
    var h = w({}, t);
    return v ? h.inherit = {
      components: n,
      parsers: e,
      directives: r,
      modelFields: i,
      providers: s,
      useApps: o,
      maker: f,
      formulas: m,
      loadData: d
    } : delete h.inherit, mr(h);
  }
  function jr(v, h) {
    i[v] = h;
  }
  function Pr(v, h) {
    m[v] = h;
  }
  function kr(v, h) {
    var b = a[v] || {}, C = b.parsers || {};
    h.parsers && Object.keys(h.parsers).forEach(function(x) {
      C[x] = ut(h.parsers[x], pt);
    }), h.name = v, a[v] = w(w(w({}, b), h), {}, {
      parsers: C
    });
  }
  function ot(v) {
    v && Object.keys(pe).forEach(function(h) {
      var b = Array.isArray(pe[h]) ? pe[h] : [pe[h]];
      b.forEach(function(C) {
        C.bus.$emit("$loadData." + v);
      });
    });
  }
  function Ft(v, h) {
    Me(d, v, h), ot(v);
  }
  function St(v, h) {
    var b = function() {
      for (var x = arguments.length, j = new Array(x), L = 0; L < x; L++)
        j[L] = arguments[L];
      return B(function() {
        return h.apply(void 0, j);
      });
    };
    b._driver = !0, Ft(v, b);
  }
  function nn(v, h) {
    var b = (v || "").split(".");
    v = b.shift();
    var C = b.join(".");
    if (H(d, v)) {
      var x = d[v];
      return x && x._driver ? x = x(C) : b.length && (x = ye(x, b)), x == null || x === "" ? h : x;
    } else
      return h;
  }
  function Mr(v) {
    u.push(v);
  }
  function Nr(v) {
    delete d[v], ot(v);
  }
  function Br(v, h) {
    l.push({
      name: v,
      callback: h
    });
  }
  function Et(v) {
    var h = this;
    I(this, {
      id: ao++,
      create: De,
      vm: v,
      manager: Ga(t.manager),
      parsers: e,
      providers: s,
      modelFields: i,
      formulas: m,
      isMobile: g,
      rules: v.props.rule,
      name: v.props.name || Ct(),
      inFor: v.props.inFor,
      prop: {
        components: n,
        directives: r
      },
      drivers: a,
      renderDriver: null,
      refreshData: ot,
      loadData: d,
      CreateNode: p,
      bus: new Hn(),
      unwatch: [],
      options: le({}),
      extendApiFn: u,
      fetchCache: /* @__PURE__ */ new WeakMap(),
      tmpData: te({})
    }), l.forEach(function(b) {
      h.bus.$on(b.name, b.callback);
    }), oe(function() {
      J(h.options, function() {
        h.$handle.$manager.updateOptions(h.options.value), h.api().refresh();
      }, {
        deep: !0
      });
    }), I(v.appContext.components, n), I(v.appContext.directives, r), this.$handle = new Fe(this), this.name && (this.inFor ? (pe[this.name] || (pe[this.name] = []), pe[this.name].push(this)) : pe[this.name] = this);
  }
  Et.isMobile = g, I(Et.prototype, {
    init: function() {
      var h = this;
      this.isSub() && this.unwatch.push(J(function() {
        return h.vm.setupState.parent.setupState.fc.options.value;
      }, function() {
        h.initOptions(), h.$handle.api.refresh();
      }, {
        deep: !0
      })), this.vm.props.driver && (this.renderDriver = z(this.vm.props.driver) === "object" ? this.vm.props.driver : this.drivers[this.vm.props.driver]), !this.renderDriver && this.vm.setupState.parent && (this.renderDriver = this.vm.setupState.parent.setupState.fc.renderDriver), this.renderDriver || (this.renderDriver = this.drivers.default), this.initOptions(), this.$handle.init();
    },
    targetFormDriver: function(h) {
      for (var b = this, C = arguments.length, x = new Array(C > 1 ? C - 1 : 0), j = 1; j < C; j++)
        x[j - 1] = arguments[j];
      if (this.renderDriver && this.renderDriver[h])
        return B(function() {
          var L;
          return (L = b.renderDriver)[h].apply(L, x);
        });
    },
    t: function(h, b, C) {
      var x = C ? C("$t." + h) : this.globalLanguageDriver(h);
      return x == null && this.vm.appContext.config.globalProperties.$i18n ? this.vm.appContext.config.globalProperties.$i18n.t(h, b) : (x == null && (x = ""), x && b && Object.keys(b).forEach(function(j) {
        var L = new RegExp("{".concat(j, "}"), "g");
        x = x.replace(L, b[j]);
      }), x);
    },
    globalDataDriver: function(h) {
      var b = this, C = h.split("."), x = C.shift(), j = this.options.value.globalData && this.options.value.globalData[x];
      if (j) {
        if (j.type === "static")
          return ye(j.data, C);
        var L, re = this.fetchCache.get(j);
        if (re) {
          if (re.status && (L = ye(re.data, C)), !re.loading)
            return L;
          re.loading = !1, this.fetchCache.set(j, re);
        } else
          this.fetchCache.set(j, {
            status: !1
          });
        var K = qe(function() {
          Je();
          var Ce = b.fetchCache.get(j);
          b.options.value.globalData && Object.values(b.options.value.globalData).indexOf(j) !== -1 ? (Ce && (Ce.loading = !0, b.fetchCache.set(j, Ce)), b.bus.$emit("$loadData.$globalData." + x)) : b.fetchCache.delete(j);
        }, j.wait || 600), Se = function(Ae) {
          b.fetchCache.set(j, {
            status: !0,
            data: Ae
          }), b.bus.$emit("$loadData.$globalData." + x);
        }, Ne = function(Ae, Te) {
          if (Te && j.watch === !1)
            return Je();
          if (Te) {
            K();
            return;
          }
          var Ot = b.$handle.loadFetchVar(Nt(j), Ae);
          b.$handle.api.fetch(Ot).then(function(Be) {
            Se(Be);
          }).catch(function(Be) {
            Se(null);
          });
        }, Je = this.watchLoadData(Ne);
        return this.unwatch.push(Je), L;
      }
    },
    getLocale: function() {
      var h = this.vm.setupState.top.props.locale;
      return h && z(h) === "object" ? h.name : typeof h == "string" ? h : this.vm.appContext.config.globalProperties.$i18n && this.vm.appContext.config.globalProperties.$i18n.locale ? this.vm.appContext.config.globalProperties.$i18n.locale : "zh-cn";
    },
    globalLanguageDriver: function(h) {
      var b = this.vm.setupState.top.props.locale, C = void 0;
      if (b && z(b) === "object" && (C = ye(b, h)), C == null) {
        var x = this.options.value.language || {}, j = this.getLocale();
        C = ye(x[j], h);
      }
      return C;
    },
    globalVarDriver: function(h) {
      var b = this, C = h.split("."), x = C.shift(), j = this.options.value.globalVariable && this.options.value.globalVariable[x];
      if (j) {
        var L = y.Function(j) ? j : j.handle;
        if (L) {
          var re, K = this.watchLoadData(function(Se, Ne) {
            if (Ne)
              return K(), b.bus.$emit("$loadData.$var." + x), re;
            re = B(function() {
              return L(Se, b.$handle.api);
            });
          });
          return this.unwatch.push(K), re;
        }
      }
    },
    setData: function(h, b, C) {
      C ? Ft(h, b) : (Me(this.vm.setupState.top.setupState.fc.tmpData, h, b), this.bus.$emit("$loadData." + h));
    },
    getLoadData: function(h, b) {
      var C = null;
      if (h != null) {
        var x = h.split("."), j = x.shift();
        if (j === "$topForm")
          C = this.$handle.api.top.formData();
        else if (j === "$form")
          C = this.$handle.api.formData();
        else if (j === "$options")
          C = this.options.value;
        else if (j === "$globalData")
          C = this.globalDataDriver(x.join(".")), x = [];
        else if (j === "$var")
          C = this.globalVarDriver(x.join(".")), x = [];
        else if (j === "$locale")
          C = this.getLocale(), x = [];
        else if (j === "$t")
          C = this.globalLanguageDriver(x.join(".")), x = [];
        else {
          var L = this.vm.setupState.top.setupState.fc.tmpData;
          C = H(L, j) ? ye(L, h) : nn(h), x = [];
        }
        C && x.length && (C = ye(C, x));
      }
      return C == null || C === "" ? b : C;
    },
    watchLoadData: function(h) {
      var b = this, C = {}, x = function(K) {
        B(function() {
          h(j, K);
        });
      }, j = function(K, Se) {
        if (C[K])
          return C[K].val;
        var Ne = ue(function() {
          return b.getLoadData(K, Se);
        }), Je = K.split("."), Ce = Je.shift(), Ae = Je.shift() || "", Te = qe(function() {
          var Be = b.getLoadData(K, Se);
          if (C[K])
            JSON.stringify(Be) !== JSON.stringify(C[K].val) && (C[K].val = Be, x(!0));
          else
            return;
        }, 0), Ot = J(Ne, function(Be) {
          Te();
        });
        return b.bus.$on("$loadData." + Ce, Te), Ae && b.bus.$on("$loadData." + Ce + "." + Ae, Te), C[K] = {
          fn: function() {
            b.bus.$off("$loadData." + Ce, Te), Ae && b.bus.$off("$loadData." + Ce + "." + Ae, Te), Ot();
          },
          val: Ne.value
        }, Ne.value;
      };
      x(!1);
      var L = function() {
        Object.keys(C).forEach(function(K) {
          return C[K].fn();
        }), C = {};
      };
      return this.unwatch.push(L), L;
    },
    isSub: function() {
      return this.vm.setupState.parent && this.vm.props.extendOption;
    },
    initOptions: function() {
      this.options.value = {};
      var h = w({
        formData: {},
        submitBtn: {},
        resetBtn: {},
        globalEvent: {},
        globalData: {}
      }, ve(c));
      this.isSub() && (h = this.mergeOptions(h, this.vm.setupState.parent.setupState.fc.options.value || {}, !0)), h = this.mergeOptions(h, this.vm.props.option), this.updateOptions(h);
    },
    mergeOptions: function(h, b, C) {
      return b = ve(b), C && ["page", "onSubmit", "mounted", "reload", "formData", "el", "globalClass", "style"].forEach(function(x) {
        delete b[x];
      }), b.global && (h.global = va(h.global, b.global), delete b.global), this.$handle.$manager.mergeOptions([b], h), h;
    },
    updateOptions: function(h) {
      this.options.value = this.mergeOptions(this.options.value, h), this.$handle.$manager.updateOptions(this.options.value), this.bus.$emit("$loadData.$options");
    },
    api: function() {
      return this.$handle.api;
    },
    render: function() {
      return this.$handle.render();
    },
    mounted: function() {
      this.$handle.mounted();
    },
    unmount: function() {
      var h = this;
      if (this.name)
        if (this.inFor) {
          var b = pe[this.name].indexOf(this);
          pe[this.name].splice(b, 1);
        } else
          delete pe[this.name];
      l.forEach(function(C) {
        h.bus.$off(C.name, C.callback);
      }), this.tmpData = {}, this.unwatch.forEach(function(C) {
        return C();
      }), this.unwatch = [], this.$handle.reloadRule([]);
    },
    updated: function() {
      var h = this;
      this.$handle.bindNextTick(function() {
        return h.bus.$emit("next-tick", h.$handle.api);
      });
    }
  });
  function rn(v) {
    I(v, {
      version: t.version,
      ui: t.ui,
      isMobile: g,
      extendApi: Mr,
      getData: nn,
      setDataDriver: St,
      setData: Ft,
      removeData: Nr,
      refreshData: ot,
      maker: f,
      component: T,
      directive: D,
      setModelField: jr,
      setFormula: Pr,
      setDriver: kr,
      register: N,
      $vnode: X,
      parser: O,
      use: $e,
      factory: Ir,
      componentAlias: F,
      copyRule: Yt,
      copyRules: or,
      mergeRule: Ve,
      fetch: fr,
      $form: V,
      parseFn: xe,
      parseJson: ma,
      toJson: ir,
      useApp: R,
      getApi: S,
      on: Br
    });
  }
  function Lr(v) {
    I(v, {
      create: De,
      install: function(b, C) {
        c = w(w({}, c), C || {});
        var x = "_installedFormCreate_" + t.ui;
        if (b[x] !== !0) {
          b[x] = !0;
          var j = function(K) {
            var Se = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
            return De(K, Se);
          };
          rn(j), b.config.globalProperties.$formCreate = j;
          var L = V();
          b.component(L.name, L), o.forEach(function(re) {
            B(function() {
              return re(v, b);
            });
          });
        }
      }
    });
  }
  if (rn($), Lr($), St("$cookie", to), St("$localStorage", no), p.use({
    fragment: "fcFragment"
  }), t.install && De.use(t), R(function(v, h) {
    h.mixin({
      props: ["formCreateInject"]
    });
  }), O(Qa), t.inherit) {
    var Q = t.inherit;
    Q.components && I(n, Q.components), Q.parsers && I(e, Q.parsers), Q.directives && I(r, Q.directives), Q.modelFields && I(i, Q.modelFields), Q.providers && I(s, Q.providers), Q.useApps && I(o, Q.useApps), Q.maker && I(f, Q.maker), Q.loadData && I(d, Q.loadData), Q.formulas && I(m, Q.formulas);
  }
  var lt = V();
  return ut(lt, $), Object.defineProperties(lt, {
    fetch: {
      get: function() {
        return $.fetch;
      },
      set: function(h) {
        $.fetch = h;
      }
    }
  }), lt.util = $, lt;
}
var _n = {
  date: "YYYY-MM-DD",
  month: "YYYY-MM",
  week: "YYYY-wo",
  datetime: "YYYY-MM-DD HH:mm:ss",
  timerange: "HH:mm:ss",
  daterange: "YYYY-MM-DD",
  monthrange: "YYYY-MM",
  datetimerange: "YYYY-MM-DD HH:mm:ss",
  year: "YYYY"
}, $n = "datePicker", oo = {
  name: $n,
  maker: function() {
    return ["year", "month", "date", "dates", "week", "datetime", "datetimeRange", "dateRange", "monthRange"].reduce(function(t, n) {
      return t[n] = ae($n, {
        type: n.toLowerCase()
      }), t;
    }, {});
  }(),
  mergeProp: function(n) {
    var e = n.prop.props;
    e.valueFormat || (e.valueFormat = _n[e.type] || _n.date);
  }
}, Dt = "hidden", lo = {
  name: Dt,
  maker: Z({}, Dt, function(t, n) {
    return ae(Dt)("", t, n);
  }),
  render: function() {
    return [];
  }
}, At = "input", uo = {
  name: At,
  maker: function() {
    var t = ["password", "url", "email", "text", "textarea"].reduce(function(n, e) {
      return n[e] = ae(At, {
        type: e
      }), n;
    }, {});
    return t.idate = ae(At, {
      type: "date"
    }), t;
  }(),
  mergeProp: function(n) {
    var e = n.prop.props;
    e && e.autosize && e.autosize.minRows && (e.rows = e.autosize.minRows || 2);
  }
}, Cn = "slider", so = {
  name: Cn,
  maker: {
    sliderRange: ae(Cn, {
      range: !0
    })
  },
  toFormValue: function(n, e) {
    var r = Array.isArray(n), i = e.prop.props, a = i.min || 0, o;
    return i.range === !0 ? o = r ? n : [a, parseFloat(n) || a] : o = r ? parseFloat(n[0]) || a : parseFloat(n), o;
  }
}, Tt = "timePicker", fo = {
  name: Tt,
  maker: {
    time: ae(Tt, function(t) {
      return t.props.isRange = !1;
    }),
    timeRange: ae(Tt, function(t) {
      return t.props.isRange = !0;
    })
  },
  mergeProp: function(n) {
    var e = n.prop.props;
    e.valueFormat || (e.valueFormat = "HH:mm:ss");
  }
}, co = {
  name: "FcRow",
  render: function(n, e) {
    return e.vNode.col({
      props: {
        span: 24
      }
    }, {
      default: function() {
        return [e.vNode.row(e.prop, n)];
      }
    });
  }
}, po = "select", ho = {
  name: po,
  toFormValue: function(n, e) {
    return e.prop.props.multiple && !Array.isArray(n) ? se(n) : n;
  }
}, mo = [oo, lo, uo, so, fo, co, ho], Y = "el", vo = {
  button: Y + "-button",
  icon: Y + "-icon",
  slider: Y + "-slider",
  rate: Y + "-rate",
  upload: "fc-upload",
  cascader: Y + "-cascader",
  popover: Y + "-popover",
  tooltip: Y + "-tooltip",
  colorPicker: Y + "-colorPicker",
  timePicker: Y + "-time-picker",
  timeSelect: Y + "-time-select",
  datePicker: Y + "-date-picker",
  switch: Y + "-switch",
  select: "fc-select",
  checkbox: "fc-checkbox",
  radio: "fc-radio",
  inputNumber: Y + "-input-number",
  number: Y + "-input-number",
  input: Y + "-input",
  formItem: Y + "-form-item",
  form: Y + "-form",
  frame: "fc-frame",
  col: Y + "-col",
  row: Y + "-row",
  tree: "fc-tree",
  autoComplete: Y + "-autocomplete",
  auto: Y + "-autocomplete",
  group: "fc-group",
  array: "fc-group",
  object: "fc-sub-form",
  subForm: "fc-sub-form"
};
function go() {
  return {
    form: {
      inline: !1,
      labelPosition: "right",
      labelWidth: "125px",
      disabled: !1,
      size: void 0
    },
    row: {
      show: !0,
      gutter: 0
    },
    submitBtn: {
      type: "primary",
      loading: !1,
      disabled: !1,
      innerText: "\u63D0\u4EA4",
      show: !0,
      col: void 0,
      click: void 0
    },
    resetBtn: {
      type: "default",
      loading: !1,
      disabled: !1,
      innerText: "\u91CD\u7F6E",
      show: !1,
      col: void 0,
      click: void 0
    }
  };
}
function yo(t) {
  return t.type === "tooltip";
}
function wn(t, n) {
  if (!!H(t, n) && y.String(t[n])) {
    var e;
    t[n] = (e = {}, Z(e, n, t[n]), Z(e, "show", !0), e);
  }
}
function Ee(t) {
  return t === !1;
}
function bo(t, n) {
  H(t, n) && !y.Object(t[n]) && (t[n] = {
    show: !!t[n]
  });
}
function It(t) {
  var n = w({}, t);
  return delete n.children, n;
}
var _o = {
  validate: function() {
    var n = this.form();
    return n ? n.validate() : new Promise(function(e) {
      return e();
    });
  },
  validateField: function(n) {
    var e = this;
    return new Promise(function(r, i) {
      var a = e.form();
      a ? a.validateField(n, function(o, l) {
        l ? i(l) : r(o);
      }) : r();
    });
  },
  clearValidateState: function(n) {
    var e = this.vm.refs[n.wrapRef];
    e && e.clearValidate();
  },
  tidyOptions: function(n) {
    return ["submitBtn", "resetBtn", "row", "info", "wrap", "col", "title"].forEach(function(e) {
      bo(n, e);
    }), n;
  },
  tidyRule: function(n) {
    var e = n.prop;
    return wn(e, "title"), wn(e, "info"), e;
  },
  mergeProp: function(n) {
    var e = this, r = {
      info: {
        trigger: "hover",
        placement: "top-start",
        icon: !0
      },
      title: {},
      col: {
        span: 24
      },
      wrap: {}
    };
    ["info", "wrap", "col", "title"].forEach(function(i) {
      n.prop[i] = ke([e.options[i] || {}, n.prop[i] || {}], r[i]);
    });
  },
  getDefaultOptions: function() {
    return go();
  },
  update: function() {
    var n = this.options.form;
    this.rule = {
      props: w({}, n),
      on: {
        submit: function(r) {
          r.preventDefault();
        }
      },
      class: [n.className, n.class, "form-create", this.$handle.preview ? "is-preview" : ""],
      style: n.style,
      type: "form"
    };
  },
  beforeRender: function() {
    var n = this.key, e = this.ref, r = this.$handle;
    I(this.rule, {
      key: n,
      ref: e
    }), I(this.rule.props, {
      model: r.formData
    });
  },
  render: function(n) {
    var e = this;
    return n.slotLen() && !this.$handle.preview && n.setSlot(void 0, function() {
      return e.makeFormBtn();
    }), this.$r(this.rule, Ee(this.options.row.show) ? n.getSlots() : [this.makeRow(n)]);
  },
  makeWrap: function(n, e) {
    var r = this, i = n.prop, a = "".concat(this.key).concat(n.key), o = i.col, l = this.isTitle(i) && i.wrap.title !== !1, u = !o.labelWidth && !l ? 0 : o.labelWidth, s = this.rule.props, f = s.inline, c = s.col;
    delete i.wrap.title;
    var d = Ee(i.wrap.show) ? e : this.$r(ke([i.wrap, {
      props: w(w({
        labelWidth: u === void 0 ? u : cr(u),
        label: l ? i.title.title : void 0
      }, It(i.wrap || {})), {}, {
        prop: n.id,
        rules: n.injectValidate()
      }),
      class: this.$render.mergeClass(i.className, "fc-form-item"),
      key: "".concat(a, "fi"),
      ref: n.wrapRef,
      type: "formItem"
    }]), w({
      default: function() {
        return e;
      }
    }, l ? {
      label: function() {
        return r.makeInfo(i, a, n);
      }
    } : {}));
    return f === !0 || Ee(c) || Ee(o.show) ? d : this.makeCol(i, a, [d]);
  },
  isTitle: function(n) {
    if (this.options.form.title === !1)
      return !1;
    var e = n.title;
    return !(!e.title && !e.native || Ee(e.show));
  },
  makeInfo: function(n, e, r) {
    var i = this, a = w({}, n.title), o = w({}, n.info), l = yo(o), u = this.options.form, s = this.getSlot("title"), f = [s ? s({
      title: r.refRule.__$title.value,
      rule: r.rule,
      options: this.options
    }) : r.refRule.__$title.value + (u.labelSuffix || u["label-suffix"] || "")];
    if (!Ee(o.show) && (o.info || o.native) && !Ee(o.icon)) {
      var c = {
        type: o.type || "popover",
        props: It(o),
        key: "".concat(e, "pop")
      };
      delete c.props.icon, delete c.props.show, delete c.props.info, delete c.props.align, delete c.props.native;
      var d = "content";
      o.info && !H(c.props, d) && (c.props[d] = r.refRule.__$info.value), f[o.align !== "left" ? "unshift" : "push"](this.$r(ke([o, c]), Z({}, a.slot || (l ? "default" : "reference"), function() {
        return i.$r({
          type: "ElIcon",
          style: "top:2px",
          key: "".concat(e, "i")
        }, {
          default: function() {
            return i.$r({
              type: o.icon === !0 ? "icon-warning" : o.icon
            });
          }
        }, !0);
      })));
    }
    var p = ke([a, {
      props: It(a),
      key: "".concat(e, "tit"),
      class: "fc-form-title",
      type: a.type || "span"
    }]);
    return delete p.props.show, delete p.props.title, delete p.props.native, this.$r(p, f);
  },
  makeCol: function(n, e, r) {
    var i = n.col;
    return this.$r({
      class: this.$render.mergeClass(i.class, "fc-form-col"),
      type: "col",
      props: i || {
        span: 24
      },
      key: "".concat(e, "col")
    }, r);
  },
  makeRow: function(n) {
    var e = this.options.row || {};
    return this.$r({
      type: "row",
      props: e,
      class: this.$render.mergeClass(e.class, "fc-form-row"),
      key: "".concat(this.key, "row")
    }, n);
  },
  makeFormBtn: function() {
    var n = [];
    if (Ee(this.options.submitBtn.show) || n.push(this.makeSubmitBtn()), Ee(this.options.resetBtn.show) || n.push(this.makeResetBtn()), !!n.length) {
      var e = this.$r({
        type: "formItem",
        class: "fc-form-item",
        key: "".concat(this.key, "fb")
      }, n);
      return this.rule.props.inline === !0 ? e : this.$r({
        type: "col",
        class: "fc-form-col fc-form-footer",
        props: {
          span: 24
        },
        key: "".concat(this.key, "fc")
      }, [e]);
    }
  },
  makeResetBtn: function() {
    var n = this, e = w({}, this.options.resetBtn), r = e.innerText;
    return delete e.innerText, delete e.click, delete e.col, delete e.show, this.$r({
      type: "button",
      props: e,
      class: "fc-reset-btn",
      style: {
        width: e.width
      },
      on: {
        click: function() {
          var a = n.$handle.api;
          n.options.resetBtn.click ? n.options.resetBtn.click(a) : a.resetFields();
        }
      },
      key: "".concat(this.key, "b2")
    }, [r]);
  },
  makeSubmitBtn: function() {
    var n = this, e = w({}, this.options.submitBtn), r = e.innerText;
    return delete e.innerText, delete e.click, delete e.col, delete e.show, this.$r({
      type: "button",
      props: e,
      class: "fc-submit-btn",
      style: {
        width: e.width
      },
      on: {
        click: function() {
          var a = n.$handle.api;
          n.options.submitBtn.click ? n.options.submitBtn.click(a) : a.submit().catch(function() {
          });
        }
      },
      key: "".concat(this.key, "b1")
    }, [r]);
  }
}, Ge = {};
$o(Ge);
Co(Ge);
wo(Ge);
Fo(Ge);
So(Ge);
function $o(t) {
  ["group", "tree", "switch", "upload", "autoComplete", "checkbox", "cascader", "colorPicker", "datePicker", "frame", "inputNumber", "radio", "rate"].forEach(function(n) {
    t[n] = ae(n);
  }), t.auto = t.autoComplete, t.number = t.inputNumber, t.color = t.colorPicker;
}
function Co(t) {
  var n = "select", e = "multiple";
  t.selectMultiple = ae(n, Z({}, e, !0)), t.selectOne = ae(n, Z({}, e, !1));
}
function wo(t) {
  var n = "tree", e = {
    treeSelected: "selected",
    treeChecked: "checked"
  };
  Object.keys(e).reduce(function(r, i) {
    return r[i] = ae(n, {
      type: e[i]
    }), r;
  }, t);
}
function Fo(t) {
  var n = "upload", e = {
    image: ["image", 0],
    file: ["file", 0],
    uploadFileOne: ["file", 1],
    uploadImageOne: ["image", 1]
  };
  Object.keys(e).reduce(function(r, i) {
    return r[i] = ae(n, function(a) {
      return a.props({
        uploadType: e[i][0],
        maxLength: e[i][1]
      });
    }), r;
  }, t), t.uploadImage = t.image, t.uploadFile = t.file;
}
function So(t) {
  var n = {
    frameInputs: ["input", 0],
    frameFiles: ["file", 0],
    frameImages: ["image", 0],
    frameInputOne: ["input", 1],
    frameFileOne: ["file", 1],
    frameImageOne: ["image", 1]
  };
  return Object.keys(n).reduce(function(e, r) {
    return e[r] = ae("frame", function(i) {
      return i.props({
        type: n[r][0],
        maxLength: n[r][1]
      });
    }), e;
  }, t), t.frameInput = t.frameInputs, t.frameFile = t.frameFiles, t.frameImage = t.frameImages, t;
}
var Eo = ".form-create .form-create .el-form-item{margin-bottom:22px}.form-create{width:100%}.form-create .fc-none,.form-create.is-preview .el-form-item.is-required>.el-form-item__label-wrap>.el-form-item__label:before,.form-create.is-preview .el-form-item.is-required>.el-form-item__label:before,.form-create.is-preview .fc-clock{display:none!important}.fc-wrap-right .el-form-item__label{justify-content:flex-end}.fc-wrap-left .el-form-item__label{justify-content:flex-start}.fc-wrap-top.el-form-item{display:block}.fc-wrap-top.el-form-item .el-form-item__label{display:block;height:auto;line-height:22px;margin-bottom:8px;text-align:left}.el-form--large .fc-wrap-top.el-form-item .el-form-item__label{line-height:22px;margin-bottom:12px}.el-form--default .fc-wrap-top.el-form-item .el-form-item__label{line-height:22px;margin-bottom:8px}.el-form--small .fc-wrap-top.el-form-item .el-form-item__label{line-height:20px;margin-bottom:4px}.fc-form-footer{margin-top:12px}";
$t(Eo);
function Fn(t, n) {
  return y.Boolean(t) ? t = {
    show: t
  } : !y.Undef(t) && !y.Object(t) && (t = {
    show: n
  }), t;
}
function Oo(t, n) {
  return {
    formEl: function() {
      return n.$manager.form();
    },
    wrapEl: function(r) {
      var i = n.getFieldCtx(r);
      if (!!i)
        return n.vm.refs[i.wrapRef];
    },
    validate: function(r) {
      return new Promise(function(i, a) {
        var o = t.children, l = [n.$manager.validate()];
        o.forEach(function(u) {
          l.push(u.validate());
        }), Promise.all(l).then(function() {
          i(!0), r && r(!0);
        }).catch(function(u) {
          a(u), r && r(u), n.vm.emit("validate-fail", u, {
            api: t
          });
        });
      });
    },
    validateField: function(r, i) {
      return new Promise(function(a, o) {
        var l = n.getFieldCtx(r);
        if (!!l) {
          var u = n.subForm[l.id], s = [n.$manager.validateField(l.id)];
          se(u).forEach(function(f) {
            s.push(f.validate());
          }), Promise.all(s).then(function() {
            a(null), i && i(null);
          }).catch(function(f) {
            o(f), i && i(f), n.vm.emit("validate-field-fail", f, {
              field: r,
              api: t
            });
          });
        }
      });
    },
    clearValidateState: function(r) {
      var i = this, a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
      t.helper.tidyFields(r).forEach(function(o) {
        a && i.clearSubValidateState(o), n.getCtxs(o).forEach(function(l) {
          n.$manager.clearValidateState(l);
        });
      });
    },
    clearSubValidateState: function(r) {
      t.helper.tidyFields(r).forEach(function(i) {
        n.getCtxs(i).forEach(function(a) {
          var o = n.subForm[a.id];
          !o || (Array.isArray(o) ? o.forEach(function(l) {
            l.clearValidateState();
          }) : o && o.clearValidateState());
        });
      });
    },
    btn: {
      loading: function() {
        var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
        t.submitBtnProps({
          loading: !!r
        });
      },
      disabled: function() {
        var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
        t.submitBtnProps({
          disabled: !!r
        });
      },
      show: function() {
        var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
        t.submitBtnProps({
          show: !!r
        });
      }
    },
    resetBtn: {
      loading: function() {
        var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
        t.resetBtnProps({
          loading: !!r
        });
      },
      disabled: function() {
        var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
        t.resetBtnProps({
          disabled: !!r
        });
      },
      show: function() {
        var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
        t.resetBtnProps({
          show: !!r
        });
      }
    },
    submitBtnProps: function() {
      var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, i = Fn(n.options.submitBtn, !0);
      I(i, r), n.options.submitBtn = i, t.refreshOptions();
    },
    resetBtnProps: function() {
      var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, i = Fn(n.options.resetBtn, !1);
      I(i, r), n.options.resetBtn = i, t.refreshOptions();
    },
    submit: function(r, i) {
      return new Promise(function(a, o) {
        t.validate().then(function() {
          var l = t.formData();
          y.Function(r) && B(function() {
            return r(l, t);
          }), y.Function(n.options.onSubmit) && B(function() {
            return n.options.onSubmit(l, t);
          }), n.vm.emit("submit", l, t), a(l);
        }).catch(function() {
          for (var l = arguments.length, u = new Array(l), s = 0; s < l; s++)
            u[s] = arguments[s];
          y.Function(i) && B(function() {
            return i.apply(void 0, [t].concat(u));
          }), o.apply(void 0, u);
        });
      });
    }
  };
}
var Ht = {
  name: "required",
  load: function(n, e, r) {
    var i = Vo(n.getValue());
    if (i.required === !1)
      n.clearProp(), r.clearValidateState([e.field]);
    else {
      var a = w({
        required: !0,
        validator: function(u, s, f) {
          y.empty(s) ? f(a.message) : f();
        }
      }, i);
      if (!a.message)
        a.message = e.__fc__.refRule.__$title.value + (r.getLocale() === "en" ? " is required" : "\u4E0D\u80FD\u4E3A\u7A7A");
      else {
        var o = a.message.match(/^\{\{\s*\$t\.(.+)\s*\}\}$/);
        o && (a.message = r.t(o[1], {
          title: e.__fc__.refRule.__$title.value
        }));
      }
      n.getProp().validate = [a];
    }
    r.sync(e);
  },
  watch: function() {
    Ht.load.apply(Ht, arguments);
  }
};
function Vo(t) {
  return y.Boolean(t) ? {
    required: t
  } : y.String(t) ? {
    message: t
  } : y.Undef(t) ? {
    required: !1
  } : y.Function(t) ? {
    validator: t
  } : y.Object(t) ? t : {};
}
function xo(t) {
  t.componentAlias(vo), fa.forEach(function(n) {
    t.component(n.name, n);
  }), t.register(Ht), mo.forEach(function(n) {
    t.parser(n);
  }), Object.keys(Ge).forEach(function(n) {
    t.maker[n] = Ge[n];
  }), typeof window < "u" && window.ElementPlus && t.useApp(function(n, e) {
    e.use(window.ElementPlus);
  });
}
function Ro() {
  return mr({
    ui: "element-ui",
    version: "3.2.14",
    manager: _o,
    extendApi: Oo,
    install: xo,
    attrs: {
      normal: ["col", "wrap"],
      array: ["className"],
      key: ["title", "info"]
    }
  });
}
var G = Ro();
typeof window < "u" && (window.formCreate = G);
G.maker;
function We(t, n, e) {
  t[n] = e;
}
const me = {
  type(t, n) {
    return Object.prototype.toString.call(t) === "[object " + n + "]";
  },
  Undef(t) {
    return t == null;
  },
  Element(t) {
    return typeof t == "object" && t !== null && t.nodeType === 1 && !me.Object(t);
  },
  trueArray(t) {
    return Array.isArray(t) && t.length > 0;
  },
  Function(t) {
    const n = this.getType(t);
    return n === "Function" || n === "AsyncFunction";
  },
  getType(t) {
    const n = Object.prototype.toString.call(t);
    return /^\[object (.*)\]$/.exec(n)[1];
  },
  empty(t) {
    return t == null || Array.isArray(t) && Array.isArray(t) && !t.length ? !0 : typeof t == "string" && !t;
  }
};
["Date", "Object", "String", "Boolean", "Array", "Number"].forEach((t) => {
  me[t] = function(n) {
    return me.type(n, t);
  };
});
function vr(t, n) {
  return {}.hasOwnProperty.call(t, n);
}
function gr(t, n = {}, e) {
  let r = !1;
  for (let i in n)
    if (Object.prototype.hasOwnProperty.call(n, i)) {
      let a = n[i];
      if ((r = Array.isArray(a)) || me.Object(a)) {
        let o = t[i] === void 0;
        if (r)
          r = !1, o && We(t, i, []);
        else if (a._clone && e !== void 0)
          if (e)
            a = a.getRule(), o && We(t, i, {});
          else {
            We(t, i, a._clone());
            continue;
          }
        else
          o && We(t, i, {});
        t[i] = gr(t[i], a, e);
      } else
        We(t, i, a), me.Undef(a) || (me.Undef(a.__json) || (t[i].__json = a.__json), me.Undef(a.__origin) || (t[i].__origin = a.__origin));
    }
  return e !== void 0 && Array.isArray(t) ? t.filter((i) => !i || !i.__ctrl) : t;
}
function Re(t) {
  return gr({}, { value: t }).value;
}
function Do(t, n, e) {
  return `[form-create ${t}]: ${n}` + (e ? `

rule: ` + JSON.stringify(e.getRule ? e.getRule() : e) : "");
}
function Ao(t, n) {
  console.error(Do("err", t, n));
}
const Sn = "[[FORM-CREATE-PREFIX-", En = "-FORM-CREATE-SUFFIX]]", On = "$FN:", Vn = "$FNX:", xn = "$GLOBAL:", st = "function";
function Rn(t) {
  return new Function("return " + t)();
}
function Dn(t, n) {
  if (t && me.String(t) && t.length > 4) {
    let e = t.trim(), r = !1;
    try {
      if (e.indexOf(En) > 0 && e.indexOf(Sn) === 0)
        e = e.replace(En, "").replace(Sn, ""), r = !0;
      else if (e.indexOf(On) === 0)
        e = e.replace(On, ""), r = !0;
      else if (e.indexOf(xn) === 0) {
        const a = e.replace(xn, "");
        return e = function(...o) {
          const l = o[0].api.getGlobalEvent(a);
          if (l)
            return l.call(this, ...o);
        }, e.__json = t, e.__inject = !0, e;
      } else {
        if (e.indexOf(Vn) === 0)
          return e = Rn("function($inject){" + e.replace(Vn, "") + "}"), e.__json = t, e.__inject = !0, e;
        !n && e.indexOf(st) === 0 && e !== st && (r = !0);
      }
      if (!r)
        return t;
      const i = Rn(e.indexOf(st) === -1 && e.indexOf("(") !== 0 ? st + " " + e : e);
      return i.__json = t, i;
    } catch (i) {
      Ao(`\u89E3\u6790\u5931\u8D25:${e}

err: ${i}`);
      return;
    }
  }
  return t;
}
const To = q({
  name: "DataTable",
  emits: ["sortChange", "handleClick"],
  props: {
    column: {
      type: Array,
      default: () => []
    },
    globalDataKey: [String, Object],
    fetch: Object,
    data: {
      type: Array,
      default: () => []
    },
    button: Object,
    index: Boolean,
    selection: Boolean,
    page: Object,
    formCreateInject: Object
  },
  data() {
    return {
      total: 0,
      loading: !1,
      list: [],
      currentPage: 1,
      id: 1,
      order: "",
      orderBy: ""
    };
  },
  watch: {
    globalDataKey() {
      this.initPage();
    },
    fetch() {
      this.globalDataKey || this.initPage();
    },
    data() {
      !this.globalDataKey && !this.fetch && this.initPage();
    },
    selection() {
      this.id++;
    },
    index() {
      this.id++;
    },
    page: {
      handler() {
        this.initPage(), this.id++;
      },
      deep: !0
    },
    button: {
      handler() {
        this.id++;
      },
      deep: !0
    }
  },
  computed: {
    filterList() {
      let t = this.list || [];
      const n = [];
      return this.column.forEach((e) => {
        e.prop && Array.isArray(e.filter) && e.filter.length > 0 && n.push((r) => e.filter.indexOf(r[e.prop]) > -1);
      }), n.forEach((e) => {
        t = t.filter(e);
      }), t;
    }
  },
  render() {
    return Bn(fe("div", {
      class: "_fc-data-table"
    }, [
      fe(A("el-table"), {
        data: this.filterList,
        ...this.$attrs,
        key: this.id,
        ref: "table",
        onSortChange: (t) => {
          this.$emit("sortChange", t), t.order ? (this.orderBy = t.order === "descending" ? "DESC" : "ASC", this.order = t.prop) : (this.orderBy = "", this.order = ""), this.initPage();
        }
      }, () => {
        const t = this.column.filter((e) => e.hidden !== !0).map((e) => this.makeColumn(e));
        this.selection && t.unshift(fe(A("el-table-column"), {
          type: "selection",
          width: "50px"
        }));
        const n = this.makeButtonCol();
        return n && t.push(n), this.index && t.unshift(fe(A("el-table-column"), {
          type: "index",
          width: "50px"
        })), t;
      }),
      this.makePage()
    ]), [
      [Ln("loading"), this.loading]
    ]);
  },
  methods: {
    getEl() {
      return this.$refs.table;
    },
    deepGet(t, n, e) {
      n = (n || "").split(".");
      let r = 0, i = n.length;
      for (; t != null && r < i; )
        t = t[n[r++]];
      return r && r === i && t !== void 0 ? t : e;
    },
    initPage() {
      this.loading = !1, this.page && this.page.open ? (this.currentPage = 1, this.nextList()) : this.globalDataKey || this.fetch ? this.fetchData().then(({ list: t }) => {
        this.list = t;
      }) : this.list = this.data;
    },
    btnProps(t, n) {
      const e = t.prop || [], r = {
        type: t.type,
        size: t.size,
        round: e.indexOf("round") > -1,
        link: e.indexOf("link") > -1,
        plain: e.indexOf("plain") > -1,
        disabled: e.indexOf("disabled") > -1,
        onClick: (a) => {
          a.stopPropagation();
          const o = Dn(t.click);
          try {
            o && o(n, this.formCreateInject.api);
          } catch (l) {
            console.error(l);
          }
          this.$emit("handleClick", { name: t.name, scope: n, column: n.row });
        }
      }, i = Dn(t.handle);
      try {
        const a = i && i(r, n, this.formCreateInject.api);
        typeof a == "boolean" && (r.disabled = a);
      } catch (a) {
        console.error(a);
      }
      return r;
    },
    getLimit() {
      return this.page.props && this.page.props.pageSize || 20;
    },
    nextList() {
      if (this.globalDataKey || this.fetch)
        this.fetchData(!0).then(({ list: t, total: n }) => {
          this.list = t, this.total = n;
        });
      else {
        const t = this.data, n = this.getLimit(), e = this.currentPage * n;
        this.list = t.slice(e - n, e), this.total = t.length;
      }
    },
    fetchData(t) {
      return new Promise((n) => {
        let e = this.fetch;
        if (this.globalDataKey) {
          const r = typeof this.globalDataKey == "string" ? this.globalDataKey : this.globalDataKey.key;
          e = this.formCreateInject.api.options.globalData[r];
        }
        if (e)
          if (e.type === "fetch" || !this.globalDataKey) {
            e = { ...e };
            let r = {};
            if (t) {
              const a = this.page.props && this.page.props.pageSize || 20, o = this.page.pageField || "page", l = this.page.pageSizeField || "limit";
              r = {
                [o]: this.currentPage,
                [l]: a
              };
            }
            if (this.order) {
              const a = this.page.orderField || "order", o = this.page.orderByField || "orderBy";
              r[a] = this.order, r[o] = this.orderBy;
            }
            const i = Object.keys(r).map((a) => encodeURIComponent(a) + "=" + encodeURIComponent(r[a]), "").join("&");
            i && (e.action += (e.action.indexOf("?") !== -1 ? "&" : "?") + i), this.loading = !0, this.formCreateInject.api.fetch(e).then((a) => {
              this.loading = !1;
              const o = this.page.totalField, l = this.page.dataField, u = l ? this.deepGet(a, l, []) : a;
              let s = o ? this.deepGet(a, o) : 0;
              s || (s = u.length || 0), n({ list: u, total: s });
            }).catch((a) => {
              console.error(a), this.loading = !1;
            });
          } else {
            let r = e.data || [], i = e.data.length;
            if (t) {
              const a = this.getLimit(), o = this.currentPage * a;
              r = r.slice(o - a, o), i = r.length;
            }
            n({ list: r, total: i });
          }
        else
          n({ list: [], total: 0 });
      });
    },
    changePage(t) {
      this.currentPage = t, this.nextList();
    },
    makePage() {
      if (this.page && this.page.open === !0)
        return fe(A("el-pagination"), {
          layout: "prev, pager, next",
          total: this.total,
          currentPage: this.currentPage,
          "onUpdate:currentPage": (t) => {
            this.changePage(t);
          },
          class: this.page.position || "right",
          ...this.page.props || {},
          pageSize: this.page.props && this.page.props.pageSize || 20
        });
    },
    makeButtonCol() {
      if (this.button && this.button.open === !0 && this.button.column)
        return fe(A("el-table-column"), {
          label: this.button.label || "\u64CD\u4F5C",
          fixed: this.button.fixed === void 0 ? "right" : this.button.fixed,
          width: this.button.width || "100px"
        }, {
          default: (t) => this.button.column.filter((n) => n.hidden !== !0).map((n) => fe(A("el-button"), this.btnProps(n, t), () => [n.name]))
        });
    },
    makeColumn(t) {
      return fe(A("el-table-column"), {
        label: t.label,
        prop: t.prop,
        width: t.width,
        align: t.align,
        className: t.className,
        fixed: t.fixed,
        sortable: t.sortable
      }, {
        default: !t.format || t.format === "default" ? void 0 : (n) => this.makeTd(t, n)
      });
    },
    makeTd(t, n) {
      return t.format === "custom" && t.render ? t.render(n, fe, A, this.formCreateInject.api) : t.format === "tag" ? fe(A("el-tag"), { disableTransitions: !0 }, () => [this.deepGet(n.row, t.prop, "")]) : t.format === "image" ? fe("div", {
        class: "_fc-data-table-img-list"
      }, (() => {
        let e = this.deepGet(n.row, t.prop, "");
        return e = (Array.isArray(e) ? e : [e]).filter((r) => !!r), e.map((r, i) => fe(A("el-image"), {
          src: r,
          previewSrcList: e,
          previewTeleported: !0,
          initialIndex: i,
          fit: "cover"
        }));
      })()) : "" + this.deepGet(n.row, t.prop, "");
    }
  },
  created() {
    this.initPage(), this.$watch(() => this.data && this.data.length, () => {
      !this.globalDataKey && !this.fetch && this.initPage();
    });
  }
});
const ge = (t, n) => {
  const e = t.__vccOpts || t;
  for (const [r, i] of n)
    e[r] = i;
  return e;
}, Io = {
  name: "FcTable",
  props: {
    label: String,
    width: [Number, String],
    border: {
      type: Boolean,
      default: !0
    },
    borderWidth: String,
    borderColor: String,
    rule: {
      type: Object,
      default: () => ({ row: 1, col: 1 })
    }
  },
  watch: {
    rule: {
      handler() {
        this.initRule(), this.loadRule(), this.tdStyle = this.rule.style || {}, this.tdClass = this.rule.class || {};
      },
      immediate: !0,
      deep: !0
    }
  },
  data() {
    return {
      tdStyle: {},
      tdClass: {},
      lattice: {}
    };
  },
  computed: {
    tableColor() {
      const t = {};
      return this.border === !1 ? t.border = "0 none" : (this.borderColor && (t.borderColor = this.borderColor), this.borderWidth && (t.borderWidth = this.borderWidth)), t;
    }
  },
  methods: {
    initRule() {
      const t = this.rule;
      t.style || (t.style = {}), t.layout || (t.layout = []), t.row || (t.row = 1), t.col || (t.col = 1);
    },
    loadRule() {
      const t = [], n = this.rule || { row: 1, col: 1 };
      for (let r = 0; r < n.row; r++) {
        const i = [];
        t.push(i);
        for (let a = 0; a < n.col; a++)
          i.push({ rowspan: 1, colspan: 1, slot: [], show: !0 });
      }
      [...n.layout || []].forEach((r, i) => {
        if ((!r.row || r.row <= 0) && (!r.col || r.col <= 0) || !t[r.top] || !t[r.top][r.left] || !t[r.top][r.left].show) {
          n.layout.splice(i, 1);
          return;
        }
        const a = t[r.top][r.left];
        a.layout = r;
        let o = 1, l = 1;
        if (r.col && (o = r.col + r.left > n.col ? n.col - r.left : r.col, a.colspan = o), r.row && (l = r.row + r.top > n.row ? n.row - r.top : r.row, a.rowspan = l), l && o)
          for (let u = 0; u < l; u++) {
            const s = t[r.top + u];
            if (s)
              for (let f = 0; f < o; f++)
                !f && !u || (s[r.left + f] && (s[r.left + f].show = !1), a.slot.push(`${r.top + u}:${r.left + f}`));
          }
      });
      const e = (r) => !!(!r || r.layout || !r.show);
      t.forEach((r, i) => {
        r.forEach((a, o) => {
          let l = !1, u = !1;
          if (a.layout) {
            const s = a.layout.col || 1, f = a.layout.row || 1;
            for (let c = 0; c < s; c++)
              if (!t[i + f] || e(t[i + f][o + c])) {
                u = !0;
                continue;
              }
            for (let c = 0; c < f; c++)
              if (!t[i + c] || e(t[i + c][o + s])) {
                l = !0;
                continue;
              }
          } else
            l = e(r[o + 1]), u = t[i + 1] ? e(t[i + 1][o]) : !0;
          a.right = l, a.bottom = u;
        });
      }), this.lattice = t;
    }
  }
}, jo = { class: "_fc-table" };
function Po(t, n, e, r, i, a) {
  const o = A("el-col");
  return E(), W(o, { span: 24 }, {
    default: U(() => [
      ne("div", jo, [
        ne("table", {
          border: "1",
          cellspacing: "0",
          cellpadding: "0",
          style: Jr(a.tableColor)
        }, [
          (E(!0), k(we, null, Ke(e.rule.row, (l, u) => (E(), k("tr", { key: u }, [
            (E(!0), k(we, null, Ke(e.rule.col, (s, f) => (E(), k(we, {
              key: `${u}${f}`
            }, [
              i.lattice[u][f].show ? (E(), k("td", ee({
                key: 0,
                ref_for: !0
              }, i.lattice[u][f] ? { colspan: i.lattice[u][f].colspan, rowspan: i.lattice[u][f].rowspan } : {}, {
                valign: "top",
                class: i.tdClass && i.tdClass[`${u}:${f}`] || "",
                style: [a.tableColor, i.tdStyle && i.tdStyle[`${u}:${f}`] || {}]
              }), [
                mt(t.$slots, `${u}:${f}`),
                (E(!0), k(we, null, Ke(i.lattice[u][f].slot, (c) => mt(t.$slots, `${c}`)), 256))
              ], 16)) : _e("", !0)
            ], 64))), 128))
          ]))), 128))
        ], 4)
      ])
    ]),
    _: 3
  });
}
const ko = /* @__PURE__ */ ge(Io, [["render", Po]]), Mo = q({
  name: "FcValue",
  props: ["modelValue"],
  watch: {
    modelValue(t) {
      this.$emit("change", t);
    }
  }
}), No = { class: "_fc-value" };
function Bo(t, n, e, r, i, a) {
  return E(), k("div", No, Pe(t.modelValue), 1);
}
const Lo = /* @__PURE__ */ ge(Mo, [["render", Bo]]), Uo = q({
  name: "FcSlot",
  inheritAttrs: !1,
  inject: ["parentFC"],
  props: {
    name: String,
    formCreateInject: Object
  },
  computed: {
    slotName() {
      return this.name || "block_default";
    },
    slotArg() {
      const { rule: t, preview: n, api: e } = this.formCreateInject, r = t.__fc__.prop;
      return {
        rule: t,
        prop: r,
        preview: n,
        api: e,
        model: r.model || {}
      };
    }
  },
  render() {
    const t = this.getSlot();
    return _(we, {}, t ? [t(this.slotArg)] : []);
  },
  methods: {
    getSlot() {
      const t = (n) => {
        if (n) {
          let e = n.slots[this.slotName];
          return e || t(n.setupState.parent);
        }
      };
      return t(this.parentFC);
    }
  }
}), zo = q({
  name: "FcJson",
  inheritAttrs: !1,
  props: {
    rule: [Array, String, Object],
    type: String,
    disabled: Boolean,
    expand: Number,
    button: {
      type: Boolean,
      default: !0
    },
    max: {
      type: Number,
      default: 0
    },
    min: {
      type: Number,
      default: 0
    },
    sortBtn: {
      type: Boolean,
      default: !0
    },
    modelValue: [Object, Array],
    formCreateInject: Object
  },
  data() {
    return {
      fcSubForm: vt(this.formCreateInject.form.component("fcSubForm")),
      fcGroup: vt(this.formCreateInject.form.component("fcGroup")),
      uni: 0,
      formRule: [],
      formOptions: {
        submitBtn: !1,
        resetBtn: !1
      }
    };
  },
  watch: {
    rule() {
      this.uni++, this.loadRule();
    },
    type() {
      this.loadRule();
    }
  },
  render() {
    var t, n;
    if (this.rule)
      return this.type === "object" ? _(this.fcSubForm, {
        key: 2,
        ...this.$attrs,
        modelValue: this.modelValue,
        "onUpdate:modelValue": (e) => {
          this.$emit("update:modelValue", e);
        },
        disabled: this.disabled,
        formCreateInject: this.formCreateInject,
        rule: this.formRule,
        options: this.formOptions
      }) : this.type === "array" ? _(this.fcGroup, {
        key: 3,
        ...this.$attrs,
        modelValue: this.modelValue,
        "onUpdate:modelValue": (e) => {
          this.$emit("update:modelValue", e);
        },
        sortBtn: this.sortBtn,
        min: this.min,
        max: this.max,
        expand: this.expand,
        button: this.button,
        disabled: this.disabled,
        formCreateInject: this.formCreateInject,
        rule: this.formRule,
        options: this.formOptions
      }) : _(we, {
        key: this.uni
      }, [(n = (t = this.$slots).default) == null ? void 0 : n.call(t)]);
  },
  methods: {
    loadRule() {
      let t = Re(this.rule);
      typeof t == "string" && (t = this.formCreateInject.form.parseJson(t)), Array.isArray(t) ? this.formRule = t : typeof t == "object" && (this.formRule = t.rule || [], this.formOptions = {
        submitBtn: !1,
        resetBtn: !1,
        ...t.options || {}
      }), t != null ? ["array", "object"].indexOf(this.type) === -1 && (this.formCreateInject.rule.children = [
        {
          type: "template",
          _fc_drag_skip: !0,
          children: this.formRule
        }
      ]) : this.formCreateInject.rule.children = [];
    }
  },
  created() {
    this.rule && this.loadRule();
  }
});
const yr = (t) => {
  const n = [];
  return t.forEach((e) => {
    e.field && n.push(e.field), e.children && n.push(...yr(e.children));
  }), n;
}, Ho = q({
  name: "StepForm",
  props: {
    stepsProps: Object,
    modelValue: Object,
    formCreateInject: Object,
    autoValidate: Boolean,
    steps: {
      type: Array,
      required: !0,
      default: () => []
    },
    options: {
      type: Object,
      default: () => te({
        submitBtn: !1,
        resetBtn: !1
      })
    }
  },
  emits: ["update:modelValue", "change", "itemMounted", "submit", "next"],
  data() {
    return {
      active: 0,
      cacheRule: [],
      cacheValue: {},
      subApi: {},
      Form: ce(this.formCreateInject.form.$form())
    };
  },
  watch: {
    active() {
      this.init();
    },
    modelValue(t) {
      this.setValue(t);
    }
  },
  methods: {
    init() {
      this.steps.forEach((t, n) => {
        this.cacheRule[n] = {
          type: "FcRow",
          native: !0,
          display: n === this.active,
          children: t.rule
        };
      });
    },
    onPrev() {
      this.active--;
    },
    validate() {
      return new Promise((t, n) => {
        const e = yr(this.cacheRule[this.active].children);
        e.length > 0 ? Promise.all(e.map((r) => this.subApi.validateField(r))).then(() => {
          t();
        }).catch((r) => {
          n(r);
        }) : t();
      });
    },
    onNext() {
      this.autoValidate ? this.validate().then(() => {
        this.active++;
      }).catch((t) => {
      }) : this.active++, this.$emit("next", { active: this.active, api: this.subApi });
    },
    submit() {
      const t = () => {
        this.$emit("submit", this.subApi.formData(), this.subApi);
      };
      this.autoValidate ? this.validate().then(() => {
        t();
      }).catch((n) => {
      }) : t();
    },
    addSubApi(t) {
      this.subApi = t, this.$emit("itemMounted", t);
    },
    formData(t) {
      this.cacheValue = JSON.stringify(t), this.$emit("update:modelValue", t), this.$emit("change", t);
    },
    setValue(t) {
      const n = JSON.stringify(t);
      this.cacheValue !== n && (this.cacheValue = n, this.subApi.coverValue(t || {}));
    }
  },
  created() {
    this.init();
  }
}), qo = { class: "_fc-step-form" };
function Go(t, n, e, r, i, a) {
  const o = A("el-step"), l = A("el-steps"), u = A("el-button"), s = A("el-col"), f = A("el-row");
  return E(), k("div", qo, [
    _(l, ee({ active: t.active }, t.stepsProps), {
      default: U(() => [
        (E(!0), k(we, null, Ke(t.steps, (c) => (E(), W(o, ee({ ref_for: !0 }, c.props), null, 16))), 256))
      ]),
      _: 1
    }, 16, ["active"]),
    (E(), W(Qe(t.Form), {
      option: t.options,
      rule: t.cacheRule,
      extendOption: !0,
      modelValue: t.modelValue,
      "onUpdate:api": t.addSubApi,
      onEmitEvent: t.$emit,
      "onUpdate:modelValue": t.formData
    }, null, 40, ["option", "rule", "modelValue", "onUpdate:api", "onEmitEvent", "onUpdate:modelValue"])),
    _(f, null, {
      default: U(() => [
        _(s, {
          span: 24,
          style: { display: "flex", "justify-content": "flex-end", "margin-top": "15px" }
        }, {
          default: U(() => [
            t.active > 0 ? (E(), W(u, {
              key: 0,
              onClick: t.onPrev
            }, {
              default: U(() => n[0] || (n[0] = [
                de("\u4E0A\u4E00\u6B65")
              ])),
              _: 1
            }, 8, ["onClick"])) : _e("", !0),
            t.active < t.cacheRule.length - 1 ? (E(), W(u, {
              key: 1,
              type: "primary",
              onClick: t.onNext
            }, {
              default: U(() => n[1] || (n[1] = [
                de("\u4E0B\u4E00\u6B65")
              ])),
              _: 1
            }, 8, ["onClick"])) : _e("", !0),
            t.active === t.cacheRule.length - 1 ? (E(), W(u, {
              key: 2,
              class: "fc-clock",
              type: "primary",
              onClick: t.submit
            }, {
              default: U(() => n[2] || (n[2] = [
                de("\u63D0\u4EA4 ")
              ])),
              _: 1
            }, 8, ["onClick"])) : _e("", !0)
          ]),
          _: 1
        })
      ]),
      _: 1
    })
  ]);
}
const Jo = /* @__PURE__ */ ge(Ho, [["render", Go]]);
const Yo = q({
  name: "fcInlineForm"
}), Wo = { class: "_fc-line-form" };
function Ko(t, n, e, r, i, a) {
  return E(), k("div", Wo, [
    mt(t.$slots, "default")
  ]);
}
const Xo = /* @__PURE__ */ ge(Yo, [["render", Ko]]);
const Qo = {
  name: "NestedTableForm",
  emits: ["change", "add", "delete", "update:modelValue"],
  props: {
    formCreateInject: Object,
    modelValue: {
      type: Array,
      default: () => []
    },
    nested: Array,
    nestedField: String,
    columns: {
      type: Array,
      required: !0,
      default: () => []
    },
    options: {
      type: Object,
      default: () => te({
        submitBtn: !1,
        resetBtn: !1
      })
    },
    max: Number,
    nestedMax: Number,
    disabled: Boolean
  },
  computed: {
    preview() {
      return this.formCreateInject.preview;
    }
  },
  watch: {
    modelValue() {
      this.updateTable();
    },
    "formCreateInject.preview"(t) {
      this.trs.forEach((n) => {
        const e = n.children[1].children[0].props.colspan;
        n.children[1].children[0].props.colspan = t ? e - 1 : e + 1;
      });
    }
  },
  data() {
    return {
      rule: [],
      trs: [],
      fapi: {},
      Form: ce(this.formCreateInject.form.$form()),
      copyTrs: "",
      oldValue: ""
    };
  },
  methods: {
    formChange(t, n, e, r, i) {
      i === !1 && this.updateValue();
    },
    updateValue() {
      const t = this.trs.map((e, r) => ({
        ...this.modelValue[r] || {},
        ...this.fapi.getChildrenFormData(e)
      })).filter((e) => {
        if (e == null)
          return !1;
        let r = !1;
        return Object.keys(e).forEach((i) => {
          r || (r = r || e[i] !== void 0 && e[i] !== "" && e[i] !== null && (Array.isArray(e[i]) ? !!e[i].length : !0));
        }), r;
      }), n = JSON.stringify(t);
      n !== this.oldValue && (this.oldValue = n, this.$emit("update:modelValue", t), this.$emit("change", t));
    },
    setRawData(t, n) {
      const e = this.trs[t];
      this.fapi.setChildrenFormData(e, n, !0);
    },
    updateTable() {
      const t = JSON.stringify(this.modelValue);
      this.oldValue !== t && (this.oldValue = t, this.trs = this.trs.splice(0, this.modelValue.length), this.modelValue.length || this.addRaw(), this.modelValue.forEach((n, e) => {
        this.trs[e] || this.addRaw(), this.setRawData(e, n || {});
      }), this.rule[0].children[1].children = this.trs);
    },
    delRaw(t) {
      this.disabled || (this.trs.splice(t, 1), this.updateValue(), this.trs.length ? this.trs.forEach((n) => this.updateRaw(n)) : this.addRaw(), this.$emit("delete", t));
    },
    addRaw(t) {
      if (t && this.disabled)
        return;
      const n = this.formCreateInject.form.parseJson(this.copyTrs)[0], e = {
        type: "template",
        subRule: !0,
        children: []
      };
      e.children.push(n), e.children.push({
        type: "tr",
        native: !0,
        display: !1,
        children: [{
          type: "td",
          native: !0,
          props: {
            colspan: n.children.length - (this.preview ? 1 : 0)
          },
          class: "_fc-ntf-sub",
          children: [{
            type: "TableForm",
            field: this.nestedField,
            value: [],
            props: {
              disabled: this.disabled,
              max: this.nestedMax || 0,
              columns: Re(this.nested),
              options: Re(this.options)
            }
          }]
        }]
      }), this.trs.push(e), this.updateRaw(e), t && this.$emit("add", this.trs);
    },
    updateRaw(t) {
      const n = this.trs.indexOf(t), e = t.children[0];
      e.children[0].children[0].props.onClick = (r) => {
        const i = r.self.children[0] === "-" ? "+" : "-";
        r.self.children = [i], this.trs[n].children[1].display = i === "-";
      }, e.children[1].props.innerText = n + 1, e.children[e.children.length - 1].children[0].props.onClick = () => {
        this.delRaw(n);
      };
    },
    loadRule() {
      const t = [{
        type: "th",
        native: !0,
        class: "_fc-ntf-sub-idx"
      }, {
        type: "th",
        native: !0,
        class: "_fc-ntf-head-idx",
        props: {
          innerText: "#"
        }
      }];
      let n = [{
        type: "td",
        class: "_fc-ntf-idx",
        native: !0,
        children: [
          {
            type: "div",
            hidden: !1,
            children: ["+"],
            inject: !0,
            props: {}
          }
        ]
      }, {
        type: "td",
        class: "_fc-ntf-idx",
        native: !0,
        props: {
          innerText: "0"
        }
      }];
      this.columns.forEach((e) => {
        t.push({
          type: "th",
          native: !0,
          class: e.required ? "_fc-ntf-head-required" : "",
          style: e.style,
          props: {
            innerText: e.label || ""
          }
        }), n.push({
          type: "td",
          native: !0,
          children: [...e.rule || []]
        });
      }), t.push({
        type: "th",
        native: !0,
        class: "_fc-ntf-edit fc-clock",
        props: {
          innerText: "\u64CD\u4F5C"
        }
      }), n.push({
        type: "td",
        native: !0,
        class: "_fc-ntf-btn fc-clock",
        children: [
          {
            type: "i",
            native: !0,
            class: "fc-icon icon-delete",
            props: {}
          }
        ]
      }), this.copyTrs = this.formCreateInject.form.toJson([
        {
          type: "tr",
          native: !0,
          children: n
        }
      ]), this.rule = [
        {
          type: "table",
          native: !0,
          class: "_fc-ntf-table",
          props: {
            border: "1",
            cellspacing: "0",
            cellpadding: "0"
          },
          children: [
            {
              type: "thead",
              native: !0,
              children: [
                {
                  type: "tr",
                  native: !0,
                  children: t
                }
              ]
            },
            {
              type: "tbody",
              native: !0,
              children: this.trs
            }
          ]
        }
      ], this.addRaw();
    }
  },
  created() {
    this.loadRule();
  },
  mounted() {
    this.updateTable();
  }
};
function Zo(t, n, e, r, i, a) {
  const o = A("el-button");
  return E(), k("div", {
    class: Gt(["_fc-nested-table-form", { "_fc-disabled": e.disabled }])
  }, [
    (E(), W(Qe(i.Form), {
      option: e.options,
      rule: i.rule,
      extendOption: !0,
      onChange: a.formChange,
      disabled: e.disabled,
      api: i.fapi,
      "onUpdate:api": n[0] || (n[0] = (l) => i.fapi = l),
      onEmitEvent: t.$emit
    }, null, 40, ["option", "rule", "onChange", "disabled", "api", "onEmitEvent"])),
    !e.max || e.max > this.trs.length ? (E(), W(o, {
      key: 0,
      link: "",
      type: "primary",
      class: "fc-clock",
      onClick: n[1] || (n[1] = (l) => a.addRaw(!0))
    }, {
      default: U(() => n[2] || (n[2] = [
        ne("i", {
          class: "fc-icon icon-add-circle",
          style: { "font-weight": "700" }
        }, null, -1),
        de(" \u6DFB\u52A0 ")
      ])),
      _: 1
    })) : _e("", !0)
  ], 2);
}
const el = /* @__PURE__ */ ge(Qo, [["render", Zo]]);
const tl = {
  name: "InfiniteTableForm",
  emits: ["change", "add", "delete", "update:modelValue"],
  props: {
    formCreateInject: Object,
    modelValue: {
      type: Array,
      default: () => []
    },
    columns: {
      type: Array,
      required: !0,
      default: () => []
    },
    options: {
      type: Object,
      default: () => te({
        submitBtn: !1,
        resetBtn: !1
      })
    },
    max: Number,
    layerMax: {
      type: Number,
      default: 0
    },
    childrenField: String,
    disabled: Boolean
  },
  computed: {
    preview() {
      return this.formCreateInject.preview;
    },
    subField() {
      return this.childrenField || "children";
    }
  },
  watch: {
    modelValue() {
      this.updateTable();
    },
    "formCreateInject.preview"(t) {
      this.trs.forEach((n, e) => {
        n.children[1] && (n.children[1].children[0].props.colspan = this.rule[0].children[0].children[0].children.length - (t ? 1 : 0)), n.children[0].children[0].children[0].hidden = this.layerMax === 1 || t && !(this.modelValue && this.modelValue[e] && Array.isArray(this.modelValue[e][this.subField]) && this.modelValue[e][this.subField].length > 0);
      });
    }
  },
  data() {
    return {
      rule: [],
      trs: [],
      fapi: {},
      Form: ce(this.formCreateInject.form.$form()),
      copyTrs: "",
      oldValue: ""
    };
  },
  methods: {
    formChange(t, n, e, r, i) {
      i === !1 && this.updateValue();
    },
    updateValue() {
      const t = this.trs.map((e, r) => {
        const i = {
          ...this.modelValue[r] || {},
          ...this.fapi.getChildrenFormData(e)
        };
        return !vr(i, this.subField) && this.modelValue[r] && (i[this.subField] = this.modelValue[r][this.subField]), i[this.subField] == null && delete i[this.subField], i;
      }), n = JSON.stringify(t);
      n !== this.oldValue && (this.oldValue = n, this.$emit("update:modelValue", t), this.$emit("change", t));
    },
    setRawData(t, n) {
      const e = this.trs[t];
      this.fapi.setChildrenFormData(e, n, !0);
    },
    updateTable() {
      const t = JSON.stringify(this.modelValue);
      this.oldValue !== t && (this.oldValue = t, this.trs = this.trs.splice(0, this.modelValue.length), this.modelValue.length || this.addRaw(), this.modelValue.forEach((n, e) => {
        this.trs[e] || this.addRaw(), this.setRawData(e, n || {});
      }), this.rule[0].children[1].children = this.trs);
    },
    delRaw(t) {
      this.disabled || (this.trs.splice(t, 1), this.updateValue(), this.trs.length ? this.trs.forEach((n) => this.updateRaw(n)) : this.addRaw(), this.$emit("delete", t));
    },
    addRaw(t) {
      if (t && this.disabled)
        return;
      const n = this.formCreateInject.form.parseJson(this.copyTrs)[0], e = {
        type: "template",
        subRule: !0,
        children: []
      };
      e.children.push(n), this.trs.push(e), this.trs.forEach((r) => this.updateRaw(r)), t && this.$emit("add", this.trs);
    },
    updateRaw(t) {
      const n = this.trs.indexOf(t), e = t.children[0];
      e.children[0].children[0].hidden = this.layerMax === 1 || this.preview && !(this.modelValue && this.modelValue[n] && Array.isArray(this.modelValue[n][this.subField]) && this.modelValue[n][this.subField].length > 0), e.children[0].children[0].props.onClick = (r) => {
        if (this.trs[n].children.length === 1) {
          if (this.disabled && !(this.modelValue && this.modelValue[n] && Array.isArray(this.modelValue[n][this.subField]) && this.modelValue[n][this.subField].length > 0))
            return;
          this.trs[n].children.push({
            type: "tr",
            native: !0,
            display: !0,
            children: [{
              type: "td",
              native: !0,
              props: {
                colspan: this.rule[0].children[0].children[0].children.length - (this.preview ? 1 : 0)
              },
              class: "_fc-itf-sub",
              children: [{
                type: "infiniteTableForm",
                field: this.subField,
                value: [...this.modelValue[n] && this.modelValue[n][this.subField] || []],
                props: {
                  disabled: this.disabled,
                  layerMax: this.layerMax === 0 ? 0 : this.layerMax > 1 ? this.layerMax - 1 : 1,
                  max: this.max || 0,
                  columns: Re(this.columns),
                  options: Re(this.options)
                }
              }]
            }]
          });
        }
        const i = r.self.children[0] === "-" ? "+" : "-";
        r.self.children = [i], this.trs[n].children[1].display = i === "-";
      }, e.children[1].props.innerText = n + 1, e.children[e.children.length - 1].children[0].props.onClick = () => {
        this.delRaw(n);
      };
    },
    loadRule() {
      const t = [{
        type: "th",
        native: !0,
        class: "_fc-itf-sub-idx"
      }, {
        type: "th",
        native: !0,
        class: "_fc-itf-head-idx",
        props: {
          innerText: "#"
        }
      }];
      let n = [{
        type: "td",
        class: "_fc-itf-idx",
        native: !0,
        children: [
          {
            type: "div",
            hidden: !1,
            children: ["+"],
            inject: !0,
            props: {}
          }
        ]
      }, {
        type: "td",
        class: "_fc-itf-idx",
        native: !0,
        props: {
          innerText: "0"
        }
      }];
      this.columns.forEach((e) => {
        t.push({
          type: "th",
          native: !0,
          class: e.required ? "_fc-itf-head-required" : "",
          style: e.style,
          props: {
            innerText: e.label || ""
          }
        }), n.push({
          type: "td",
          native: !0,
          children: [...e.rule || []]
        });
      }), t.push({
        type: "th",
        native: !0,
        class: "_fc-itf-edit fc-clock",
        props: {
          innerText: "\u64CD\u4F5C"
        }
      }), n.push({
        type: "td",
        native: !0,
        class: "_fc-itf-btn fc-clock",
        children: [
          {
            type: "i",
            native: !0,
            class: "fc-icon icon-delete",
            props: {}
          }
        ]
      }), this.copyTrs = this.formCreateInject.form.toJson([
        {
          type: "tr",
          native: !0,
          children: n
        }
      ]), this.rule = [
        {
          type: "table",
          native: !0,
          class: "_fc-itf-table",
          props: {
            border: "1",
            cellspacing: "0",
            cellpadding: "0"
          },
          children: [
            {
              type: "thead",
              native: !0,
              children: [
                {
                  type: "tr",
                  native: !0,
                  children: t
                }
              ]
            },
            {
              type: "tbody",
              native: !0,
              children: this.trs
            }
          ]
        }
      ], this.addRaw();
    }
  },
  created() {
    this.loadRule();
  },
  mounted() {
    this.updateTable();
  }
};
function nl(t, n, e, r, i, a) {
  const o = A("el-button");
  return E(), k("div", {
    class: Gt(["_fc-infinite-table-form", { "_fc-disabled": e.disabled }])
  }, [
    (E(), W(Qe(i.Form), {
      option: e.options,
      rule: i.rule,
      extendOption: !0,
      onChange: a.formChange,
      disabled: e.disabled,
      api: i.fapi,
      "onUpdate:api": n[0] || (n[0] = (l) => i.fapi = l),
      onEmitEvent: t.$emit
    }, null, 40, ["option", "rule", "onChange", "disabled", "api", "onEmitEvent"])),
    !e.max || e.max > this.trs.length ? (E(), W(o, {
      key: 0,
      link: "",
      type: "primary",
      class: "fc-clock",
      onClick: n[1] || (n[1] = (l) => a.addRaw(!0))
    }, {
      default: U(() => n[2] || (n[2] = [
        ne("i", {
          class: "fc-icon icon-add-circle",
          style: { "font-weight": "700" }
        }, null, -1),
        de(" \u6DFB\u52A0 ")
      ])),
      _: 1
    })) : _e("", !0)
  ], 2);
}
const rl = /* @__PURE__ */ ge(tl, [["render", nl]]);
const il = {
  name: "TableForm",
  emits: ["change", "add", "delete", "update:modelValue"],
  props: {
    formCreateInject: Object,
    modelValue: {
      type: Array,
      default: () => []
    },
    columns: {
      type: Array,
      required: !0,
      default: () => []
    },
    filterEmptyColumn: {
      type: Boolean,
      default: !0
    },
    options: {
      type: Object,
      default: () => te({
        submitBtn: !1,
        resetBtn: !1
      })
    },
    max: Number,
    disabled: Boolean
  },
  watch: {
    modelValue: {
      handler() {
        this.updateTable();
      },
      deep: !0
    }
  },
  data() {
    return {
      rule: [],
      trs: [],
      fapi: {},
      Form: ce(this.formCreateInject.form.$form()),
      copyTrs: "",
      oldValue: ""
    };
  },
  methods: {
    formChange(t, n, e, r, i) {
      i === !1 && this.updateValue();
    },
    updateValue() {
      const t = this.trs.map((e, r) => ({
        ...this.modelValue[r] || {},
        ...this.fapi.getChildrenFormData(e)
      })).filter((e) => {
        if (!this.filterEmptyColumn)
          return !0;
        if (e == null)
          return !1;
        let r = !1;
        return Object.keys(e).forEach((i) => {
          r = r || e[i] !== void 0 && e[i] !== "" && e[i] !== null;
        }), r;
      }), n = JSON.stringify(t);
      n !== this.oldValue && (this.oldValue = n, this.$emit("update:modelValue", t), this.$emit("change", t));
    },
    setRawData(t, n) {
      const e = this.trs[t];
      this.fapi.setChildrenFormData(e, n, !0);
    },
    updateTable() {
      const t = JSON.stringify(this.modelValue);
      this.oldValue !== t && (this.oldValue = t, this.trs = this.trs.splice(0, this.modelValue.length), this.modelValue.length || this.addRaw(), this.modelValue.forEach((n, e) => {
        this.trs[e] || this.addRaw(), this.setRawData(e, n || {});
      }), this.rule[0].children[1].children = this.trs);
    },
    delRaw(t) {
      this.disabled || (this.trs.splice(t, 1), this.updateValue(), this.trs.length ? this.trs.forEach((n) => this.updateRaw(n)) : this.addRaw(), this.$emit("delete", t));
    },
    addRaw(t) {
      if (t && this.disabled)
        return;
      const n = this.formCreateInject.form.parseJson(this.copyTrs)[0];
      this.trs.push(n), this.updateRaw(n), t && (this.$emit("add", this.trs.length), this.updateValue());
    },
    updateRaw(t) {
      const n = this.trs.indexOf(t);
      t.children[0].props.innerText = n + 1, t.children[t.children.length - 1].children[0].props.onClick = () => {
        this.delRaw(n);
      };
    },
    loadRule() {
      const t = [{
        type: "th",
        native: !0,
        class: "_fc-tf-head-idx",
        props: {
          innerText: "#"
        }
      }];
      let n = [{
        type: "td",
        class: "_fc-tf-idx",
        native: !0,
        props: {
          innerText: "0"
        }
      }];
      this.columns.forEach((e) => {
        t.push({
          type: "th",
          native: !0,
          style: e.style,
          class: e.required ? "_fc-tf-head-required" : "",
          props: {
            innerText: e.label || ""
          }
        }), n.push({
          type: "td",
          native: !0,
          children: [...e.rule || []]
        });
      }), t.push({
        type: "th",
        native: !0,
        class: "_fc-tf-edit fc-clock",
        props: {
          innerText: "\u64CD\u4F5C"
        }
      }), n.push({
        type: "td",
        native: !0,
        class: "_fc-tf-btn fc-clock",
        children: [
          {
            type: "i",
            native: !0,
            class: "fc-icon icon-delete",
            props: {}
          }
        ]
      }), this.copyTrs = this.formCreateInject.form.toJson([
        {
          type: "tr",
          native: !0,
          subRule: !0,
          children: n
        }
      ]), this.rule = [
        {
          type: "table",
          native: !0,
          class: "_fc-tf-table",
          props: {
            border: "1",
            cellspacing: "0",
            cellpadding: "0"
          },
          children: [
            {
              type: "thead",
              native: !0,
              children: [
                {
                  type: "tr",
                  native: !0,
                  children: t
                }
              ]
            },
            {
              type: "tbody",
              native: !0,
              children: this.trs
            }
          ]
        }
      ], this.addRaw();
    }
  },
  created() {
    this.loadRule();
  },
  mounted() {
    this.updateTable();
  }
};
function al(t, n, e, r, i, a) {
  const o = A("el-button");
  return E(), k("div", {
    class: Gt(["_fc-table-form", { "_fc-disabled": e.disabled }])
  }, [
    (E(), W(Qe(i.Form), {
      option: e.options,
      rule: i.rule,
      extendOption: !0,
      disabled: e.disabled,
      onChange: a.formChange,
      api: i.fapi,
      "onUpdate:api": n[0] || (n[0] = (l) => i.fapi = l),
      onEmitEvent: t.$emit
    }, null, 40, ["option", "rule", "disabled", "onChange", "api", "onEmitEvent"])),
    !e.max || e.max > this.trs.length ? (E(), W(o, {
      key: 0,
      link: "",
      type: "primary",
      class: "fc-clock",
      onClick: n[1] || (n[1] = (l) => a.addRaw(!0))
    }, {
      default: U(() => n[2] || (n[2] = [
        ne("i", {
          class: "fc-icon icon-add-circle",
          style: { "font-weight": "700" }
        }, null, -1),
        de(" \u6DFB\u52A0 ")
      ])),
      _: 1
    })) : _e("", !0)
  ], 2);
}
const ol = /* @__PURE__ */ ge(il, [["render", al]]);
const ll = q({
  name: "FcDialog",
  emits: ["confirm", "submit", "validateFail"],
  props: {
    formData: Object,
    options: {
      type: Object,
      default: () => te({
        submitBtn: !1,
        resetBtn: !1
      })
    },
    rule: Array,
    autoClose: {
      type: Boolean,
      default: !0
    },
    footer: {
      type: Boolean,
      default: !0
    },
    modelValue: Boolean,
    formCreateInject: Object
  },
  data() {
    return {
      visible: !1,
      max: this.$attrs.fullscreen || !1,
      fapi: {},
      value: {},
      formRule: [],
      Form: ce(this.formCreateInject.form.$form())
    };
  },
  methods: {
    open(t) {
      this.$nextTick(() => {
        this.visible = !0, this.value = Re(t || this.formData || {}), this.formRule = Re(this.rule || []);
      });
    },
    close() {
      this.visible = !1;
    },
    handleConfirm() {
      this.$emit("confirm", this.fapi), this.fapi.submit().then((t) => {
        this.$emit("submit", t, this.fapi, this.close), this.autoClose && this.close();
      }).catch((t) => {
        this.$emit("validateFail", t, this.fapi);
      });
    }
  },
  mounted() {
    this.formCreateInject.api.top.bus.$on("fc.closeDialog", this.close), Un(() => {
      this.formCreateInject.api.top.bus.$off("fc.closeDialog", this.close);
    });
  }
}), ul = {
  key: 0,
  class: "el-dialog__headerbtn",
  type: "button",
  style: { right: "48px" }
};
function sl(t, n, e, r, i, a) {
  const o = A("el-button"), l = A("el-dialog");
  return E(), W(l, ee({ class: "_fc-dialog" }, t.$attrs, {
    fullscreen: t.max,
    modelValue: t.visible,
    "onUpdate:modelValue": n[3] || (n[3] = (u) => t.visible = u),
    destroyOnClose: ""
  }), Yr({
    default: U(() => [
      t.$attrs.fullscreen ? _e("", !0) : (E(), k("button", ul, [
        t.max ? (E(), k("i", {
          key: 0,
          class: "fc-icon icon-page-min",
          onClick: n[0] || (n[0] = (u) => t.max = !1)
        })) : (E(), k("i", {
          key: 1,
          class: "fc-icon icon-page-max",
          onClick: n[1] || (n[1] = (u) => t.max = !0)
        }))
      ])),
      (E(), W(Qe(t.Form), {
        option: t.options,
        rule: t.formRule,
        extendOption: !0,
        api: t.fapi,
        "onUpdate:api": n[2] || (n[2] = (u) => t.fapi = u),
        "model-value": t.value,
        onEmitEvent: t.$emit
      }, null, 40, ["option", "rule", "api", "model-value", "onEmitEvent"]))
    ]),
    _: 2
  }, [
    t.footer !== !1 ? {
      name: "footer",
      fn: U(() => [
        _(o, { onClick: t.close }, {
          default: U(() => n[4] || (n[4] = [
            de("\u5173\u95ED")
          ])),
          _: 1
        }, 8, ["onClick"]),
        _(o, {
          type: "primary",
          onClick: t.handleConfirm
        }, {
          default: U(() => n[5] || (n[5] = [
            de("\u786E\u5B9A")
          ])),
          _: 1
        }, 8, ["onClick"])
      ]),
      key: "0"
    } : void 0
  ]), 1040, ["fullscreen", "modelValue"]);
}
const fl = /* @__PURE__ */ ge(ll, [["render", sl]]);
const cl = q({
  name: "FcDialog",
  emits: ["confirm", "submit", "validateFail"],
  props: {
    formData: Object,
    options: {
      type: Object,
      default: () => te({
        submitBtn: !1,
        resetBtn: !1
      })
    },
    size: [Number, String],
    title: String,
    rule: Array,
    autoClose: {
      type: Boolean,
      default: !0
    },
    footer: {
      type: Boolean,
      default: !0
    },
    modelValue: Boolean,
    formCreateInject: Object
  },
  data() {
    return {
      visible: !1,
      max: this.size === "100%",
      fapi: {},
      value: {},
      formRule: [],
      Form: ce(this.formCreateInject.form.$form())
    };
  },
  methods: {
    open(t) {
      this.$nextTick(() => {
        this.visible = !0, this.value = Re(t || this.formData || {}), this.formRule = Re(this.rule || []);
      });
    },
    close() {
      this.visible = !1;
    },
    handleConfirm() {
      this.$emit("confirm", this.fapi), this.fapi.submit().then((t) => {
        this.$emit("submit", t, this.fapi, this.close), this.autoClose && this.close();
      }).catch((t) => {
        this.$emit("validateFail", t, this.fapi);
      });
    }
  },
  mounted() {
    this.formCreateInject.api.top.bus.$on("fc.closeDialog", this.close), Un(() => {
      this.formCreateInject.api.top.bus.$off("fc.closeDialog", this.close);
    });
  }
}), dl = { class: "el-drawer__title" }, pl = {
  key: 0,
  class: "el-drawer__close-btn",
  type: "button"
};
function hl(t, n, e, r, i, a) {
  const o = A("el-button"), l = A("el-drawer");
  return E(), W(l, ee({ class: "_fc-drawer" }, t.$attrs, {
    size: t.max ? "100%" : t.size,
    modelValue: t.visible,
    "onUpdate:modelValue": n[3] || (n[3] = (u) => t.visible = u),
    destroyOnClose: ""
  }), {
    header: U(() => [
      ne("span", dl, Pe(t.title), 1),
      t.size !== "100%" ? (E(), k("button", pl, [
        t.max ? (E(), k("i", {
          key: 0,
          class: "fc-icon icon-page-min",
          onClick: n[0] || (n[0] = (u) => t.max = !1)
        })) : (E(), k("i", {
          key: 1,
          class: "fc-icon icon-page-max",
          onClick: n[1] || (n[1] = (u) => t.max = !0)
        }))
      ])) : _e("", !0)
    ]),
    footer: U(() => [
      t.footer !== !1 ? (E(), k(we, { key: 0 }, [
        _(o, { onClick: t.close }, {
          default: U(() => n[4] || (n[4] = [
            de("\u5173\u95ED")
          ])),
          _: 1
        }, 8, ["onClick"]),
        _(o, {
          type: "primary",
          onClick: t.handleConfirm
        }, {
          default: U(() => n[5] || (n[5] = [
            de("\u786E\u5B9A")
          ])),
          _: 1
        }, 8, ["onClick"])
      ], 64)) : _e("", !0)
    ]),
    default: U(() => [
      (E(), W(Qe(t.Form), {
        option: t.options,
        rule: t.formRule,
        extendOption: !0,
        api: t.fapi,
        "onUpdate:api": n[2] || (n[2] = (u) => t.fapi = u),
        "model-value": t.value,
        onEmitEvent: t.$emit
      }, null, 40, ["option", "rule", "api", "model-value", "onEmitEvent"]))
    ]),
    _: 1
  }, 16, ["size", "modelValue"]);
}
const ml = /* @__PURE__ */ ge(cl, [["render", hl]]);
const vl = q({
  name: "FcCell"
}), gl = {
  ref: "cell",
  class: "_fc-cell"
};
function yl(t, n, e, r, i, a) {
  return E(), k("div", gl, [
    mt(t.$slots, "default")
  ], 512);
}
const bl = /* @__PURE__ */ ge(vl, [["render", yl]]), _l = q({
  name: "AutoNumber",
  props: {
    modelValue: String,
    formCreateInject: Object
  },
  computed: {
    preview() {
      return this.formCreateInject.preview;
    }
  },
  data() {
    return {};
  },
  watch: {},
  methods: {
    input(t) {
      this.$emit("update:modelValue", t), this.$emit("change", t);
    }
  },
  mounted() {
  }
});
function $l(t, n, e, r, i, a) {
  const o = A("el-input");
  return E(), W(o, {
    modelValue: t.modelValue,
    "onUpdate:modelValue": t.input,
    disabled: !0
  }, null, 8, ["modelValue", "onUpdate:modelValue"]);
}
const Cl = /* @__PURE__ */ ge(_l, [["render", $l]]);
var Xe = null, jt = null, Ie = null, An = "z-index-manage", Ue = null, Tn = "z-index-style", br = "m", _r = "s", it = {
  m: 1e3,
  s: 1e3
};
function Xt() {
  return Xe || typeof document < "u" && (Xe = document), Xe;
}
function $r() {
  return Xe && !jt && (jt = Xe.body || Xe.getElementsByTagName("body")[0]), jt;
}
function wl() {
  var t = 0, n = Xt();
  if (n) {
    var e = $r();
    if (e)
      for (var r = e.getElementsByTagName("*"), i = 0; i < r.length; i++) {
        var a = r[i];
        if (a && a.style && a.nodeType === 1) {
          var o = a.style.zIndex;
          o && /^\d+$/.test(o) && (t = Math.max(t, Number(o)));
        }
      }
  }
  return t;
}
function Fl() {
  if (!Ue) {
    var t = Xt();
    t && (Ue = t.getElementById(Tn), Ue || (Ue = t.createElement("style"), Ue.id = Tn, t.getElementsByTagName("head")[0].appendChild(Ue)));
  }
  return Ue;
}
function Cr() {
  var t = Fl();
  if (t) {
    var n = "--dom-", e = "-z-index";
    t.innerHTML = ":root{" + n + "main" + e + ":" + wt() + ";" + n + "sub" + e + ":" + en() + "}";
  }
}
function wr() {
  if (!Ie) {
    var t = Xt();
    if (t && (Ie = t.getElementById(An), !Ie)) {
      var n = $r();
      n && (Ie = t.createElement("div"), Ie.id = An, Ie.style.display = "none", n.appendChild(Ie), Qt(it.m), Zt(it.s));
    }
  }
  return Ie;
}
function Fr(t) {
  return function(n) {
    if (n) {
      n = Number(n), it[t] = n;
      var e = wr();
      e && (e.dataset ? e.dataset[t] = n + "" : e.setAttribute("data-" + t, n + ""));
    }
    return Cr(), it[t];
  };
}
var Qt = Fr(br);
function Sr(t, n) {
  return function(r) {
    var i, a = wr();
    if (a) {
      var o = a.dataset ? a.dataset[t] : a.getAttribute("data-" + t);
      o && (i = Number(o));
    }
    return i || (i = it[t]), r ? Number(r) < i ? n() : r : i;
  };
}
var wt = Sr(br, Er);
function Er() {
  return Qt(wt() + 1);
}
var Zt = Fr(_r), Or = Sr(_r, Vr);
function en() {
  return wt() + Or();
}
function Vr() {
  return Zt(Or() + 1), en();
}
var xr = {
  setCurrent: Qt,
  getCurrent: wt,
  getNext: Er,
  setSubCurrent: Zt,
  getSubCurrent: en,
  getSubNext: Vr,
  getMax: wl
};
Cr();
const Sl = {
  key: 0,
  class: "fc-ref-table"
}, El = {
  key: 1,
  class: "fc-ref-table"
}, Ol = "RefTable", Vl = Object.assign({
  name: Ol
}, {
  __name: "RefTable",
  props: {
    formCreateInject: { type: Object, default: null },
    disabled: { type: Boolean, default: !1 },
    modelValue: { type: [String, Array], default: null },
    refTable: { type: String, default: "" },
    refNum: { type: String, default: "" },
    selectorCode: { type: String, default: "" }
  },
  emits: ["update:modelValue", "change"],
  setup(t, { emit: n }) {
    xr.setCurrent(3e3);
    const e = t, r = n, i = te({
      fields: [{ field: "name", title: "\u540D\u79F0", type: "input", col: { span: 8 } }, { field: "age", title: "age", type: "input", col: { span: 8 } }],
      options: {
        form: {
          inline: !0,
          labelPosition: "right",
          labelWidth: "70px"
        },
        onSubmit(F, O) {
          console.log("formData", F);
        }
      },
      formData: {},
      fApi: null
    }), a = le([]), o = le(!1), l = le({}), u = le({ valueFieldName: "id", titleFieldName: "name" }), s = le("\u9009\u62E9XXX"), f = le(!1), c = le(
      {
        loading: !1,
        pagerConfig: {
          enabled: !0,
          pageSize: 10
        },
        toolbarConfig: {
          zoom: !0,
          refresh: !0
        },
        proxyConfig: {
          seq: !0,
          ajax: {
            query: ({ page: F }) => p(F.pageSize, F.currentPage)
          }
        },
        height: "600px",
        columnConfig: {
          resizable: !0,
          useKey: !0,
          allowSort: !0
        },
        showOverflow: !0,
        size: "mini",
        columns: [
          { type: "seq", width: 70 },
          { field: "name", title: "Name" },
          { field: "role", title: "Role", sortable: !0 },
          { field: "sex", title: "Sex", sortable: !0 },
          { field: "age", title: "Age", sortable: !0 },
          { field: "address", title: "Address", sortable: !0 },
          { field: "table1f1", title: "table1f1", sortable: !0 }
        ],
        data: [],
        sortConfig: {
          trigger: "cell",
          remote: !0
        }
      }
    ), d = ue(() => e.formCreateInject.preview);
    J(() => e.modelValue, (F) => {
      let O = [];
      Array.isArray(F) ? O = F.slice() : e.refNum == "1" ? F && !Array.isArray(F) && (O = [F]) : F && typeof F == "string" && (O = F.split(",")), a.value = O;
    }, {
      immediate: !0
    });
    const p = (F, O, T, V) => (c.value.loading = !0, new Promise((M) => {
      setTimeout(() => {
        c.value.loading = !1;
        const X = [
          { id: 10001, name: "Test1", role: "Develop", sex: "Man", age: 28, num: "3.8", num2: "3.8", address: "test abcxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxaaaaa", table1f1: "table1f1 xxx", table1f2: "table1f2 xxx" },
          { id: 10002, name: "Test2", role: "Test", sex: "Women", age: 22, num: "511", num2: "511", address: "Guangzhou" },
          { id: 10003, name: "Test3", role: "PM", sex: "Man", age: 32, num: "12.8", num2: "12.8", address: "Shanghai" },
          { id: 10004, name: "Test4", role: "Designer", sex: "Women", age: 23, num: "103", num2: "103", address: "test abc" },
          { id: 10005, name: "Test5", role: "Develop", sex: "Women", age: 30, num: "56", num2: "56", address: "Shanghai" },
          { id: 10006, name: "Test6", role: "Designer", sex: "Women", age: 21, num: "49", num2: "49", address: "test abc" },
          { id: 10007, name: "Test7", role: "Test", sex: "Man", age: 29, num: "400.9", num2: "400.9", address: "test abc" },
          { id: 10008, name: "Test8", role: "Develop", sex: "Man", age: 35, num: "5000", num2: "5000", address: "test abc" },
          { id: 10009, name: "Test9", role: "Develop", sex: "Man", age: 35, num: "5000", num2: "5000", address: "test abc" },
          { id: 10010, name: "Test10", role: "Develop", sex: "Man", age: 35, num: "5000", num2: "5000", address: "test abc" },
          { id: 10011, name: "Test11", role: "Develop", sex: "Man", age: 35, num: "5000", num2: "5000", address: "test abc" },
          { id: 10012, name: "Test12", role: "Develop", sex: "Man", age: 35, num: "5000", num2: "5000", address: "test abc" }
        ];
        M({
          result: X.slice((O - 1) * F, O * F),
          page: {
            total: X.length
          }
        });
      }, 300);
    })), m = () => {
      f.value = !0;
    }, g = ({ field: F, order: O }) => {
      p(F, O);
    }, $ = () => {
      r("update:modelValue", a.value);
    }, S = ({ rowIndex: F, row: O, column: T }) => {
      f.value = !1;
      const V = O[u.value.valueFieldName];
      if (e.refNum == "1") {
        const M = a.value[0];
        a.value[0] = V, M && delete l.value[M], l.value[V] = O, $();
        const X = { type: "update", data: O, old: M, value: a.value, valueDict: l.value };
        r("change", X), N(X);
      } else
        a.value.includes(V) || (a.value.push(V), l.value[V] = O), $(), r("change", { type: "add", data: O, value: a.value, valueDict: l.value });
    }, R = (F, O) => {
      a.value.splice(F, 1);
      const T = delete l.value[O];
      $();
      const V = { type: "delete", data: T, value: a.value, valueDict: l.value };
      r("change", V), N(V);
    }, D = (F) => {
      var O;
      if (o.value)
        return ((O = l.value[F]) == null ? void 0 : O[u.value.titleFieldName]) || F;
    }, N = (F) => {
      const { field: O, api: T } = e.formCreateInject;
      if (e.refNum == "1" && F.type == "init" || F.type == "update" || F.type == "delete") {
        const V = F.data, M = T.model();
        for (let X in M) {
          const $e = M[X];
          $e.type == "refTableField" && $e.props.refFieldBy == O && (F.type == "delete" ? $e.value = null : $e.value = V == null ? void 0 : V[$e.props.refFieldShow]);
        }
      }
    };
    return p(100, 1).then(({ result: F }) => {
      const O = u.value.valueFieldName;
      if (F && F.length > 0)
        for (let T = 0; T < F.length; T++) {
          const V = F[T], M = V[O];
          M && (l.value[M] = V);
        }
      if (a.value.length > 0) {
        let T;
        e.refNum == "1" ? T = l.value[a.value[0]] || { [O]: a.value[0] } : T = a.value.map((V) => l.value[V] || { [O]: V }), r("change", { type: "init", data: T, value: a.value, valueDict: l.value });
      }
      o.value = !0;
    }), (F, O) => {
      const T = A("el-tag");
      return d.value || t.disabled ? (E(), k("div", Sl, [
        (E(!0), k(we, null, Ke(a.value, (V, M) => (E(), W(T, {
          key: M,
          type: "primary"
        }, {
          default: U(() => [
            de(Pe(D(V)), 1)
          ]),
          _: 2
        }, 1024))), 128))
      ])) : (E(), k("div", El, [
        (E(!0), k(we, null, Ke(a.value, (V, M) => (E(), W(T, {
          key: M,
          closable: "",
          type: "primary",
          onClose: (X) => R(M, V)
        }, {
          default: U(() => [
            de(Pe(D(V)), 1)
          ]),
          _: 2
        }, 1032, ["onClose"]))), 128)),
        t.refNum == "1" ? (E(), k("div", {
          key: 0,
          class: "fc-ref-table-btn",
          onClick: m
        }, O[3] || (O[3] = [
          ne("i", { class: "fc-icon icon-link2" }, null, -1)
        ]))) : (E(), k("div", {
          key: 1,
          class: "fc-ref-table-btn",
          onClick: m
        }, O[4] || (O[4] = [
          ne("i", { class: "fc-icon icon-add-circle" }, null, -1)
        ]))),
        _(Oe(Kr), {
          modelValue: f.value,
          "onUpdate:modelValue": O[2] || (O[2] = (V) => f.value = V),
          mask: !1,
          title: s.value,
          "show-zoom": "",
          resize: "",
          width: 600
        }, {
          default: U(() => [
            _(Oe(Qr), ee(c.value, {
              onSortChange: g,
              onCellClick: S
            }), {
              form: U(() => [
                _(Oe(G), {
                  rule: i.fields,
                  option: i.options,
                  modelValue: i.formData,
                  "onUpdate:modelValue": O[0] || (O[0] = (V) => i.formData = V),
                  api: i.api,
                  "onUpdate:api": O[1] || (O[1] = (V) => i.api = V)
                }, null, 8, ["rule", "option", "modelValue", "api"])
              ]),
              _: 1
            }, 16)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]));
    };
  }
}), xl = q({
  name: "RefTableField",
  props: {
    modelValue: String
  },
  computed: {},
  data() {
    return {
      value: this.modelValue || ""
    };
  },
  watch: {
    modelValue(t) {
      this.value = t;
    }
  },
  methods: {},
  mounted() {
  }
});
function Rl(t, n, e, r, i, a) {
  const o = A("el-input");
  return E(), W(o, {
    modelValue: t.value,
    "onUpdate:modelValue": n[0] || (n[0] = (l) => t.value = l),
    disabled: !0
  }, null, 8, ["modelValue"]);
}
const Dl = /* @__PURE__ */ ge(xl, [["render", Rl]]);
var Al = Object.defineProperty, Tl = Object.defineProperties, Il = Object.getOwnPropertyDescriptors, In = Object.getOwnPropertySymbols, jl = Object.prototype.hasOwnProperty, Pl = Object.prototype.propertyIsEnumerable, jn = (t, n, e) => n in t ? Al(t, n, { enumerable: !0, configurable: !0, writable: !0, value: e }) : t[n] = e, kl = (t, n) => {
  for (var e in n || (n = {}))
    jl.call(n, e) && jn(t, e, n[e]);
  if (In)
    for (var e of In(n))
      Pl.call(n, e) && jn(t, e, n[e]);
  return t;
}, Ml = (t, n) => Tl(t, Il(n));
function je(t) {
  let n = `\u8BF7\u4F7F\u7528 '@${t}' \u4E8B\u4EF6\uFF0C\u4E0D\u8981\u653E\u5728 props \u4E2D`;
  return n += `
Please use '@${t}' event instead of props`, n;
}
var Rr = (t, n) => {
  for (const [e, r] of n)
    t[e] = r;
  return t;
};
const Nl = q({
  props: {
    mode: {
      type: String,
      default: "default"
    },
    defaultContent: {
      type: Array,
      default: []
    },
    defaultHtml: {
      type: String,
      default: ""
    },
    defaultConfig: {
      type: Object,
      default: {}
    },
    modelValue: {
      type: String,
      default: ""
    }
  },
  setup(t, n) {
    const e = le(null), r = vt(null), i = le(""), a = () => {
      if (!e.value)
        return;
      const l = Wr(t.defaultContent);
      Zr({
        selector: e.value,
        mode: t.mode,
        content: l || [],
        html: t.defaultHtml || t.modelValue || "",
        config: Ml(kl({}, t.defaultConfig), {
          onCreated(u) {
            if (r.value = u, n.emit("onCreated", u), t.defaultConfig.onCreated) {
              const s = je("onCreated");
              throw new Error(s);
            }
          },
          onChange(u) {
            const s = u.getHtml();
            if (i.value = s, n.emit("update:modelValue", s), n.emit("onChange", u), t.defaultConfig.onChange) {
              const f = je("onChange");
              throw new Error(f);
            }
          },
          onDestroyed(u) {
            if (n.emit("onDestroyed", u), t.defaultConfig.onDestroyed) {
              const s = je("onDestroyed");
              throw new Error(s);
            }
          },
          onMaxLength(u) {
            if (n.emit("onMaxLength", u), t.defaultConfig.onMaxLength) {
              const s = je("onMaxLength");
              throw new Error(s);
            }
          },
          onFocus(u) {
            if (n.emit("onFocus", u), t.defaultConfig.onFocus) {
              const s = je("onFocus");
              throw new Error(s);
            }
          },
          onBlur(u) {
            if (n.emit("onBlur", u), t.defaultConfig.onBlur) {
              const s = je("onBlur");
              throw new Error(s);
            }
          },
          customAlert(u, s) {
            if (n.emit("customAlert", u, s), t.defaultConfig.customAlert) {
              const f = je("customAlert");
              throw new Error(f);
            }
          },
          customPaste: (u, s) => {
            if (t.defaultConfig.customPaste) {
              const c = je("customPaste");
              throw new Error(c);
            }
            let f;
            return n.emit("customPaste", u, s, (c) => {
              f = c;
            }), f;
          }
        })
      });
    };
    function o(l) {
      const u = r.value;
      u != null && u.setHtml(l);
    }
    return qt(() => {
      a();
    }), J(() => t.modelValue, (l) => {
      l !== i.value && o(l);
    }), {
      box: e
    };
  }
}), Bl = {
  ref: "box",
  style: { height: "100%" }
};
function Ll(t, n, e, r, i, a) {
  return E(), k("div", Bl, null, 512);
}
var Ul = /* @__PURE__ */ Rr(Nl, [["render", Ll]]);
const zl = q({
  props: {
    editor: {
      type: Object
    },
    mode: {
      type: String,
      default: "default"
    },
    defaultConfig: {
      type: Object,
      default: {}
    }
  },
  setup(t) {
    const n = le(null), e = (r) => {
      if (!!n.value) {
        if (r == null)
          throw new Error("Not found instance of Editor when create <Toolbar/> component");
        ei.getToolbar(r) || ti({
          editor: r,
          selector: n.value || "<div></div>",
          mode: t.mode,
          config: t.defaultConfig
        });
      }
    };
    return Mn(() => {
      const { editor: r } = t;
      r != null && e(r);
    }), {
      selector: n
    };
  }
}), Hl = { ref: "selector" };
function ql(t, n, e, r, i, a) {
  return E(), k("div", Hl, null, 512);
}
var Gl = /* @__PURE__ */ Rr(zl, [["render", ql]]);
const Jl = { style: { border: "1px solid #ccc", width: "100%", "z-index": "10", "text-align": "left" } }, Yl = "FcEditorEx", Pn = "default", Wl = Object.assign({
  name: Yl
}, {
  __name: "FcEditorEx",
  props: {
    modelValue: { type: String, default: "" },
    init: { type: Function, default: null },
    disabled: { type: Boolean, default: !1 },
    config: {
      type: Object,
      default: () => ({})
    }
  },
  emits: ["update:modelValue"],
  setup(t, { expose: n, emit: e }) {
    var m, g, $;
    const r = e, i = t, a = vt(), o = le(i.modelValue || ""), l = {
      insertKeys: {
        index: 21,
        keys: ["uploadAttachment"]
      }
    }, u = {
      autoFocus: !1,
      placeholder: "\u8BF7\u8F93\u5165\u5185\u5BB9...",
      hoverbarKeys: {
        attachment: {
          menuKeys: ["downloadAttachment"]
        }
      },
      MENU_CONF: {}
    };
    Nn(() => {
      const S = a.value;
      S != null && S.destroy();
    });
    const s = (S) => {
      a.value = S;
    }, f = (S) => {
      r("update:modelValue", S.getHtml());
    };
    J(
      () => i.modelValue,
      (S) => {
        o.value = S;
      }
    ), J(
      () => i.disabled,
      (S) => {
        S == !0 ? a.value.disable() : a.value.enable();
      }
    );
    const c = () => {
      i.disabled ? a.value.disable() : a.value.enable();
    }, d = () => {
      a.value.disable();
    };
    (m = i.config) != null && m.editorConfig && Object.assign(u, i.config.editorConfig), (g = i.config) != null && g.toolbarConfig && Object.assign(l, i.config.toolbarConfig);
    const p = ($ = i.config) == null ? void 0 : $.uploadFile;
    return p && (u.MENU_CONF.uploadAttachment = {
      async customUpload(S, R) {
        const D = await p(S, "uploadAttachment"), N = D.url, F = D.originalName;
        R(F, N);
      }
    }, u.MENU_CONF.uploadImage = {
      async customUpload(S, R) {
        const D = await p(S, "uploadImage"), N = D.url, F = D.originalName, O = D.url;
        R(N, F, O);
      }
    }, u.MENU_CONF.uploadVideo = {
      async customUpload(S, R) {
        const N = (await p(S, "uploadVideo")).url;
        R(N, null);
      }
    }), qt(() => {
      i.init && i.init(a.value);
    }), n({
      enable: c,
      disable: d
    }), (S, R) => (E(), k("div", Jl, [
      _(Oe(Gl), {
        style: { "border-bottom": "1px solid #ccc" },
        editor: a.value,
        "default-config": l,
        mode: Pn
      }, null, 8, ["editor"]),
      _(Oe(Ul), {
        modelValue: o.value,
        "onUpdate:modelValue": R[0] || (R[0] = (D) => o.value = D),
        style: { height: "500px", "overflow-y": "hidden" },
        "default-config": u,
        mode: Pn,
        onOnChange: f,
        onOnCreated: s
      }, null, 8, ["modelValue"])
    ]));
  }
});
var tn = {};
Object.defineProperty(tn, "__esModule", {
  value: !0
});
var Dr = tn.default = void 0;
Dr = tn.default = {
  vxe: {
    base: {
      pleaseInput: "\u8BF7\u8F93\u5165",
      pleaseSelect: "\u8BF7\u9009\u62E9",
      comma: "\uFF0C",
      fullStop: "\u3002"
    },
    loading: {
      text: "\u52A0\u8F7D\u4E2D..."
    },
    error: {
      downErr: "\u4E0B\u8F7D\u5931\u8D25",
      groupFixed: "\u5982\u679C\u4F7F\u7528\u5206\u7EC4\u8868\u5934\uFF0C\u51BB\u7ED3\u5217\u5FC5\u987B\u6309\u7EC4\u8BBE\u7F6E",
      groupMouseRange: '\u5206\u7EC4\u8868\u5934\u4E0E "{0}" \u4E0D\u80FD\u540C\u65F6\u4F7F\u7528\uFF0C\u8FD9\u53EF\u80FD\u4F1A\u51FA\u73B0\u9519\u8BEF',
      groupTag: '\u5206\u7EC4\u5217\u5934\u5E94\u8BE5\u4F7F\u7528 "{0}" \u800C\u4E0D\u662F "{1}"\uFF0C\u8FD9\u53EF\u80FD\u4F1A\u51FA\u73B0\u9519\u8BEF',
      scrollErrProp: '\u542F\u7528\u865A\u62DF\u6EDA\u52A8\u540E\u4E0D\u652F\u6301\u8BE5\u53C2\u6570 "{0}"',
      errConflicts: '\u53C2\u6570 "{0}" \u4E0E "{1}" \u6709\u51B2\u7A81',
      unableInsert: "\u65E0\u6CD5\u63D2\u5165\u5230\u6307\u5B9A\u4F4D\u7F6E\uFF0C\u8BF7\u68C0\u67E5\u53C2\u6570\u662F\u5426\u6B63\u786E",
      useErr: '\u5B89\u88C5 "{0}" \u6A21\u5757\u65F6\u53D1\u751F\u9519\u8BEF\uFF0C\u53EF\u80FD\u987A\u5E8F\u4E0D\u6B63\u786E\uFF0C\u4F9D\u8D56\u7684\u6A21\u5757\u9700\u8981\u5728 Table \u4E4B\u524D\u5B89\u88C5',
      barUnableLink: "\u5DE5\u5177\u680F\u65E0\u6CD5\u5173\u8054\u8868\u683C",
      expandContent: '\u5C55\u5F00\u884C\u7684\u63D2\u69FD\u5E94\u8BE5\u662F "content"\uFF0C\u8BF7\u68C0\u67E5\u662F\u5426\u6B63\u786E',
      reqComp: '\u7F3A\u5C11 "{0}" \u7EC4\u4EF6\uFF0C\u8BF7\u68C0\u67E5\u662F\u5426\u6B63\u786E\u5B89\u88C5\u3002 https://vxeui.com/#/start/useGlobal',
      reqModule: '\u7F3A\u5C11 "{0}" \u6A21\u5757',
      reqProp: '\u7F3A\u5C11\u5FC5\u8981\u7684 "{0}" \u53C2\u6570\uFF0C\u8FD9\u53EF\u80FD\u4F1A\u5BFC\u81F4\u51FA\u73B0\u9519\u8BEF',
      emptyProp: '\u53C2\u6570 "{0}" \u4E0D\u5141\u8BB8\u4E3A\u7A7A',
      errProp: '\u4E0D\u652F\u6301\u7684\u53C2\u6570 "{0}"\uFF0C\u53EF\u80FD\u4E3A "{1}"',
      colRepet: 'column.{0}="{1}" \u91CD\u590D\u4E86\uFF0C\u8FD9\u53EF\u80FD\u4F1A\u5BFC\u81F4\u67D0\u4E9B\u529F\u80FD\u65E0\u6CD5\u4F7F\u7528',
      notFunc: '\u65B9\u6CD5 "{0}" \u4E0D\u5B58\u5728',
      errFunc: '\u53C2\u6570 "{0}" \u4E0D\u662F\u4E00\u4E2A\u65B9\u6CD5',
      notValidators: '\u5168\u5C40\u6821\u9A8C "{0}" \u4E0D\u5B58\u5728',
      notFormats: '\u5168\u5C40\u683C\u5F0F\u5316 "{0}" \u4E0D\u5B58\u5728',
      notCommands: '\u5168\u5C40\u6307\u4EE4 "{0}" \u4E0D\u5B58\u5728',
      notSlot: '\u63D2\u69FD "{0}" \u4E0D\u5B58\u5728',
      noTree: '\u6811\u7ED3\u6784\u4E0D\u652F\u6301 "{0}"',
      notProp: '\u4E0D\u652F\u6301\u7684\u53C2\u6570 "{0}"',
      checkProp: '\u5F53\u6570\u636E\u91CF\u8FC7\u5927\u65F6\u53EF\u80FD\u4F1A\u5BFC\u81F4\u590D\u9009\u6846\u5361\u987F\uFF0C\u5EFA\u8BAE\u8BBE\u7F6E\u53C2\u6570 "{0}" \u63D0\u5347\u6E32\u67D3\u901F\u5EA6',
      coverProp: '"{0}" \u7684\u53C2\u6570 "{1}" \u91CD\u590D\u5B9A\u4E49\uFF0C\u8FD9\u53EF\u80FD\u4F1A\u51FA\u73B0\u9519\u8BEF',
      uniField: '\u5B57\u6BB5\u540D "{0}" \u91CD\u590D\u5B9A\u4E49\uFF0C\u8FD9\u53EF\u80FD\u4F1A\u51FA\u73B0\u9519\u8BEF',
      repeatKey: '\u4E3B\u952E\u91CD\u590D {0}="{1}"\uFF0C\u8FD9\u53EF\u80FD\u4F1A\u51FA\u73B0\u9519\u8BEF',
      delFunc: '\u65B9\u6CD5 "{0}" \u5DF2\u5E9F\u5F03\uFF0C\u8BF7\u4F7F\u7528 "{1}"',
      delProp: '\u53C2\u6570 "{0}" \u5DF2\u5E9F\u5F03\uFF0C\u8BF7\u4F7F\u7528 "{1}"',
      delEvent: '\u4E8B\u4EF6 "{0}" \u5DF2\u5E9F\u5F03\uFF0C\u8BF7\u4F7F\u7528 "{1}"',
      removeProp: '\u53C2\u6570 "{0}" \u5DF2\u5E9F\u5F03\uFF0C\u4E0D\u5EFA\u8BAE\u4F7F\u7528\uFF0C\u8FD9\u53EF\u80FD\u4F1A\u5BFC\u81F4\u51FA\u73B0\u9519\u8BEF',
      errFormat: '\u5168\u5C40\u7684\u683C\u5F0F\u5316\u5185\u5BB9\u5E94\u8BE5\u4F7F\u7528 "VXETable.formats" \u5B9A\u4E49\uFF0C\u6302\u8F7D "formatter={0}" \u7684\u65B9\u5F0F\u5DF2\u4E0D\u5EFA\u8BAE\u4F7F\u7528',
      notType: '\u4E0D\u652F\u6301\u7684\u6587\u4EF6\u7C7B\u578B "{0}"',
      notExp: "\u8BE5\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5BFC\u5165/\u5BFC\u51FA\u529F\u80FD",
      impFields: "\u5BFC\u5165\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u5B57\u6BB5\u540D\u548C\u6570\u636E\u683C\u5F0F\u662F\u5426\u6B63\u786E",
      treeNotImp: "\u6811\u8868\u683C\u4E0D\u652F\u6301\u5BFC\u5165",
      treeCrossDrag: "\u53EA\u80FD\u62D6\u62FD\u7B2C\u4E00\u5C42\u7EA7",
      treeDragChild: "\u7236\u7EA7\u4E0D\u80FD\u62D6\u62FD\u5230\u81EA\u5DF1\u7684\u5B50\u7EA7\u4E2D",
      reqPlugin: '\u53EF\u9009\u6269\u5C55\u63D2\u4EF6 "{1}" https://vxeui.com/other{0}/#/{1}/install'
    },
    table: {
      emptyText: "\u6682\u65E0\u6570\u636E",
      allTitle: "\u5168\u9009/\u53D6\u6D88",
      seqTitle: "\u5E8F\u53F7",
      actionTitle: "\u64CD\u4F5C",
      confirmFilter: "\u7B5B\u9009",
      resetFilter: "\u91CD\u7F6E",
      allFilter: "\u5168\u90E8",
      sortAsc: "\u5347\u5E8F\uFF1A\u6700\u4F4E\u5230\u6700\u9AD8",
      sortDesc: "\u964D\u5E8F\uFF1A\u6700\u9AD8\u5230\u6700\u4F4E",
      filter: "\u5BF9\u6240\u9009\u7684\u5217\u542F\u7528\u7B5B\u9009",
      impSuccess: "\u6210\u529F\u5BFC\u5165 {0} \u6761\u8BB0\u5F55",
      expLoading: "\u6B63\u5728\u5BFC\u51FA\u4E2D",
      expSuccess: "\u5BFC\u51FA\u6210\u529F",
      expError: "\u5BFC\u51FA\u5931\u8D25",
      expFilename: "\u5BFC\u51FA_{0}",
      expOriginFilename: "\u5BFC\u51FA_\u6E90_{0}",
      customTitle: "\u5217\u8BBE\u7F6E",
      customAll: "\u5168\u90E8",
      customConfirm: "\u786E\u8BA4",
      customClose: "\u5173\u95ED",
      customCancel: "\u53D6\u6D88",
      customRestore: "\u6062\u590D\u9ED8\u8BA4",
      maxFixedCol: "\u6700\u5927\u51BB\u7ED3\u5217\u7684\u6570\u91CF\u4E0D\u80FD\u8D85\u8FC7 {0} \u4E2A",
      dragTip: "\u79FB\u52A8\uFF1A{0}"
    },
    grid: {
      selectOneRecord: "\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u6761\u8BB0\u5F55\uFF01",
      deleteSelectRecord: "\u60A8\u786E\u5B9A\u8981\u5220\u9664\u6240\u9009\u8BB0\u5F55\u5417\uFF1F",
      removeSelectRecord: "\u60A8\u786E\u5B9A\u8981\u79FB\u9664\u6240\u9009\u8BB0\u5F55\u5417\uFF1F",
      dataUnchanged: "\u6570\u636E\u672A\u6539\u52A8\uFF01",
      delSuccess: "\u6210\u529F\u5220\u9664\u6240\u9009\u8BB0\u5F55\uFF01",
      saveSuccess: "\u4FDD\u5B58\u6210\u529F\uFF01",
      operError: "\u53D1\u751F\u9519\u8BEF\uFF0C\u64CD\u4F5C\u5931\u8D25\uFF01"
    },
    select: {
      search: "\u641C\u7D22",
      loadingText: "\u52A0\u8F7D\u4E2D",
      emptyText: "\u6682\u65E0\u6570\u636E"
    },
    pager: {
      goto: "\u524D\u5F80",
      gotoTitle: "\u9875\u6570",
      pagesize: "{0}\u6761/\u9875",
      total: "\u5171 {0} \u6761\u8BB0\u5F55",
      pageClassifier: "\u9875",
      homePage: "\u9996\u9875",
      homePageTitle: "\u9996\u9875",
      prevPage: "\u4E0A\u4E00\u9875",
      prevPageTitle: "\u4E0A\u4E00\u9875",
      nextPage: "\u4E0B\u4E00\u9875",
      nextPageTitle: "\u4E0B\u4E00\u9875",
      prevJump: "\u5411\u4E0A\u8DF3\u9875",
      prevJumpTitle: "\u5411\u4E0A\u8DF3\u9875",
      nextJump: "\u5411\u4E0B\u8DF3\u9875",
      nextJumpTitle: "\u5411\u4E0B\u8DF3\u9875",
      endPage: "\u672B\u9875",
      endPageTitle: "\u672B\u9875"
    },
    alert: {
      title: "\u7CFB\u7EDF\u63D0\u793A"
    },
    button: {
      confirm: "\u786E\u8BA4",
      cancel: "\u53D6\u6D88"
    },
    filter: {
      search: "\u641C\u7D22"
    },
    custom: {
      cstmTitle: "\u5217\u8BBE\u7F6E",
      cstmRestore: "\u6062\u590D\u9ED8\u8BA4",
      cstmCancel: "\u53D6\u6D88",
      cstmConfirm: "\u786E\u5B9A",
      cstmConfirmRestore: "\u8BF7\u786E\u8BA4\u662F\u5426\u6062\u590D\u6210\u9ED8\u8BA4\u5217\u914D\u7F6E\uFF1F",
      cstmDragTarget: "\u79FB\u52A8\uFF1A{0}",
      setting: {
        colSort: "\u6392\u5E8F",
        sortHelpTip: "\u70B9\u51FB\u5E76\u62D6\u52A8\u56FE\u6807\u53EF\u4EE5\u8C03\u6574\u5217\u7684\u6392\u5E8F",
        colTitle: "\u6807\u9898",
        colResizable: "\u5217\u5BBD\uFF08\u50CF\u7D20\uFF09",
        colVisible: "\u662F\u5426\u663E\u793A",
        colFixed: "\u51BB\u7ED3\u5217",
        colFixedMax: "\u51BB\u7ED3\u5217\uFF08\u6700\u591A {0} \u5217\uFF09",
        fixedLeft: "\u5DE6\u4FA7",
        fixedUnset: "\u4E0D\u8BBE\u7F6E",
        fixedRight: "\u53F3\u4FA7"
      }
    },
    import: {
      modes: {
        covering: "\u8986\u76D6\u65B9\u5F0F\uFF08\u76F4\u63A5\u8986\u76D6\u8868\u683C\u6570\u636E\uFF09",
        insert: "\u5E95\u90E8\u8FFD\u52A0\uFF08\u5728\u8868\u683C\u7684\u5E95\u90E8\u8FFD\u52A0\u65B0\u6570\u636E\uFF09",
        insertTop: "\u9876\u90E8\u8FFD\u52A0\uFF08\u5728\u8868\u683C\u7684\u9876\u90E8\u8FFD\u52A0\u65B0\u6570\u636E\uFF09",
        insertBottom: "\u5E95\u90E8\u8FFD\u52A0\uFF08\u5728\u8868\u683C\u7684\u5E95\u90E8\u8FFD\u52A0\u65B0\u6570\u636E\uFF09"
      },
      impTitle: "\u5BFC\u5165\u6570\u636E",
      impFile: "\u6587\u4EF6\u540D",
      impSelect: "\u9009\u62E9\u6587\u4EF6",
      impType: "\u6587\u4EF6\u7C7B\u578B",
      impOpts: "\u53C2\u6570\u8BBE\u7F6E",
      impMode: "\u5BFC\u5165\u6A21\u5F0F",
      impConfirm: "\u5BFC\u5165",
      impCancel: "\u53D6\u6D88"
    },
    export: {
      types: {
        csv: "CSV (\u9017\u53F7\u5206\u9694)(*.csv)",
        html: "\u7F51\u9875(*.html)",
        xml: "XML \u6570\u636E(*.xml)",
        txt: "\u6587\u672C\u6587\u4EF6(\u5236\u8868\u7B26\u5206\u9694)(*.txt)",
        xls: "Excel 97-2003 \u5DE5\u4F5C\u7C3F(*.xls)",
        xlsx: "Excel \u5DE5\u4F5C\u7C3F(*.xlsx)",
        pdf: "PDF (*.pdf)"
      },
      modes: {
        current: "\u5F53\u524D\u6570\u636E\uFF08\u5F53\u524D\u9875\u7684\u6570\u636E\uFF09",
        selected: "\u9009\u4E2D\u6570\u636E\uFF08\u5F53\u524D\u9875\u9009\u4E2D\u7684\u6570\u636E\uFF09",
        all: "\u5168\u91CF\u6570\u636E\uFF08\u5305\u62EC\u6240\u6709\u5206\u9875\u7684\u6570\u636E\uFF09"
      },
      printTitle: "\u6253\u5370\u6570\u636E",
      expTitle: "\u5BFC\u51FA\u6570\u636E",
      expName: "\u6587\u4EF6\u540D",
      expNamePlaceholder: "\u8BF7\u8F93\u5165\u6587\u4EF6\u540D",
      expSheetName: "\u6807\u9898",
      expSheetNamePlaceholder: "\u8BF7\u8F93\u5165\u6807\u9898",
      expType: "\u4FDD\u5B58\u7C7B\u578B",
      expMode: "\u9009\u62E9\u6570\u636E",
      expCurrentColumn: "\u5168\u90E8\u5B57\u6BB5",
      expColumn: "\u9009\u62E9\u5B57\u6BB5",
      expOpts: "\u53C2\u6570\u8BBE\u7F6E",
      expOptHeader: "\u8868\u5934",
      expHeaderTitle: "\u662F\u5426\u9700\u8981\u8868\u5934",
      expOptFooter: "\u8868\u5C3E",
      expFooterTitle: "\u662F\u5426\u9700\u8981\u8868\u5C3E",
      expOptColgroup: "\u5206\u7EC4\u8868\u5934",
      expColgroupTitle: "\u5982\u679C\u5B58\u5728\uFF0C\u5219\u652F\u6301\u5E26\u6709\u5206\u7EC4\u7ED3\u6784\u7684\u8868\u5934",
      expOptMerge: "\u5408\u5E76",
      expMergeTitle: "\u5982\u679C\u5B58\u5728\uFF0C\u5219\u652F\u6301\u5E26\u6709\u5408\u5E76\u7ED3\u6784\u7684\u5355\u5143\u683C",
      expOptAllExpand: "\u5C55\u5F00\u5C42\u7EA7",
      expAllExpandTitle: "\u5982\u679C\u5B58\u5728\uFF0C\u5219\u652F\u6301\u5C06\u5E26\u6709\u5C42\u7EA7\u7ED3\u6784\u7684\u6570\u636E\u5168\u90E8\u5C55\u5F00",
      expOptUseStyle: "\u6837\u5F0F",
      expUseStyleTitle: "\u5982\u679C\u5B58\u5728\uFF0C\u5219\u652F\u6301\u5E26\u6837\u5F0F\u7684\u5355\u5143\u683C",
      expOptOriginal: "\u6E90\u6570\u636E",
      expOriginalTitle: "\u5982\u679C\u4E3A\u6E90\u6570\u636E\uFF0C\u5219\u652F\u6301\u5BFC\u5165\u5230\u8868\u683C\u4E2D",
      expPrint: "\u6253\u5370",
      expConfirm: "\u5BFC\u51FA",
      expCancel: "\u53D6\u6D88"
    },
    modal: {
      errTitle: "\u9519\u8BEF\u63D0\u793A",
      zoomMin: "\u6700\u5C0F\u5316",
      zoomIn: "\u6700\u5927\u5316",
      zoomOut: "\u8FD8\u539F",
      close: "\u5173\u95ED",
      miniMaxSize: "\u6700\u5C0F\u5316\u7A97\u53E3\u7684\u6570\u91CF\u4E0D\u80FD\u8D85\u8FC7 {0} \u4E2A",
      footPropErr: "show-footer \u4EC5\u7528\u4E8E\u542F\u7528\u8868\u5C3E\uFF0C\u9700\u914D\u5408 show-confirm-button | show-cancel-button | \u63D2\u69FD\u4F7F\u7528"
    },
    drawer: {
      close: "\u5173\u95ED"
    },
    form: {
      folding: "\u6536\u8D77",
      unfolding: "\u5C55\u5F00"
    },
    toolbar: {
      import: "\u5BFC\u5165",
      export: "\u5BFC\u51FA",
      print: "\u6253\u5370",
      refresh: "\u5237\u65B0",
      zoomIn: "\u5168\u5C4F",
      zoomOut: "\u8FD8\u539F",
      custom: "\u5217\u8BBE\u7F6E",
      customAll: "\u5168\u90E8",
      customConfirm: "\u786E\u8BA4",
      customRestore: "\u91CD\u7F6E",
      fixedLeft: "\u51BB\u7ED3\u5728\u5DE6\u4FA7",
      fixedRight: "\u51BB\u7ED3\u5728\u53F3\u4FA7",
      cancelFixed: "\u53D6\u6D88\u51BB\u7ED3\u5217"
    },
    input: {
      date: {
        m1: "01 \u6708",
        m2: "02 \u6708",
        m3: "03 \u6708",
        m4: "04 \u6708",
        m5: "05 \u6708",
        m6: "06 \u6708",
        m7: "07 \u6708",
        m8: "08 \u6708",
        m9: "09 \u6708",
        m10: "10 \u6708",
        m11: "11 \u6708",
        m12: "12 \u6708",
        quarterLabel: "{0} \u5E74",
        monthLabel: "{0} \u5E74",
        dayLabel: "{0} \u5E74 {1}",
        labelFormat: {
          date: "yyyy-MM-dd",
          time: "HH:mm:ss",
          datetime: "yyyy-MM-dd HH:mm:ss",
          week: "yyyy \u5E74\u7B2C WW \u5468",
          month: "yyyy-MM",
          quarter: "yyyy \u5E74\u7B2C q \u5B63\u5EA6",
          year: "yyyy"
        },
        weeks: {
          w: "\u5468",
          w0: "\u5468\u65E5",
          w1: "\u5468\u4E00",
          w2: "\u5468\u4E8C",
          w3: "\u5468\u4E09",
          w4: "\u5468\u56DB",
          w5: "\u5468\u4E94",
          w6: "\u5468\u516D"
        },
        months: {
          m0: "\u4E00\u6708",
          m1: "\u4E8C\u6708",
          m2: "\u4E09\u6708",
          m3: "\u56DB\u6708",
          m4: "\u4E94\u6708",
          m5: "\u516D\u6708",
          m6: "\u4E03\u6708",
          m7: "\u516B\u6708",
          m8: "\u4E5D\u6708",
          m9: "\u5341\u6708",
          m10: "\u5341\u4E00\u6708",
          m11: "\u5341\u4E8C\u6708"
        },
        quarters: {
          q1: "\u7B2C\u4E00\u5B63\u5EA6",
          q2: "\u7B2C\u4E8C\u5B63\u5EA6",
          q3: "\u7B2C\u4E09\u5B63\u5EA6",
          q4: "\u7B2C\u56DB\u5B63\u5EA6"
        }
      }
    },
    imagePreview: {
      popupTitle: "\u9884\u89C8",
      operBtn: {
        zoomOut: "\u7F29\u5C0F",
        zoomIn: "\u653E\u5927",
        pctFull: "\u7B49\u6BD4\u4F8B\u7F29\u653E",
        pct11: "\u663E\u793A\u539F\u59CB\u5C3A\u5BF8",
        rotateLeft: "\u5411\u5DE6\u65CB\u8F6C",
        rotateRight: "\u5411\u53F3\u65CB\u8F6C",
        print: "\u70B9\u51FB\u6253\u5370\u56FE\u7247",
        download: "\u70B9\u51FB\u4E0B\u8F7D\u56FE\u7247"
      }
    },
    upload: {
      fileBtnText: "\u70B9\u51FB\u6216\u62D6\u62FD\u4E0A\u4F20",
      imgBtnText: "\u70B9\u51FB\u6216\u62D6\u62FD\u4E0A\u4F20",
      dragPlaceholder: "\u8BF7\u628A\u6587\u4EF6\u62D6\u653E\u5230\u8FD9\u4E2A\u533A\u57DF\u5373\u53EF\u4E0A\u4F20",
      imgSizeHint: "\u5355\u5F20{0}",
      imgCountHint: "\u6700\u591A{0}\u5F20",
      fileTypeHint: "\u652F\u6301 {0} \u6587\u4EF6\u7C7B\u578B",
      fileSizeHint: "\u5355\u4E2A\u6587\u4EF6\u5927\u5C0F\u4E0D\u8D85\u8FC7{0}",
      fileCountHint: "\u6700\u591A\u53EF\u4E0A\u4F20{0}\u4E2A\u6587\u4EF6",
      uploadTypeErr: "\u6587\u4EF6\u7C7B\u578B\u4E0D\u5339\u914D\uFF01",
      overCountErr: "\u6700\u591A\u53EA\u80FD\u9009\u62E9{0}\u4E2A\u6587\u4EF6\uFF01",
      overCountExtraErr: "\u5DF2\u8D85\u51FA\u6700\u5927\u6570\u91CF{0}\u4E2A\uFF0C\u8D85\u51FA\u7684{1}\u4E2A\u6587\u4EF6\u5C06\u88AB\u5FFD\u7565\uFF01",
      overSizeErr: "\u6587\u4EF6\u5927\u5C0F\u6700\u5927\u4E0D\u80FD\u8D85\u8FC7{0}\uFF01",
      reUpload: "\u91CD\u65B0\u4E0A\u4F20",
      uploadProgress: "\u4E0A\u4F20\u4E2D {0}%",
      uploadErr: "\u4E0A\u4F20\u5931\u8D25",
      uploadSuccess: "\u4E0A\u4F20\u6210\u529F",
      moreBtnText: "\u66F4\u591A\uFF08{0}\uFF09",
      viewItemTitle: "\u70B9\u51FB\u67E5\u770B",
      morePopup: {
        readTitle: "\u67E5\u770B\u5217\u8868",
        imageTitle: "\u4E0A\u4F20\u56FE\u7247",
        fileTitle: "\u4E0A\u4F20\u6587\u4EF6"
      }
    },
    empty: {
      defText: "\u6682\u65E0\u6570\u636E"
    },
    formDesign: {
      formName: "\u8868\u5355\u540D\u79F0",
      defFormTitle: "\u672A\u547D\u540D\u7684\u8868\u5355",
      widgetPropTab: "\u63A7\u4EF6\u5C5E\u6027",
      widgetFormTab: "\u8868\u5355\u5C5E\u6027",
      error: {
        wdFormUni: "\u8BE5\u7C7B\u578B\u7684\u63A7\u4EF6\u5728\u8868\u5355\u4E2D\u53EA\u5141\u8BB8\u6DFB\u52A0\u4E00\u4E2A",
        wdSubUni: "\u8BE5\u7C7B\u578B\u7684\u63A7\u4EF6\u5728\u5B50\u8868\u4E2D\u53EA\u5141\u8BB8\u6DFB\u52A0\u4E00\u4E2A"
      },
      styleSetting: {
        btn: "\u6837\u5F0F\u8BBE\u7F6E",
        title: "\u8868\u5355\u7684\u6837\u5F0F\u8BBE\u7F6E",
        layoutTitle: "\u63A7\u4EF6\u5E03\u5C40",
        verticalLayout: "\u4E0A\u4E0B\u5E03\u5C40",
        horizontalLayout: "\u6A2A\u5411\u5E03\u5C40",
        styleTitle: "\u6807\u9898\u6837\u5F0F",
        boldTitle: "\u6807\u9898\u52A0\u7C97",
        fontBold: "\u52A0\u7C97",
        fontNormal: "\u5E38\u89C4",
        colonTitle: "\u663E\u793A\u5192\u53F7",
        colonVisible: "\u663E\u793A",
        colonHidden: "\u9690\u85CF",
        alignTitle: "\u5BF9\u9F50\u65B9\u5F0F",
        widthTitle: "\u6807\u9898\u5BBD\u5EA6",
        alignLeft: "\u5C45\u5DE6",
        alignRight: "\u5C45\u53F3",
        unitPx: "\u50CF\u7D20",
        unitPct: "\u767E\u5206\u6BD4"
      },
      widget: {
        group: {
          base: "\u57FA\u7840\u63A7\u4EF6",
          layout: "\u5E03\u5C40\u63A7\u4EF6",
          system: "\u7CFB\u7EDF\u63A7\u4EF6",
          module: "\u6A21\u5757\u63A7\u4EF6",
          chart: "\u56FE\u8868\u63A7\u4EF6",
          advanced: "\u9AD8\u7EA7\u63A7\u4EF6"
        },
        copyTitle: "\u526F\u672C_{0}",
        component: {
          input: "\u8F93\u5165\u6846",
          textarea: "\u6587\u672C\u57DF",
          select: "\u4E0B\u62C9\u9009\u62E9",
          row: "\u4E00\u884C\u591A\u5217",
          title: "\u6807\u9898",
          text: "\u6587\u672C",
          subtable: "\u5B50\u8868",
          VxeSwitch: "\u662F/\u5426",
          VxeInput: "\u8F93\u5165\u6846",
          VxeNumberInput: "\u6570\u5B57",
          VxeDatePicker: "\u65E5\u671F",
          VxeTextarea: "\u6587\u672C\u57DF",
          VxeSelect: "\u4E0B\u62C9\u9009\u62E9",
          VxeTreeSelect: "\u6811\u5F62\u9009\u62E9",
          VxeRadioGroup: "\u5355\u9009\u6846",
          VxeCheckboxGroup: "\u590D\u9009\u6846",
          VxeUploadFile: "\u6587\u4EF6",
          VxeUploadImage: "\u56FE\u7247",
          VxeRate: "\u8BC4\u5206",
          VxeSlider: "\u6ED1\u5757"
        }
      },
      widgetProp: {
        name: "\u63A7\u4EF6\u540D\u79F0",
        placeholder: "\u63D0\u793A\u8BED",
        required: "\u5FC5\u586B\u6821\u9A8C",
        multiple: "\u5141\u8BB8\u591A\u9009",
        displaySetting: {
          name: "\u663E\u793A\u8BBE\u7F6E",
          pc: "\u7535\u8111\u7AEF",
          mobile: "\u624B\u673A\u7AEF",
          visible: "\u663E\u793A",
          hidden: "\u9690\u85CF"
        },
        dataSource: {
          name: "\u6570\u636E\u6E90",
          defValue: "\u9009\u9879{0}",
          addOption: "\u6DFB\u52A0\u9009\u9879",
          batchEditOption: "\u6279\u91CF\u7F16\u8F91",
          batchEditTip: "\u6BCF\u884C\u5BF9\u5E94\u4E00\u4E2A\u9009\u9879\uFF0C\u652F\u6301\u4ECE\u8868\u683C\u3001Excel\u3001WPS \u4E2D\u76F4\u63A5\u590D\u5236\u7C98\u8D34\u3002",
          batchEditSubTip: "\u6BCF\u884C\u5BF9\u5E94\u4E00\u4E2A\u9009\u9879\uFF0C\u5982\u679C\u662F\u5206\u7EC4\uFF0C\u5B50\u9879\u53EF\u4EE5\u662F\u7A7A\u683C\u6216\u5236\u8868\u952E\u5F00\u5934\uFF0C\u652F\u6301\u4ECE\u8868\u683C\u3001Excel\u3001WPS \u4E2D\u76F4\u63A5\u590D\u5236\u7C98\u8D34\u3002",
          buildOption: "\u751F\u6210\u9009\u9879"
        },
        rowProp: {
          colSize: "\u5217\u6570",
          col2: "\u4E24\u5217",
          col3: "\u4E09\u5217",
          col4: "\u56DB\u5217",
          col6: "\u516D\u5217",
          layout: "\u5E03\u5C40"
        },
        textProp: {
          name: "\u5185\u5BB9",
          alignTitle: "\u5BF9\u9F50\u65B9\u5F0F",
          alignLeft: "\u5C45\u5DE6",
          alignCenter: "\u5C45\u4E2D",
          alignRight: "\u5C45\u53F3",
          colorTitle: "\u5B57\u4F53\u989C\u8272",
          sizeTitle: "\u5B57\u4F53\u5927\u5C0F",
          boldTitle: "\u5B57\u4F53\u52A0\u7C97",
          fontNormal: "\u5E38\u89C4",
          fontBold: "\u52A0\u7C97"
        },
        subtableProp: {
          seqTitle: "\u5E8F\u53F7",
          showSeq: "\u663E\u793A\u5E8F\u53F7",
          showCheckbox: "\u5141\u8BB8\u591A\u9009",
          errSubDrag: "\u5B50\u8868\u4E0D\u652F\u6301\u8BE5\u63A7\u4EF6\uFF0C\u8BF7\u4F7F\u7528\u5176\u4ED6\u63A7\u4EF6",
          colPlace: "\u5C06\u63A7\u4EF6\u62D6\u62FD\u8FDB\u6765"
        },
        uploadProp: {
          limitFileCount: "\u6587\u4EF6\u6570\u91CF\u9650\u5236",
          limitFileSize: "\u6587\u4EF6\u5927\u5C0F\u9650\u5236",
          multiFile: "\u5141\u8BB8\u4E0A\u4F20\u591A\u4E2A\u6587\u4EF6",
          limitImgCount: "\u56FE\u7247\u6570\u91CF\u9650\u5236",
          limitImgSize: "\u56FE\u7247\u5927\u5C0F\u9650\u5236",
          multiImg: "\u5141\u8BB8\u4E0A\u4F20\u591A\u5F20\u56FE\u7247"
        }
      }
    },
    listDesign: {
      fieldSettingTab: "\u5B57\u6BB5\u8BBE\u7F6E",
      listSettingTab: "\u53C2\u6570\u8BBE\u7F6E",
      searchTitle: "\u67E5\u8BE2\u6761\u4EF6",
      listTitle: "\u5217\u8868\u5B57\u6BB5",
      searchField: "\u67E5\u8BE2\u5B57\u6BB5",
      listField: "\u5217\u8868\u5B57\u6BB5",
      activeBtn: {
        ActionButtonUpdate: "\u7F16\u8F91",
        ActionButtonDelete: "\u5220\u9664"
      },
      search: {
        addBtn: "\u7F16\u8F91",
        emptyText: "\u672A\u914D\u7F6E\u67E5\u8BE2\u6761\u4EF6",
        editPopupTitle: "\u7F16\u8F91\u67E5\u8BE2\u5B57\u6BB5"
      },
      searchPopup: {
        colTitle: "\u6807\u9898",
        saveBtn: "\u4FDD\u5B58"
      }
    },
    text: {
      copySuccess: "\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F",
      copyError: "\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u8BE5\u64CD\u4F5C"
    },
    countdown: {
      formats: {
        yyyy: "\u5E74",
        MM: "\u6708",
        dd: "\u5929",
        HH: "\u65F6",
        mm: "\u5206",
        ss: "\u79D2"
      }
    },
    plugins: {
      extendCellArea: {
        area: {
          mergeErr: "\u65E0\u6CD5\u5BF9\u5408\u5E76\u5355\u5143\u683C\u8FDB\u884C\u8BE5\u64CD\u4F5C",
          multiErr: "\u65E0\u6CD5\u5BF9\u591A\u91CD\u9009\u62E9\u533A\u57DF\u8FDB\u884C\u8BE5\u64CD\u4F5C",
          selectErr: "\u65E0\u6CD5\u64CD\u4F5C\u6307\u5B9A\u533A\u57DF\u7684\u5355\u5143\u683C",
          extendErr: "\u5982\u679C\u5EF6\u4F38\u7684\u533A\u57DF\u5305\u542B\u88AB\u5408\u5E76\u7684\u5355\u5143\u683C\uFF0C\u6240\u6709\u5408\u5E76\u7684\u5355\u5143\u683C\u9700\u5927\u5C0F\u76F8\u540C",
          pasteMultiErr: "\u65E0\u6CD5\u7C98\u8D34\uFF0C\u9700\u8981\u76F8\u540C\u5927\u5C0F\u7684\u590D\u5236\u7684\u533A\u57DF\u548C\u7C98\u8D34\u7684\u533A\u57DF\u624D\u80FD\u6267\u884C\u6B64\u64CD\u4F5C",
          cpInvalidErr: "\u8BE5\u64CD\u4F5C\u65E0\u6CD5\u8FDB\u884C\uFF0C\u60A8\u9009\u62E9\u7684\u533A\u57DF\u4E2D\u5B58\u5728\u88AB\u7981\u6B62\u7684\u5217\uFF08{0}\uFF09"
        },
        fnr: {
          title: "\u67E5\u627E\u548C\u66FF\u6362",
          findLabel: "\u67E5\u627E",
          replaceLabel: "\u66FF\u6362",
          findTitle: "\u67E5\u627E\u5185\u5BB9\uFF1A",
          replaceTitle: "\u66FF\u6362\u4E3A\uFF1A",
          tabs: {
            find: "\u67E5\u627E",
            replace: "\u66FF\u6362"
          },
          filter: {
            re: "\u6B63\u5219\u8868\u8FBE\u5F0F",
            whole: "\u5168\u8BCD\u5339\u914D",
            sensitive: "\u533A\u5206\u5927\u5C0F\u5199"
          },
          btns: {
            findNext: "\u67E5\u627E\u4E0B\u4E00\u4E2A",
            findAll: "\u67E5\u627E\u5168\u90E8",
            replace: "\u66FF\u6362",
            replaceAll: "\u66FF\u6362\u5168\u90E8",
            cancel: "\u53D6\u6D88"
          },
          header: {
            seq: "#",
            cell: "\u5355\u5143\u683C",
            value: "\u503C"
          },
          empty: "(\u7A7A\u503C)",
          reError: "\u65E0\u6548\u7684\u6B63\u5219\u8868\u8FBE\u5F0F",
          recordCount: "\u5DF2\u627E\u5230 {0} \u4E2A\u5355\u5143\u683C",
          notCell: "\u627E\u4E0D\u5230\u5339\u914D\u7684\u5355\u5143\u683C",
          replaceSuccess: "\u6210\u529F\u66FF\u6362 {0} \u4E2A\u5355\u5143\u683C"
        }
      },
      filterComplexInput: {
        menus: {
          fixedColumn: "\u51BB\u7ED3\u5217",
          fixedGroup: "\u51BB\u7ED3\u5206\u7EC4",
          cancelFixed: "\u53D6\u6D88\u51BB\u7ED3",
          fixedLeft: "\u51BB\u7ED3\u5DE6\u4FA7",
          fixedRight: "\u51BB\u7ED3\u53F3\u4FA7"
        },
        cases: {
          equal: "\u7B49\u4E8E",
          gt: "\u5927\u4E8E",
          lt: "\u5C0F\u4E8E",
          begin: "\u5F00\u5934\u662F",
          endin: "\u7ED3\u5C3E\u662F",
          include: "\u5305\u542B",
          isSensitive: "\u533A\u5206\u5927\u5C0F\u5199"
        }
      },
      filterCombination: {
        menus: {
          clearSort: "\u6E05\u9664\u6392\u5E8F",
          sortAsc: "\u5347\u5E8F",
          sortDesc: "\u964D\u5E8F",
          fixedColumn: "\u51BB\u7ED3\u5217",
          fixedGroup: "\u51BB\u7ED3\u5206\u7EC4",
          cancelFixed: "\u53D6\u6D88\u51BB\u7ED3",
          fixedLeft: "\u51BB\u7ED3\u5DE6\u4FA7",
          fixedRight: "\u51BB\u7ED3\u53F3\u4FA7",
          clearFilter: "\u6E05\u9664\u7B5B\u9009",
          textOption: "\u6587\u672C\u7B5B\u9009",
          numberOption: "\u6570\u503C\u7B5B\u9009"
        },
        popup: {
          title: "\u81EA\u5B9A\u4E49\u7B5B\u9009\u7684\u65B9\u5F0F",
          currColumnTitle: "\u5F53\u524D\u5217\uFF1A",
          and: "\u4E0E",
          or: "\u6216",
          describeHtml: "\u53EF\u7528 ? \u4EE3\u8868\u5355\u4E2A\u5B57\u7B26<br/>\u7528 * \u4EE3\u8868\u4EFB\u610F\u591A\u4E2A\u5B57\u7B26"
        },
        cases: {
          equal: "\u7B49\u4E8E",
          unequal: "\u4E0D\u7B49\u4E8E",
          gt: "\u5927\u4E8E",
          ge: "\u5927\u4E8E\u6216\u7B49\u4E8E",
          lt: "\u5C0F\u4E8E",
          le: "\u5C0F\u4E8E\u6216\u7B49\u4E8E",
          begin: "\u5F00\u5934\u662F",
          notbegin: "\u5F00\u5934\u4E0D\u662F",
          endin: "\u7ED3\u5C3E\u662F",
          notendin: "\u7ED3\u5C3E\u4E0D\u662F",
          include: "\u5305\u542B",
          exclude: "\u4E0D\u5305\u542B",
          between: "\u4ECB\u4E8E",
          custom: "\u81EA\u5B9A\u4E49\u7B5B\u9009",
          insensitive: "\u4E0D\u533A\u5206\u5927\u5C0F\u5199",
          isSensitive: "\u533A\u5206\u5927\u5C0F\u5199"
        },
        empty: "(\u7A7A\u767D)",
        notData: "\u65E0\u5339\u914D\u9879"
      }
    },
    pro: {
      area: {
        mergeErr: "\u65E0\u6CD5\u5BF9\u5408\u5E76\u5355\u5143\u683C\u8FDB\u884C\u8BE5\u64CD\u4F5C",
        multiErr: "\u65E0\u6CD5\u5BF9\u591A\u91CD\u9009\u62E9\u533A\u57DF\u8FDB\u884C\u8BE5\u64CD\u4F5C",
        extendErr: "\u5982\u679C\u5EF6\u4F38\u7684\u533A\u57DF\u5305\u542B\u88AB\u5408\u5E76\u7684\u5355\u5143\u683C\uFF0C\u6240\u6709\u5408\u5E76\u7684\u5355\u5143\u683C\u9700\u5927\u5C0F\u76F8\u540C",
        pasteMultiErr: "\u65E0\u6CD5\u7C98\u8D34\uFF0C\u9700\u8981\u76F8\u540C\u5927\u5C0F\u7684\u590D\u5236\u7684\u533A\u57DF\u548C\u7C98\u8D34\u7684\u533A\u57DF\u624D\u80FD\u6267\u884C\u6B64\u64CD\u4F5C"
      },
      fnr: {
        title: "\u67E5\u627E\u548C\u66FF\u6362",
        findLabel: "\u67E5\u627E",
        replaceLabel: "\u66FF\u6362",
        findTitle: "\u67E5\u627E\u5185\u5BB9\uFF1A",
        replaceTitle: "\u66FF\u6362\u4E3A\uFF1A",
        tabs: {
          find: "\u67E5\u627E",
          replace: "\u66FF\u6362"
        },
        filter: {
          re: "\u6B63\u5219\u8868\u8FBE\u5F0F",
          whole: "\u5168\u8BCD\u5339\u914D",
          sensitive: "\u533A\u5206\u5927\u5C0F\u5199"
        },
        btns: {
          findNext: "\u67E5\u627E\u4E0B\u4E00\u4E2A",
          findAll: "\u67E5\u627E\u5168\u90E8",
          replace: "\u66FF\u6362",
          replaceAll: "\u66FF\u6362\u5168\u90E8",
          cancel: "\u53D6\u6D88"
        },
        header: {
          seq: "#",
          cell: "\u5355\u5143\u683C",
          value: "\u503C"
        },
        empty: "(\u7A7A\u503C)",
        reError: "\u65E0\u6548\u7684\u6B63\u5219\u8868\u8FBE\u5F0F",
        recordCount: "\u5DF2\u627E\u5230 {0} \u4E2A\u5355\u5143\u683C",
        notCell: "\u627E\u4E0D\u5230\u5339\u914D\u7684\u5355\u5143\u683C",
        replaceSuccess: "\u6210\u529F\u66FF\u6362 {0} \u4E2A\u5355\u5143\u683C"
      }
    },
    renderer: {
      search: "\u641C\u7D22",
      cases: {
        equal: "\u7B49\u4E8E",
        unequal: "\u4E0D\u7B49\u4E8E",
        gt: "\u5927\u4E8E",
        ge: "\u5927\u4E8E\u6216\u7B49\u4E8E",
        lt: "\u5C0F\u4E8E",
        le: "\u5C0F\u4E8E\u6216\u7B49\u4E8E",
        begin: "\u5F00\u5934\u662F",
        notbegin: "\u5F00\u5934\u4E0D\u662F",
        endin: "\u7ED3\u5C3E\u662F",
        notendin: "\u7ED3\u5C3E\u4E0D\u662F",
        include: "\u5305\u542B",
        exclude: "\u4E0D\u5305\u542B",
        between: "\u4ECB\u4E8E",
        custom: "\u81EA\u5B9A\u4E49\u7B5B\u9009",
        insensitive: "\u4E0D\u533A\u5206\u5927\u5C0F\u5199",
        isSensitive: "\u533A\u5206\u5927\u5C0F\u5199"
      },
      combination: {
        menus: {
          clearSort: "\u6E05\u9664\u6392\u5E8F",
          sortAsc: "\u5347\u5E8F",
          sortDesc: "\u964D\u5E8F",
          fixedColumn: "\u51BB\u7ED3\u5217",
          fixedGroup: "\u51BB\u7ED3\u5206\u7EC4",
          cancelFixed: "\u53D6\u6D88\u51BB\u7ED3",
          fixedLeft: "\u51BB\u7ED3\u5230\u5DE6\u4FA7",
          fixedRight: "\u51BB\u7ED3\u5230\u53F3\u4FA7",
          clearFilter: "\u6E05\u9664\u7B5B\u9009",
          textOption: "\u6587\u672C\u7B5B\u9009",
          numberOption: "\u6570\u503C\u7B5B\u9009"
        },
        popup: {
          title: "\u81EA\u5B9A\u4E49\u7B5B\u9009\u7684\u65B9\u5F0F",
          currColumnTitle: "\u5F53\u524D\u5217\uFF1A",
          and: "\u4E0E",
          or: "\u6216",
          describeHtml: "\u53EF\u7528 ? \u4EE3\u8868\u5355\u4E2A\u5B57\u7B26<br/>\u7528 * \u4EE3\u8868\u4EFB\u610F\u591A\u4E2A\u5B57\u7B26"
        },
        empty: "(\u7A7A\u767D)",
        notData: "\u65E0\u5339\u914D\u9879"
      }
    }
  }
};
const Kl = async ({ option: t }) => {
  try {
    const n = await fetch(t.url).then((e) => e.blob());
    await tt.saveFile({
      filename: t.originalName,
      content: n
    }), tt.modal.message({
      content: "\u4E0B\u8F7D\u6210\u529F",
      status: "success"
    });
  } catch (n) {
    tt.modal.message({
      content: "\u4E0B\u8F7D\u5931\u8D25",
      status: "error"
    }), console.error(n);
  }
}, ft = {
  image: ["jpg", "jpeg", "png", "gif", "webp", "tiff", "bmp", "heic", "heif"],
  doc: ["txt", "html", "xml", "csv", "json", "odt", "rtf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "pdf"],
  audio: ["wav", "flac", "ape", "alac", "wavpack", "mp3", "m4a", "aac", "ogg", "opus", "au", "mmf", "aif"],
  video: ["mp4", "avi", "mov", "wmv", "mkv", "flv", "f4v", "swf", "rmvb", "mpg"]
}, Xl = [
  { label: "\u4E0D\u9650\u5236", value: "all" },
  { label: "\u56FE\u7247", value: "image" },
  { label: "\u6587\u6863", value: "doc" },
  { label: "\u97F3\u9891", value: "audio" },
  { label: "\u89C6\u9891", value: "video" },
  { label: "\u81EA\u5B9A\u4E49", value: "custom" }
], Ar = {};
Xl.forEach((t) => {
  Ar[t.value] = t;
});
const Ql = {
  key: 0,
  style: { "text-align": "left" }
}, Zl = "UploadEx", eu = Object.assign({
  name: Zl
}, {
  __name: "UploadEx",
  props: {
    formCreateInject: { type: Object, default: null },
    readonly: { type: Boolean, default: !1 },
    modelValue: { type: Array, default: () => [] },
    limitFileType: { type: String, default: "all" },
    limitFileExtName: { type: String, default: "" },
    limitSize: { type: Number, default: 100 },
    limitCount: { type: Number, default: 20 },
    showTip: { type: Boolean, default: !0 }
  },
  emits: ["update:modelValue"],
  setup(t, { emit: n }) {
    xr.setCurrent(3e3), tt.setI18n("zh-CN", Dr), tt.setLanguage("zh-CN");
    const e = n, r = t, i = (f) => {
      e("update:modelValue", f);
    }, a = ue(() => r.limitCount == null || r.limitCount <= 0 || r.limitCount == 1 ? !1 : r.multiple != null ? r.multiple : !0), o = ue(() => r.limitFileType == "image" ? "image" : "all"), l = ue(() => !r.limitFileType || r.limitFileType == "image" || r.limitFileType == "all" ? [] : r.limitFileType == "custom" ? r.limitFileExtName.split(",") : ft[r.limitFileType]), u = ue(() => r.limitFileType == "all" ? [] : r.limitFileType == "image" ? ft[r.limitFileType] : r.limitFileType == "custom" ? r.limitFileExtName ? r.limitFileExtName.split(",") : [] : ft[r.limitFileType]), s = ue(() => r.formCreateInject.preview);
    return (f, c) => (E(), W(Oe(Xr), ee({
      "key-field": "id",
      "name-field": "originalName",
      "type-field": "extName",
      "url-field": "url",
      "show-progress": !0,
      "auto-hidden-button": !0,
      "show-error-status": !0,
      "show-download-button": !0,
      "download-method": Oe(Kl),
      "image-types": Oe(ft).image
    }, f.$attrs, {
      multiple: a.value,
      readonly: s.value == !0 || t.readonly,
      "file-types": l.value,
      "limit-size": t.limitSize,
      "limit-count": t.limitCount,
      mode: o.value,
      "model-value": t.modelValue,
      "onUpdate:modelValue": i
    }), {
      tip: U(() => {
        var d;
        return [
          t.showTip ? (E(), k("div", Ql, [
            ne("div", null, Pe(t.limitFileType != "custom" && t.limitFileType != "all" ? ((d = Oe(Ar)[t.limitFileType]) == null ? void 0 : d.label) + "\uFF1A" : "") + " " + Pe(u.value && u.value.length > 0 ? "\u652F\u6301\xA0" + u.value.join("\uFF0C") + "\xA0\u6587\u4EF6\u7C7B\u578B\uFF1B" : "") + " " + Pe(t.limitSize ? "\u5355\u4E2A\u6587\u4EF6\u5927\u5C0F\u4E0D\u8D85\u8FC7" + t.limitSize + "M\uFF1B" : "") + " " + Pe(t.limitCount ? "\u6700\u591A\u53EF\u4E0A\u4F20" + t.limitCount + "\u4E2A\u6587\u4EF6\uFF1B" : ""), 1)
          ])) : _e("", !0)
        ];
      }),
      _: 1
    }, 16, ["download-method", "image-types", "multiple", "readonly", "file-types", "limit-size", "limit-count", "mode", "model-value"]));
  }
});
const Ye = {
  Add: (t, n) => {
    let e, r, i;
    try {
      e = t.toString().split(".")[1].length;
    } catch {
      e = 0;
    }
    try {
      r = n.toString().split(".")[1].length;
    } catch {
      r = 0;
    }
    return i = Math.pow(10, Math.max(e, r)), (t * i + n * i) / i;
  },
  Sub: (t, n) => {
    let e, r, i;
    try {
      e = t.toString().split(".")[1].length;
    } catch {
      e = 0;
    }
    try {
      r = n.toString().split(".")[1].length;
    } catch {
      r = 0;
    }
    i = Math.pow(10, Math.max(e, r));
    let a = e >= r ? e : r;
    return Number(((t * i - n * i) / i).toFixed(a));
  },
  Mul: (t, n) => {
    let e = 0, r = t.toString(), i = n.toString();
    try {
      e += r.split(".")[1].length;
    } catch {
    }
    try {
      e += i.split(".")[1].length;
    } catch {
    }
    return Number(r.replace(".", "")) * Number(i.replace(".", "")) / Math.pow(10, e);
  },
  Div: (t, n) => {
    let e = 0, r = 0;
    try {
      e = t.toString().split(".")[1].length;
    } catch {
    }
    try {
      r = n.toString().split(".")[1].length;
    } catch {
    }
    let i = Number(t.toString().replace(".", "")), a = Number(n.toString().replace(".", ""));
    return i / a * Math.pow(10, r - e);
  }
}, nt = {
  ADD: function(t, n) {
    return Ye.Add(t, n);
  },
  SUB: function(t, n) {
    return Ye.Sub(t, n);
  },
  MUL: function(t, n) {
    return Ye.Mul(t, n);
  },
  DIV: function(t, n) {
    return Ye.Div(t, n);
  },
  SUM: function(...t) {
    return (t || []).reduce((n, e) => Ye.Add(n, Array.isArray(e) ? nt.SUM(...e) : e || 0), 0);
  },
  MAX: function(...t) {
    const n = Array.isArray(t[0]) ? t[0] : t;
    return Math.max(...n.map((e) => parseFloat(e)).filter((e) => !isNaN(e)));
  },
  MIN: function(...t) {
    const n = Array.isArray(t[0]) ? t[0] : t;
    return Math.min(...n.map((e) => parseFloat(e)).filter((e) => !isNaN(e)));
  },
  ABS: function(t) {
    return parseFloat(Math.abs(t)) || 0;
  },
  AVG: function(...t) {
    const n = Array.isArray(t[0]) ? t[0] : t;
    return n.length ? Ye.Div(nt.SUM(n), n.length) : 0;
  },
  POWER: function(t, n) {
    return Math.pow(parseFloat(t), parseFloat(n));
  },
  RAND: function() {
    return Math.random();
  },
  CEIL: function(t) {
    return Math.ceil(parseFloat(t)) || 0;
  },
  FLOOR: function(t) {
    return Math.floor(parseFloat(t) || 0);
  },
  FIXED: function(t, n) {
    const e = Math.pow(10, n || 0);
    return (Math.floor(parseFloat(t) * e) / e).toFixed(n || 0);
  },
  ISNUMBER: function(t) {
    return t === "" || t === null ? !1 : !isNaN(Number(t));
  },
  PI: function() {
    return Number(Math.PI);
  },
  ROUND: function(t, n) {
    return t = parseFloat(t), isNaN(t) ? 0 : parseFloat(t.toFixed(parseFloat(n) || 0));
  },
  SQRT: function(t) {
    return Math.sqrt(parseFloat(t)) || 0;
  },
  TONUMBER: function(t) {
    return parseFloat(t) || 0;
  },
  NOW: function() {
    const t = new Date(), n = t.getFullYear(), e = ("0" + (t.getMonth() + 1)).slice(-2), r = ("0" + t.getDate()).slice(-2), i = ("0" + t.getHours()).slice(-2), a = ("0" + t.getMinutes()).slice(-2), o = ("0" + t.getSeconds()).slice(-2);
    return n + "-" + e + "-" + r + " " + i + ":" + a + ":" + o;
  },
  TODAY: function() {
    const t = new Date(), n = t.getFullYear(), e = ("0" + (t.getMonth() + 1)).slice(-2), r = ("0" + t.getDate()).slice(-2);
    return n + "-" + e + "-" + r;
  },
  YEAR: function(t) {
    return t ? new Date(t).getFullYear() : null;
  },
  MONTH: function(t) {
    return t ? new Date(t).getMonth() + 1 : null;
  },
  DAY: function(t) {
    return t ? new Date(t).getDate() : null;
  },
  HOUR: function(t) {
    return t ? new Date(t).getHours() : null;
  },
  MINUTE: function(t) {
    return t ? new Date(t).getMinutes() : null;
  },
  SECOND: function(t) {
    return t ? new Date(t).getSeconds() : null;
  },
  DIFFDAYS: function(t, n) {
    const e = new Date(t), r = new Date(n);
    return parseInt(Math.ceil(Math.abs(r.getTime() - e.getTime()) / (1e3 * 60 * 60 * 24)));
  },
  DIFFHOURS: function(t, n) {
    const e = new Date(t), r = new Date(n);
    return parseFloat(Math.abs(r.getTime() - e.getTime()) / (1e3 * 60 * 60)).toFixed(2);
  },
  DIFFMINUTES: function(t, n) {
    const e = new Date(t), r = new Date(n);
    return parseInt(Math.ceil(Math.abs(r.getTime() - e.getTime()) / (1e3 * 60)));
  },
  TIMESTAMP: function(t) {
    return Date.parse(t);
  },
  STARTSWITH: function(t, n) {
    return ("" + t).substring(0, ("" + n).length) === n;
  },
  EMPTY: function(t) {
    return me.empty(t);
  },
  NOTEMPTY: function(t) {
    return !me.empty(t);
  },
  LEN: function(t) {
    return Array.isArray(t) ? t.length : 0;
  },
  MOD: function(t, n) {
    return t = parseFloat(t), n = parseFloat(n), !t || !n || isNaN(t) || isNaN(n) ? 0 : t % n;
  },
  SLICELEFT: function(t, n) {
    return ("" + t).slice(0, Number(n) || 0);
  },
  SLICERIGHT: function(t, n) {
    return ("" + t).slice(Number(n) * -1);
  },
  TOLOWER: function(t) {
    return ("" + t).toLowerCase();
  },
  TOUPPER: function(t) {
    return ("" + t).toUpperCase();
  },
  INCLUDES: function(t, n) {
    return (t || "").indexOf(n || "");
  },
  REPLACE: function(t, n, e) {
    return (t || "").replace(n || "", e || "");
  },
  REPLACEALL: function(t, n, e) {
    return (t || "").replaceAll(n || "", e || "");
  },
  TRIM: function(t) {
    return (t || "").trim();
  },
  TOCHINSESAMOUNT: function(t) {
    let n = ["\u96F6", "\u58F9", "\u8D30", "\u53C1", "\u8086", "\u4F0D", "\u9646", "\u67D2", "\u634C", "\u7396"], e = ["", "\u4E07", "\u4EBF", "\u4E07\u4EBF", "\u4EBF\u4EBF"], r = ["", "\u62FE", "\u4F70", "\u4EDF"], i = ["\u89D2", "\u5206"];
    function a(d) {
      let p = "", m = "", g = 0, $ = !0;
      for (; d > 0; ) {
        let S = d % 10;
        S === 0 ? $ || ($ = !0, m = n[S] + m) : ($ = !1, p = n[S], p += r[g], m = p + m), g++, d = Math.floor(d / 10);
      }
      return m;
    }
    let o = 0, l = "", u = "", s = !1;
    if (t === 0)
      return n[0];
    let f = Math.floor(t), c = Math.round((t - f) * 100);
    for (; f > 0; ) {
      let d = f % 1e4;
      s && (u = n[0] + u), l = a(d), l += d !== 0 ? e[o] : e[0], u = l + u, s = d < 1e3 && d > 0, f = Math.floor(f / 1e4), o++;
    }
    return u && (u += "\u5143"), c > 0 ? (u += n[Math.floor(c / 10)] + i[0], c % 10 !== 0 && (u += n[c % 10] + i[1])) : u && (u += "\u6574"), u;
  },
  UNION: function(...t) {
    return (Array.isArray(t[0]) ? t[0] : t).filter((e, r, i) => i.indexOf(e) === r);
  },
  AND: function(...t) {
    return !!t.reduce((n, e) => n && e, !0);
  },
  OR: function(...t) {
    return !!t.reduce((n, e) => n || e, !1);
  },
  IF: function(t, n = !0, e = !1) {
    return t ? n : e;
  },
  DEFAULT: function(t, n) {
    return me.Undef(t) ? n : t;
  },
  CASE: function(...t) {
    for (let n = 0; n < t.length - 1; n += 2)
      if (t[n])
        return t[n + 1];
    return null;
  },
  COLUMN: function(t, n) {
    const e = [];
    return Array.isArray(t) && t.forEach(function(r) {
      Array.isArray(r) ? e.push(...nt.COLUMN(r, n)) : r && e.push(r[n]);
    }), e;
  },
  VALUE: function(t, n, e) {
    const r = ("" + n).split(".");
    let i = t;
    for (let a = 0; a < r.length; a++)
      if (vr(i, r[a]))
        i = i[r[a]];
      else
        return e;
    return i;
  },
  CONCAT: function(...t) {
    return "".concat(...t);
  },
  INTERSECTIONSET: function(t, n) {
    const e = [];
    for (let r = 0; r < t.length; r++) {
      const i = t[r];
      n.indexOf(i) !== -1 && e.indexOf(i) === -1 && e.push(i);
    }
    return e;
  },
  LIST: function(...t) {
    return t;
  },
  IN: function(t, n) {
    return (t || []).indexOf(n) > -1;
  },
  FALSE: function() {
    return !1;
  },
  TRUE: function() {
    return !0;
  },
  NOT: function(t) {
    return !t;
  },
  EQ: function(t, n) {
    return t === n;
  },
  GE: function(t, n) {
    return t >= n;
  },
  GT: function(t, n) {
    return t > n;
  },
  LE: function(t, n) {
    return t <= n;
  },
  LT: function(t, n) {
    return t < n;
  },
  NE: function(t, n) {
    return t !== n;
  }
}, ht = function(t, n, e) {
  return n.forEach((r) => {
    t.indexOf(r[e || "id"]) > -1 && t.splice(t.indexOf(r[e || "id"]), 1, r.label), me.trueArray(r.children) && ht(t, r.children, e);
  }), t;
}, tu = function(t, n) {
  return n.forEach((e) => {
    t.indexOf(e.value) > -1 && (t[t.indexOf(e.value)] = e.label);
  }), t;
};
function et(t) {
  if (t) {
    if (!Array.isArray(t))
      return [t];
  } else
    return [];
  return t;
}
function nu(t, n) {
  let e = n.rule.value;
  const r = n.$render.vNode.h, i = n.type, a = n.$handle.subForm[n.id], o = n.prop.readMode;
  if (n.prop.title.title && n.prop.title.title.trim() && (n.prop.title.title += "\uFF1A"), o === !1 || o === "custom" || !n.input || n.rule.subForm || (Array.isArray(a) ? a.length : a) || ["fcGroup", "fcSubForm", "tableForm", "stepForm", "nestedTableForm", "infiniteTableForm"].indexOf(n.trueType) > -1)
    return n.parser.render(t, n);
  if (["radio", "select", "checkbox"].indexOf(i) > -1)
    e = tu([...et(e)], n.prop.props.options || n.prop.props.formCreateInject.options || []).join(", ");
  else if (["timePicker", "datePicker", "slider"].indexOf(i) > -1)
    e = Array.isArray(e) ? e.join(" - ") : e;
  else if (i === "cascader")
    e = [...et(e)], Array.isArray(e[0]) || (e = [e]), e = e.map((l) => ht(l, n.prop.props.options || n.prop.props.formCreateInject.options || [], "value").join("/")).join(", ");
  else if (i === "elTransfer") {
    const l = [...et(e)];
    e = ht(l, n.prop.props.data || n.prop.props.formCreateInject.options || [], "key").join(", ");
  } else if (["tree", "elTreeSelect"].indexOf(i) > -1) {
    const l = n.prop.props.data || n.prop.props.formCreateInject.options || [];
    e = ht([...et(e)], l, i === "elTreeSelect" ? "value" : "id").join(", ");
  } else {
    if (i === "fcEditor" || i === "fcEditorEx" || o === "html")
      return r("div", { innerHTML: e });
    if (i === "upload" || o === "image")
      return e = et(e), r("div", { class: "_fc-upload" }, e.map(function(l) {
        return r("div", { class: "_fc-upload-preview" }, [
          r("el-image", { src: l, previewSrcList: e, previewTeleported: !0, fit: "cover" })
        ]);
      }));
    (i === "switch" || i === "el-switch") && (n.prop.props.activeValue != null || n.prop.props.inactiveValue != null) ? e = n.prop.props.activeValue === e ? "\u662F" : "\u5426" : typeof e == "boolean" && (e = e ? "\u662F" : "\u5426");
  }
  return r("span", { class: "_fc-read-view" }, ["" + (e == null ? "" : e)]);
}
const ru = (t, n) => zn({
  message: t,
  type: n || "info",
  customClass: "_fc-message-tip"
});
function iu(t) {
  const n = document.createElement("textarea");
  n.style.position = "fixed", n.style.top = 0, n.style.left = "-9999px", n.value = t, document.body.appendChild(n), n.focus(), n.select();
  try {
    document.execCommand("copy");
  } catch {
    console.log("Oops, unable to copy");
  }
  ru("\u5DF2\u590D\u5236!", "success"), document.body.removeChild(n);
}
const au = (t, n) => {
  let e = [t];
  const r = n.split(".");
  let i = 1;
  for (; r[i]; ) {
    let a = [];
    e.forEach((o) => {
      Object.values(o.ctxs).forEach((l) => {
        if (l.rule._fc_id === r[i - 1]) {
          const u = o.subForm[l.id];
          a.push(...Array.isArray(u) ? u : [u]);
        }
      });
    }), e = a.map((o) => o.rule[0].__fc__.$handle), i++;
  }
  return [e, r[i - 1]];
}, ct = (t, n, e) => {
  const r = t.vm.setupState.top.setupState.fc.$handle;
  let i = [t.$handle];
  t.$handle !== r && i.push(r);
  let a = n;
  n.indexOf(".") > -1 && ([i, a] = au(r, n)), i.forEach((o) => {
    Object.values(o.ctxs).forEach((l) => {
      l.rule._fc_id === a && e(l.rule, o.api);
    });
  });
}, Tr = {
  openModel(t, n) {
    n.api.open(t.model);
  },
  closeModel(t, n) {
    n.api.close(t.model);
  },
  hidden(t, n, e) {
    const r = typeof t.id == "string" ? [t.id] : t.id || [];
    let i = !!t.status;
    t.compute && (i = !!e.$handle.compute(n.self.__fc__, t.formula)), r.forEach((a) => {
      ct(e, a, (o) => {
        o.hidden = i;
      });
    });
  },
  disabled(t, n, e) {
    const r = typeof t.id == "string" ? [t.id] : t.id || [];
    let i = !!t.status;
    t.compute && (i = !!e.$handle.compute(n.self.__fc__, t.formula)), r.forEach((a) => {
      ct(e, a, (o) => {
        o.props || (o.props = {}), o.props.disabled = i;
      });
    });
  },
  resetFields(t, n) {
    n.api.top.resetFields();
  },
  clearFields(t, n) {
    n.api.top.coverValue({});
  },
  validate(t, n) {
    return n.api.top.validate();
  },
  validateFields(t, n, e) {
    const r = typeof t.id == "string" ? [t.id] : t.id || [], i = [];
    return r.forEach((a) => {
      ct(e, a, (o, l) => {
        o.field && i.push(l.validateField(o.field));
      });
    }), i.length ? Promise.all(i) : void 0;
  },
  submit(t, n) {
    return n.api.top.submit();
  },
  setValue(t, n, e) {
    (t.formData || []).forEach((r) => {
      let i = r.value;
      r.compute && (i = e.$handle.compute(n.self.__fc__, r.formula)), ct(e, r.id, (a) => {
        a.value = i;
      });
    });
  },
  fetch(t, n) {
    const { append: e, response: r, fetch: i } = t;
    return e && (i.data = { ...n.api.formData(), ...i.data || {} }), new Promise((a, o) => {
      n.api.fetch(t.fetch).then((l) => {
        r && n.api.setData(r, l), a(l);
      }).catch((l) => {
        o(l);
      });
    });
  },
  copy(t, n, e) {
    let r = t.content || "";
    t.compute && (r = e.$handle.compute(n.self.__fc__, t.formula)), iu(r);
  },
  callback(t, n) {
    return t.callback && t.callback(n);
  },
  message(t) {
    zn(t || {});
  }
};
function ou(t, n) {
  return t.reduce((e, r) => e.then(() => r(n)), Promise.resolve());
}
const lu = function(t) {
  return {
    name: "behavior",
    load(n, e) {
      const r = n.getValue(), i = {}, a = {};
      r && Object.keys(r).forEach((o) => {
        if (Array.isArray(r[o])) {
          const l = [];
          if (r[o].forEach((u) => {
            const { method: s, config: f, expression: c, stopPropagation: d, ignoreError: p } = u;
            l.push((m) => new Promise((g) => {
              if (c && t.$handle.compute(e.__fc__, c) === !1) {
                g();
                return;
              }
              const $ = (...R) => {
                (!d || t.$handle.compute(e.__fc__, d) !== !0) && g(...R);
              };
              let S;
              try {
                S = Tr[s](f || {}, m, t);
              } catch (R) {
                console.error(R), p !== !1 && $();
                return;
              }
              S && S.then ? S.then($).catch(() => {
                p !== !1 && $();
              }) : $(S);
            }));
          }), l.length) {
            const u = t.$handle.inject(e, function(s) {
              ou(l, s);
            }, e.inject || t.$handle.options.injectEvent);
            o.indexOf("hook_") > -1 ? a[o.replace("hook_", "")] = u : i[o] = u;
          }
        }
      }), n.getProp().on = i, n.getProp().hook = a;
    }
  };
}, uu = Object.assign || function(t) {
  for (let n, e = 1; e < arguments.length; e++)
    for (let r in n = arguments[e], n)
      Object.prototype.hasOwnProperty.call(n, r) && We(t, r, n[r]);
  return t;
};
function su() {
  return uu.apply(this, arguments);
}
function fu(t) {
  t.__proto__.setBehavior = (n) => {
    su(Tr, n);
  }, t.extendApi((n) => ({
    open(e, ...r) {
      (n.el(e) || n.top.el(e)).open(...r);
    },
    close(e) {
      e ? (n.el(e) || n.top.el(e)).close() : (n.top.bus.$emit("fc.closeDialog"), n !== n.top && n.bus.$emit("fc.closeDialog"));
    }
  }));
}
window._wangeditor_plugin_upload_attachment_isInit = window._wangeditor_plugin_upload_attachment_isInit == null ? !1 : window._wangeditor_plugin_upload_attachment_isInit;
const cu = (t) => {
  window._wangeditor_plugin_upload_attachment_isInit == !1 ? (ni.registerModule(ri), console.log(t + " \u53EA\u6267\u884C\u4E00\u6B21, Boot.registerModule(attachmentModule)"), window._wangeditor_plugin_upload_attachment_isInit = !0) : console.log(t + " \u5DF2\u7ECF\u6267\u884C\u4E86, Boot.registerModule(attachmentModule)");
};
G.parser().preview = nu;
function du(t) {
  Object.keys(nt).forEach((n) => {
    t.setFormula(n, nt[n]);
  }), fu(t), t.register("behavior", lu);
}
du(G);
G.component("FcSlot", Uo);
G.component("FcJson", zo);
G.component("DataTable", To);
G.component("FcCell", bl);
G.component("TableForm", ol);
G.component("StepForm", Jo);
G.component("FcValue", Lo);
G.component("FcTable", ko);
G.component("NestedTableForm", el);
G.component("InfiniteTableForm", rl);
G.component("FcDialog", fl);
G.component("FcDrawer", ml);
G.component("FcInlineForm", Xo);
G.component("AutoNumber", Cl);
G.component("RefTable", Vl);
G.component("RefTableField", Dl);
G.component("FcEditorEx", Wl);
G.component("UploadEx", eu);
cu("from elm.js");
export {
  G as default,
  du as useAdvanced
};
