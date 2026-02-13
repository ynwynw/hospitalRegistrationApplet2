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
zhaopian:"",
keshi:"",
keyuyueriqi:"",
guahaofei:"",
yuyueshijian:"请选择时间",
showyuyueshijian:false,
jiuzhenzhuangtai: '未就诊',
yonghuzhanghao:"",
yonghuxingming:"",
shoujihaoma:"",
sfsh: '待审核',
yuyuezhuangtai: '已预约',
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
jiuzhenzhuangtaiList:  "已就诊,未就诊".split(',')
})

this.setData({
yuyuezhuangtaiList:  "已取消,已预约".split(',')
})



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
refobjempty["yuyuebianhao"]=this.getUUID()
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


if(o=='zhaopian'){
refobjempty['zhaopianPath']=baseURL+ obj[o].split(",")[0]
ro.zhaopian = true;
continue;
}else{
}


if(o=='keshi'){
refobjempty["keshi"]=obj[o]
ro.keshi = true;
continue;
}else{
}


if(o=='keyuyueriqi'){
refobjempty["keyuyueriqi"]=obj[o]
ro.keyuyueriqi = true;
continue;
}else{
}


if(o=='guahaofei'){
refobjempty["guahaofei"]=obj[o]
ro.guahaofei = true;
continue;
}else{
}


if(o=='yuyueshijian'){
refobjempty["yuyueshijian"]=obj[o]
ro.yuyueshijian = true;
continue;
}else{
}


if(o=='jiuzhenzhuangtai'){
refobjempty["jiuzhenzhuangtai"]=obj[o]
ro.jiuzhenzhuangtai = true;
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


if(o=='shoujihaoma'){
refobjempty["shoujihaoma"]=obj[o]
ro.shoujihaoma = true;
continue;
}else{
}





if(o=='yuyuezhuangtai'){
refobjempty["yuyuezhuangtai"]=obj[o]
ro.yuyuezhuangtai = true;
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
const  def_9=  "未就诊"  ;
this.data.jiuzhenzhuangtaiList.map((v, index) => {
if (v == data.jiuzhenzhuangtai|| (v == def_9 && def_9 !=null)) {
this.setData({
jiuzhenzhuangtaiIndex: index,
jiuzhenzhuangtai: v
})
}else if (this.data.jiuzhenzhuangtaiList.length == 1) {
this.setData({
jiuzhenzhuangtaiIndex: 0,
jiuzhenzhuangtai: v,
jiuzhenzhuangtaiList:[def_9]
})
}
})


const  def_16=  "已预约"  ;
this.data.yuyuezhuangtaiList.map((v, index) => {
if (v == data.yuyuezhuangtai|| (v == def_16 && def_16 !=null)) {
this.setData({
yuyuezhuangtaiIndex: index,
yuyuezhuangtai: v
})
}else if (this.data.yuyuezhuangtaiList.length == 1) {
this.setData({
yuyuezhuangtaiIndex: 0,
yuyuezhuangtai: v,
yuyuezhuangtaiList:[def_16]
})
}
})




const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
let  objtemp= {
detailList,
'ro.yuyuebianhao':true,
yuyuebianhao: data.yuyuebianhao ? data.yuyuebianhao  : this.getUUID(),
yishengzhanghao: data.yishengzhanghao,
yishengxingming: data.yishengxingming,
zhaopian:data?.zhaopian?.split(',')[0],
zhaopianPath:baseURL+data?.zhaopian?.split(',')[0],
keshi: data.keshi,
keyuyueriqi: data.keyuyueriqi,
guahaofei: data.guahaofei,
yuyueshijian:utils.getCurrentDate("yMDhms"),
yonghuzhanghao: data.yonghuzhanghao,
yonghuxingming: data.yonghuxingming,
shoujihaoma: data.shoujihaoma,
ispay: '未支付',

sfsh: '待审核',

shhf: data.shhf,
}
this.setData(objtemp);

//ss读取
let h = this.data
let c = this.data
this.setData({
});

}else {
this.setData({
yuyuebianhao: this.getUUID(),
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
let shoujihaoma= getApp().globalData.userInfo.shoujihaoma
ro.shoujihaoma=true
this.setData({
shoujihaoma,
})
sessionReadArr.push('shoujihaoma')
ro.jiuzhenzhuangtai=true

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
yuyueshijian:utils.getCurrentDate("yMDhms")
})









},







//jiuzhenzhuangtai, 0
// 下拉变化
jiuzhenzhuangtaiChange(e) {
this.setData({
jiuzhenzhuangtaiIndex:  e.detail.value,
jiuzhenzhuangtai :this.data.jiuzhenzhuangtaiList[e.detail.value]
})
},

//yuyuezhuangtai, 0
// 下拉变化
yuyuezhuangtaiChange(e) {
this.setData({
yuyuezhuangtaiIndex:  e.detail.value,
yuyuezhuangtai :this.data.yuyuezhuangtaiList[e.detail.value]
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




































































































shhfInput(e){
this.setData({
shhf: e.detail.value // 每次输入变化时更新文本框的值
});},





















async submit() {
let that = this
var query = wx.createSelectorQuery();








if(this.data.yuyueshijian?.includes("请选择") || this.data.yuyueshijian==""){
wx.showToast({
icon: "none",
title: `预约时间不能为空`,
})
return
}















const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
yuyuebianhao: this.data. yuyuebianhao,
yishengzhanghao: this.data. yishengzhanghao,
yishengxingming: this.data. yishengxingming,
zhaopian:this.data.zhaopian?.replace(regex, ""),
keshi: this.data. keshi,
keyuyueriqi: this.data. keyuyueriqi,
guahaofei: this.data. guahaofei,
yuyueshijian: this.data. yuyueshijian,
jiuzhenzhuangtai: this.data. jiuzhenzhuangtai,
yonghuzhanghao: this.data. yonghuzhanghao,
yonghuxingming: this.data. yonghuxingming,
shoujihaoma: this.data. shoujihaoma,
ispay: this.data.ispay ? this.data.ispay : "未支付",
sfsh:this.data.sfsh,
yuyuezhuangtai: this.data. yuyuezhuangtai,
}
const detailId= getApp().globalData.detailId
const tableName= `yuyueguahao`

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














































































if(this.data.jiuzhenzhuangtaiList[this.data.jiuzhenzhuangtaiIndex]==undefined ){
wx.showToast({
icon: "none",
title: `就诊状态不能为空`,
})
return
}































































if(this.data.yuyuezhuangtaiList[this.data.yuyuezhuangtaiIndex]==undefined ){
wx.showToast({
icon: "none",
title: `预约状态不能为空`,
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
let corssRes = await list(`yuyueguahao`, params)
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
await update(`yuyueguahao`, ruleForm)
}
else {
await add(`yuyueguahao`, ruleForm)
}
}


}
else {


//跨表计算
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`yuyueguahao`, ruleForm)
}
else {
await add(`yuyueguahao`, ruleForm)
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