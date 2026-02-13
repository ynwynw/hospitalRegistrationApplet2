// pages/edit/edit.js
const {
detail,
option,
update,
add,
list,
follow,
faceMatch,
session,
rubbish,
levelOption,
baiduIdentify
} = require("../../api/index.js")

const des = require('../../utils/des.js')
const utils = require("../../utils/index.js")

Page({

/**
* 页面的初始数据
*/
data: {
imgIcon: "../../static/upload.png",
editStatus: false,
baseURL:'',
sessionReadArr:[],

detailList: null,
id: "",
cross:"",
ruleForm:{},
userid:getApp().globalData.userInfo.id,
userInfo:getApp().globalData.userInfo,
ro:{
},

yishengzhanghao:"",
yishengmima:"",
yishengxingming:"",
zhaopian:"",
xingbieList:"男,女".split(','),
xingbieIndex:null,
keshiList:"${column.customize}".split(','),
keshiIndex:null,
guahaofei:"",
jiuzhendidian:"",
menzhenleixing:"",
keyuyueshijianisAll: false,
keyuyueshijianselectAllValue:[],
keyuyueshijianList:[],
lianxidianhua:"",
zhuanyelingyu:"",
sfsh: '待审核',
gongzuojingyan:"",
},


/**
* 生命周期函数--监听页面加载
*/
async onLoad(options) {
let userid
if (options?.id) {
this.setData({
editStatus: true
})


}
let nowTable = wx.getStorageSync("nowTable");
const res = await session(nowTable)
if(res.data.code==0){
getApp().globalData.userInfo=res?.data
userid = res?.data.id
this.setData({
userid
})

}

let baseURL =wx.getStorageSync('baseURL') + '/'
const id = getApp().globalData.detailId
this.setData({
refid:id,
baseURL
})
//人脸识别
this.setData({
xingbieList:  "男,女".split(',')
})

const keshires = await option('keshi/keshi')
keshires.data.unshift('请选择科室')
this.setData({
keshiList: keshires.data
})
const keyuyueshijianres = await option('keyuyueshijian/keyuyueshijian')
this.setData({
keyuyueshijianList: keyuyueshijianres.data
})


let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');
let refobjempty={}
for (var o in obj){

if(o=='yishengzhanghao'){
refobjempty["yishengzhanghao"]=obj[o]
ro.yishengzhanghao = true;
continue;
}else{
}


if(o=='yishengmima'){
refobjempty["yishengmima"]=obj[o]
ro.yishengmima = true;
continue;
}else{
}


if(o=='yishengxingming'){
refobjempty["yishengxingming"]=obj[o]
ro.yishengxingming = true;
continue;
}else{
}


if(o=='zhaopian'){
refobjempty['zhaopianPath']=baseURL+ obj[o].split(",")[0]
ro.zhaopian = true;
continue;
}else{
}


if(o=='xingbie'){
refobjempty["xingbie"]=obj[o]
ro.xingbie = true;
continue;
}else{
}


if(o=='keshi'){
refobjempty["keshi"]=obj[o]
ro.keshi = true;
continue;
}else{
}


if(o=='guahaofei'){
refobjempty["guahaofei"]=obj[o]
ro.guahaofei = true;
continue;
}else{
}


if(o=='jiuzhendidian'){
refobjempty["jiuzhendidian"]=obj[o]
ro.jiuzhendidian = true;
continue;
}else{
}


if(o=='menzhenleixing'){
refobjempty["menzhenleixing"]=obj[o]
ro.menzhenleixing = true;
continue;
}else{
}


if(o=='keyuyueshijian'){
refobjempty["keyuyueshijian"]=obj[o]
ro.keyuyueshijian = true;
continue;
}else{
}


if(o=='lianxidianhua'){
refobjempty["lianxidianhua"]=obj[o]
ro.lianxidianhua = true;
continue;
}else{
}


if(o=='zhuanyelingyu'){
refobjempty["zhuanyelingyu"]=obj[o]
ro.zhuanyelingyu = true;
continue;
}else{
}


if(o=='gongzuojingyan'){
refobjempty["gongzuojingyan"]=obj[o]
ro.gongzuojingyan = true;
continue;
}else{
}



}
let  statusColumnName=wx.getStorageSync('statusColumnName');
statusColumnName=statusColumnName.replace('[',"").replace(']',"");
this.setData({
ro,
cross:options?.cross,
statusColumnName
})
this.setData(refobjempty)
}

if(id){
// 如果上一级页面传递了id，获取改id数据信息
const   data=getApp().globalData.detailList
const  def_5= null  ;
this.data.xingbieList.map((v, index) => {
if (v == data.xingbie|| (v == def_5 && def_5 !=null)) {
this.setData({
xingbieIndex: index,
xingbie: v
})
}else if (this.data.xingbieList.length == 1) {
this.setData({
xingbieIndex: 0,
xingbie: v,
xingbieList:[def_5]
})
}
})


keshires.data.map((item, index) => {
if (item == data.keshi) {
this.setData({
keshiIndex: index,
keshi: item
})
}else if (this.data.keshiList.length == 1) {
this.setData({
keshiIndex: 0,
keshi: v
})
}
})




}else {
this.setData({
})
}



// ss读取
let sessionReadArr=[]
ro.guahaofei=true
ro.jiuzhendidian=true
ro.menzhenleixing=true
ro.keyuyueshijian=true
ro.lianxidianhua=true
ro.zhuanyelingyu=true
ro.gongzuojingyan=true

this.setData({
cross:options?.cross,
ro,
id,
sessionReadArr

})



},

getUUID () {
return new Date().getTime();
},
onUnload: function () {
console.log('页面被卸载，执行销毁操作');
},
onShow() {
},







//xingbie, 0
// 下拉变化
xingbieChange(e) {
this.setData({
xingbieIndex:  e.detail.value,
xingbie :this.data.xingbieList[e.detail.value]
})
},

//keshi, 0
// 下拉变化
keshiChange(e) {
this.setData({
keshiIndex:  e.detail.value,
keshi :this.data.keshiList[e.detail.value]
})
},









































uploadzhaopian() {
wx.chooseImage({
count: 1,
sizeType: ['compressed'],
sourceType: ['album', 'camera'],
success: async (res) => {
const tempFilePaths = res.tempFilePaths;
// 本地临时图片的路径
this.setData({
zhaopianPath: tempFilePaths[0]
})
let _this = this;
// 上传网络图片
const baseURL = wx.getStorageSync('baseURL')
wx.uploadFile({
url: `${baseURL}/file/upload`,
filePath: res.tempFilePaths[0],
name: 'file',
header: {
'Token': wx.getStorageSync('token')
},
success: (uploadFileRes) => {
let result = JSON.parse(uploadFileRes.data);
// result.file是上传成功为网络图片的名称
if (result.code == 0) {
    this.setData({
            zhaopian: 'file/' + result.file
    })
} else {
    wx.showToast({
        title: result.msg,
        icon: 'none',
        duration: 2000
    });
}
}
})

this.setData({
face: tempFilePaths[0]
});

}
})
},































































keyuyueshijianClick() {
this.setData({
registerContainerClass: "reMoveScroll" // 添加 "reMoveScroll" 类
});
this.selectComponent('#bottomFrame').showFrame();

},
keyuyueshijianonConfirm() {
this.setData({
registerContainerClass: "", // 移除 "reMoveScroll" 类
});

if (this.data.keyuyueshijianList.length == this.data.keyuyueshijianselectAllValue.length) {
this.setData({
keyuyueshijianisAll: true
})

} else {
this.setData({
keyuyueshijianisAll: false

})

}

console.log("selectAllValue", this.data.keyuyueshijianselectAllValue);
},
keyuyueshijianonCancel() {
//恢复选中的数据
wx.showToast({
icon: "none",
title: '点击了取消',
})
this.keyuyueshijianselectAll(false)
this.setData({
registerContainerClass: "", // 取消 "reMoveScroll" 类
keyuyueshijianisAll: false
});
console.log("取消", this.data.  keyuyueshijianselectAllValue);
},
keyuyueshijianselectAll(isAll) {
const data = this.data.keyuyueshijianList;
const selectAllValue = []
if (isAll) {
data.forEach(item => {
item.checked = true
selectAllValue.push(item.name)
});
this.setData({
keyuyueshijianList: data,
keyuyueshijianselectAllValue: selectAllValue
});
} else {
data.forEach(item => {
item.checked = false
});
selectAllValue.splice(0, selectAllValue.length)
//  this.setData({
//      isAll: false
//  })
this.setData({
keyuyueshijianList: data,
keyuyueshijianselectAllValue: selectAllValue
});
}

},
keyuyueshijian(e) {
const selectAllValue = e.detail.value
if (this.data.keyuyueshijianList?.length == selectAllValue?.length) {
this.setData({
isAll: true
})
console.log("全选");
} else {
this.setData({
isAll: false
})
}
this.setData({
keyuyueshijianselectAllValue:  selectAllValue,
})
},
keyuyueshijianchildAllChange(e) {
const isAll = e.detail.data
this.keyuyueshijianselectAll(isAll)
},
keyuyueshijianallChange(e) {
const selectAllValue = e.detail.value
if (this.data. keyuyueshijianList?.length == selectAllValue?.length) {
this.setData({
keyuyueshijianisAll: true
})
console.log("全选");
} else {
this.setData({
keyuyueshijianisAll: false
})
}
console.log("111selectAllValue", selectAllValue);

this.setData({
keyuyueshijianselectAllValue: selectAllValue,
})
},




















gongzuojingyanInput(e){
this.setData({
gongzuojingyan: e.detail.value // 每次输入变化时更新文本框的值
});},


















shhfInput(e){
this.setData({
shhf: e.detail.value // 每次输入变化时更新文本框的值
});},












async submit() {
let that = this
var query = wx.createSelectorQuery();
// 在 Page 中的某个方法中调用

query.select('#gongzuojingyan').boundingClientRect();
query.exec(function (res) {
//res就是 所有标签为v1的元素的信息 的数组
that.setData({
gongzuojingyan: res[0].dataset.info
})
})






















const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
yishengzhanghao: this.data. yishengzhanghao,
yishengmima: this.data. yishengmima,
yishengxingming: this.data. yishengxingming,
zhaopian:this.data.zhaopian?.replace(regex, ""),
xingbie: this.data. xingbie,
keshi: this.data. keshi,
guahaofei: this.data. guahaofei,
jiuzhendidian: this.data. jiuzhendidian,
menzhenleixing: this.data. menzhenleixing,
keyuyueshijian: this.data. keyuyueshijian,
lianxidianhua: this.data. lianxidianhua,
zhuanyelingyu: this.data. zhuanyelingyu,
sfsh:this.data.sfsh,
gongzuojingyan:this.data. gongzuojingyan,
}
const detailId= getApp().globalData.detailId
const tableName= `yisheng`

//跨表计算判断
var obj2;
var  ruleForm=obj
obj2 = ruleForm
this.data.refid==""? ruleForm['refid']= getApp().globalData.detailId:""
ruleForm['userid']=getApp().globalData.userInfo.id
var userInfo=getApp().globalData.userInfo


const sessionReadArr=this.data.sessionReadArr
const phonePattern = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
const mobilePattern = /^(?:\+?86)?1[3-9]\d{9}$/;
const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const idPattern = /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[1-2]\d|3[0-1])\d{3}[\dxX]$/;
const urlPattern = /^(http|https):\/\/[\w\-]+(\.[\w\-]+)+[/#?]?.*$/;

if(!this.data.yishengzhanghao ){
wx.showToast({
icon: "none",
title: `医生账号不能为空`,
})
return
}










if(!this.data.yishengmima ){
wx.showToast({
icon: "none",
title: `医生密码不能为空`,
})
return
}










if(!this.data.yishengxingming ){
wx.showToast({
icon: "none",
title: `医生姓名不能为空`,
})
return
}
























if(this.data.xingbieList[this.data.xingbieIndex]==undefined ){
wx.showToast({
icon: "none",
title: `性别不能为空`,
})
return
}









if(this.data.keshiList[this.data.keshiIndex]==undefined ){
wx.showToast({
icon: "none",
title: `科室不能为空`,
})
return
}










































const valuelianxidianhua = this.data.lianxidianhua;

if (!mobilePattern.test(valuelianxidianhua)) {
wx.showToast({
icon: "none",
title: `联系电话应输入手机格式`,
})
return
}














































//更新跨表属性
var crossuserid;
var crossrefid;
var crossoptnum;

if(this.data.cross) {
wx.setStorageSync('crossCleanType', true);
var statusColumnName = wx.getStorageSync('statusColumnName');
var statusColumnValue = wx.getStorageSync('statusColumnValue');
if (statusColumnName != '') {
obj2 = wx.getStorageSync('crossObj');
if (!statusColumnName.startsWith("[")) {
for (var o in obj2) {
if (statusColumnName.includes(o)){
obj2[o] = statusColumnValue;
}

}
var table = wx.getStorageSync('crossTable');
await update(table, obj2)
} else {

crossuserid =getApp().globalData.userInfo.id
crossrefid =  this.data.id
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.replace(/\[/, "").replace(/\]/, "");
}
}
}
this.data.cross ? (crossrefid = obj2.id, crossuserid =getApp().globalData.userInfo.id) : ""
ruleForm?.crossrefid==undefined? ( ruleForm["crossrefid"] = obj2.id, ruleForm["crossuserid"] =getApp().globalData.userInfo.id ): "";
    ruleForm?.shhf?ruleForm.shhf=this.data.shhf:''
if(crossrefid && crossuserid) {
ruleForm['crossuserid'] =obj2.id
ruleForm['crossrefid'] =getApp().globalData.userInfo.id

this.setData({
ruleForm
})
let params = {
page: 1,
limit: 10,
crossuserid: crossuserid,
crossrefid: crossrefid,
}
const tips = wx.getStorageSync('tips')
let corssRes = await list(`yisheng`, params)
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.match(/\d+/g);
if (corssRes.data.total >= parseInt(crossoptnum)) {
wx.showToast({
icon: "none",
title: tips,
})
wx.removeStorageSync('crossCleanType');
return ;
}
else {


//跨表计算
















if (ruleForm.id ) {
await update(`yisheng`, ruleForm)
}
else {
await add(`yisheng`, ruleForm)
}
}


}
else {


//跨表计算
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`yisheng`, ruleForm)
}
else {
await add(`yisheng`, ruleForm)
}
}
getApp().globalData.editorContent=''
wx.showToast({
title: '提交成功',
icon: "none"
})
const preId = getApp().globalData.detailId

if(table){
let res = await detail(table, preId)
if(res.code==0){
getApp().globalData.detailList = res.data
}

}



wx.navigateBack({
delta: 1,
complete: () => {
// 触发事件通知，传递需要更新的数据
const pages = getCurrentPages();
if (pages.length >= 1) {
const prePage = pages[pages.length - 1];
prePage.onLoad(); //
}
}
})













},
onHide() {

},

/**
* 生命周期函数--监听页面卸载
*/
onUnload() {

},


/**
* 页面相关事件处理函数--监听用户下拉动作
*/
onPullDownRefresh() {

},

/**
* 页面上拉触底事件的处理函数
*/
onReachBottom() {

},

/**
* 用户点击右上角分享
*/
onShareAppMessage() {

}
})