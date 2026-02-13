
const dateUtils = require('../../utils/defautils')
const utils = require("../../utils/index.js")
const {
SendverificationCode,
register,
option,
    smscode,
follow
} = require('../../api/login.js')
const {
    levelOption,
    sheng,
} = require('../../api/index.js')
Page({
data: {
     yishengzhanghao:'',
     yishengmima:'',
     yishengxingming:'',
    zhaopian:'',
    tempPathzhaopian:'../../static/upload.png',
xingbieList:"男,女".split(','),
xingbieIndex:0,
     keshi:'',
     guahaofei:'',
     jiuzhendidian:'',
     menzhenleixing:'',
     keyuyueshijian:'',
     lianxidianhua:'',
     zhuanyelingyu:'',
     gongzuojingyan:'',
     shhf:'',

    registerContainerClass: "",

},

async onLoad() {


















},
onUnload() {
},
async onShow() {





    this.setData({
            xingbieList:  "男,女".split(',')
    })



    const  keshi = await option('keshi/keshi')
    this.setData({
            keshiList: keshi.data
    })




    const keyuyueshijianRes = await option('/keyuyueshijian/keyuyueshijian')

  const keyuyueshijianList = keyuyueshijianRes.data.map(v => {
  return {
      name: v,
      check: false
  }
  })
  this.setData({
          keyuyueshijianList
  })






},







async  register(){
if (this.data.yishengzhanghao == "") {
wx.showToast({
title: '请输入医生账号',
icon: "none"
})
return;
}
if (this.data.yishengmima == "") {
wx.showToast({
title: '请输入医生密码',
icon: "none"
})
return;
}
if (this.data.yishengmima2=="") {
wx.showToast({
title: '请输入确认医生密码',
icon: "none"
})
return;
}
if (this.data.yishengmima !== this.data.yishengmima2) {
wx.showToast({
title: '医生密码与确认医生密码不一致!!',
icon: "none"
})
return;
}
if (this.data.lianxidianhua == "") {
wx.showToast({
title: '请输入联系电话',
icon: "none"
})
return;
}
        if (!utils.validata("lianxidianhua",this.data.lianxidianhua)) {
        wx.showToast({
            title: '请输入有效联系电话',
            icon: 'none'
        })
        return;
    }



















    const regex = new RegExp(wx.getStorageSync("baseURL"), "g");
  const resultObj={
        yishengzhanghao:this.data.yishengzhanghao,
        yishengmima:this.data.yishengmima,
        yishengxingming:this.data.yishengxingming,
        zhaopian:this.data.zhaopian.replace(regex, ""),
        xingbie: this.data.xingbieList?.length ? this.data.xingbieList[this.data.xingbieIndex] : "",
        keshi: this.data.keshiList?.length ? this.data.keshiList[this.data.keshiIndex] : "",
        guahaofei:this.data.guahaofei,
        jiuzhendidian:this.data.jiuzhendidian,
        menzhenleixing:this.data.menzhenleixing,
        keyuyueshijian:this.data.keyuyueshijianselectAllValue,
        lianxidianhua:this.data.lianxidianhua,
        zhuanyelingyu:this.data.zhuanyelingyu,
        gongzuojingyan:this.data.gongzuojingyan,
        shhf:this.data.shhf,
  }
    const name="yishengzhanghao"
    const password="yishengmima"
    const res = await register("yisheng", name, this.data[name],password , this.data[password], resultObj)
if (res.code == 0) {
wx.navigateTo({
url: '../login/login',
})
} else {
wx.showToast({
title: res.msg,
icon: "none"
})
}

}



});