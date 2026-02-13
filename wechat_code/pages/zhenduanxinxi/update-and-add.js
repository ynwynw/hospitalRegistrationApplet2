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

yuyuebianhao:"",
yishengzhanghao:"",
yishengxingming:"",
yonghuzhanghao:"",
yonghuxingming:"",
feiyongmingxi:"",
jiuzhenshijian:"请选择时间",
showjiuzhenshijian:false,
zhenduanwenti:"",
zhiliaofangan:"",
yaopinxinxi:"",
yizhu:"",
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


let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');
let refobjempty={}
for (var o in obj){

if(o=='yuyuebianhao'){
refobjempty["yuyuebianhao"]=obj[o]
ro.yuyuebianhao = true;
continue;
}else{
}


if(o=='yishengzhanghao'){
refobjempty["yishengzhanghao"]=obj[o]
ro.yishengzhanghao = true;
continue;
}else{
}


if(o=='yishengxingming'){
refobjempty["yishengxingming"]=obj[o]
ro.yishengxingming = true;
continue;
}else{
}


if(o=='yonghuzhanghao'){
refobjempty["yonghuzhanghao"]=obj[o]
ro.yonghuzhanghao = true;
continue;
}else{
}


if(o=='yonghuxingming'){
refobjempty["yonghuxingming"]=obj[o]
ro.yonghuxingming = true;
continue;
}else{
}


if(o=='jiwangbingshi'){
refobjempty["jiwangbingshi"]=obj[o]
ro.jiwangbingshi = true;
continue;
}else{
}


if(o=='zhenduanwenti'){
refobjempty["zhenduanwenti"]=obj[o]
ro.zhenduanwenti = true;
continue;
}else{
}


if(o=='zhiliaofangan'){
refobjempty["zhiliaofangan"]=obj[o]
ro.zhiliaofangan = true;
continue;
}else{
}


if(o=='jiuzhenxiangqing'){
refobjempty["jiuzhenxiangqing"]=obj[o]
ro.jiuzhenxiangqing = true;
continue;
}else{
}


if(o=='yaopinxinxi'){
refobjempty["yaopinxinxi"]=obj[o]
ro.yaopinxinxi = true;
continue;
}else{
}


if(o=='yizhu'){
refobjempty["yizhu"]=obj[o]
ro.yizhu = true;
continue;
}else{
}


if(o=='feiyongmingxi'){
refobjempty["feiyongmingxi"]=obj[o]
ro.feiyongmingxi = true;
continue;
}else{
}


if(o=='jiuzhenshijian'){
refobjempty["jiuzhenshijian"]=obj[o]
ro.jiuzhenshijian = true;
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


const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
let  objtemp= {
detailList,
yuyuebianhao: data.yuyuebianhao,
yishengzhanghao: data.yishengzhanghao,
yishengxingming: data.yishengxingming,
yonghuzhanghao: data.yonghuzhanghao,
yonghuxingming: data.yonghuxingming,
jiwangbingshi: data.jiwangbingshi,
zhenduanwenti: data.zhenduanwenti,
zhiliaofangan: data.zhiliaofangan,
jiuzhenxiangqing: data.jiuzhenxiangqing,
yaopinxinxi: data.yaopinxinxi,
yizhu: data.yizhu,
feiyongmingxi: data.feiyongmingxi,
jiuzhenshijian:utils.getCurrentDate("yMDhms"),
ispay: '未支付',

}
this.data.editStatus? getApp().globalData.editorContent=data.jiwangbingshi:""
this.data.editStatus? getApp().globalData.editorContent=data.jiuzhenxiangqing:""
this.setData(objtemp);

//ss读取
let h = this.data
let c = this.data
this.setData({
});

}else {
this.setData({
})
}



// ss读取
let sessionReadArr=[]
let yonghuzhanghao= getApp().globalData.userInfo.yonghuzhanghao
ro.yonghuzhanghao=true
this.setData({
yonghuzhanghao,
})
sessionReadArr.push('yonghuzhanghao')
let yonghuxingming= getApp().globalData.userInfo.yonghuxingming
ro.yonghuxingming=true
this.setData({
yonghuxingming,
})
sessionReadArr.push('yonghuxingming')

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













this.setData({
jiuzhenshijian:utils.getCurrentDate("yMDhms")
})


},











































































zhenduanwentiInput(e){
this.setData({
zhenduanwenti: e.detail.value // 每次输入变化时更新文本框的值
});},









zhiliaofanganInput(e){
this.setData({
zhiliaofangan: e.detail.value // 每次输入变化时更新文本框的值
});},


















yaopinxinxiInput(e){
this.setData({
yaopinxinxi: e.detail.value // 每次输入变化时更新文本框的值
});},









yizhuInput(e){
this.setData({
yizhu: e.detail.value // 每次输入变化时更新文本框的值
});},







































async submit() {
let that = this
var query = wx.createSelectorQuery();
// 在 Page 中的某个方法中调用

query.select('#zhenduanwenti').boundingClientRect();
query.exec(function (res) {
//res就是 所有标签为v1的元素的信息 的数组
that.setData({
zhenduanwenti: res[0].dataset.info
})
})
// 在 Page 中的某个方法中调用

query.select('#zhiliaofangan').boundingClientRect();
query.exec(function (res) {
//res就是 所有标签为v1的元素的信息 的数组
that.setData({
zhiliaofangan: res[0].dataset.info
})
})
// 在 Page 中的某个方法中调用

query.select('#yaopinxinxi').boundingClientRect();
query.exec(function (res) {
//res就是 所有标签为v1的元素的信息 的数组
that.setData({
yaopinxinxi: res[0].dataset.info
})
})
// 在 Page 中的某个方法中调用

query.select('#yizhu').boundingClientRect();
query.exec(function (res) {
//res就是 所有标签为v1的元素的信息 的数组
that.setData({
yizhu: res[0].dataset.info
})
})













if(this.data.jiuzhenshijian?.includes("请选择") || this.data.jiuzhenshijian==""){
wx.showToast({
icon: "none",
title: `就诊时间不能为空`,
})
return
}








const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
yuyuebianhao: this.data. yuyuebianhao,
yishengzhanghao: this.data. yishengzhanghao,
yishengxingming: this.data. yishengxingming,
yonghuzhanghao: this.data. yonghuzhanghao,
yonghuxingming: this.data. yonghuxingming,
jiwangbingshi: getApp().globalData.editorContent,
jiuzhenxiangqing: getApp().globalData.editorContent,
feiyongmingxi: this.data. feiyongmingxi,
jiuzhenshijian: this.data. jiuzhenshijian,
ispay: this.data.ispay ? this.data.ispay : "未支付",
zhenduanwenti:this.data. zhenduanwenti,
zhiliaofangan:this.data. zhiliaofangan,
yaopinxinxi:this.data. yaopinxinxi,
yizhu:this.data. yizhu,
}
const detailId= getApp().globalData.detailId
const tableName= `zhenduanxinxi`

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























































let jiwangbingshi=  getApp().globalData.editorContent
ruleForm['jiwangbingshi']=getApp().globalData.editorContent
if(jiwangbingshi==='' ){
wx.showToast({
icon: "none",
title: `既往病史不能为空`,
})
return
}




























let jiuzhenxiangqing=  getApp().globalData.editorContent
ruleForm['jiuzhenxiangqing']=getApp().globalData.editorContent
if(jiuzhenxiangqing==='' ){
wx.showToast({
icon: "none",
title: `就诊详情不能为空`,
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
let corssRes = await list(`zhenduanxinxi`, params)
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
await update(`zhenduanxinxi`, ruleForm)
}
else {
await add(`zhenduanxinxi`, ruleForm)
}
}


}
else {


//跨表计算
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`zhenduanxinxi`, ruleForm)
}
else {
await add(`zhenduanxinxi`, ruleForm)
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