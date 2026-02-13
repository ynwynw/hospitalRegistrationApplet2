	import {
		createRouter,
		createWebHashHistory
	} from 'vue-router'
	import news from '@/views/news/list'
	import zhenduanxinxi from '@/views/zhenduanxinxi/list'
	import yuyueguahao from '@/views/yuyueguahao/list'
	import quxiaoyuyue from '@/views/quxiaoyuyue/list'
	import yonghu from '@/views/yonghu/list'
	import keshi from '@/views/keshi/list'
	import yisheng from '@/views/yisheng/list'
	import config from '@/views/config/list'
	import users from '@/views/users/list'
	import keyuyueshijian from '@/views/keyuyueshijian/list'
	import yishengRegister from '@/views/yisheng/register'
	import yishengCenter from '@/views/yisheng/center'

export const routes = [{
		path: '/login',
		name: 'login',
		component: () => import('../views/login.vue')
	},{
		path: '/',
		name: '首页',
		component: () => import('../views/index'),
		children: [{
			path: '/',
			name: '首页',
			component: () => import('../views/HomeView.vue'),
			meta: {
				affix: true
			}
		}, {
			path: '/updatepassword',
			name: '修改密码',
			component: () => import('../views/updatepassword.vue')
		}
		
		,{
			path: '/yishengCenter',
			name: '医生个人中心',
			component: yishengCenter
		}
		,{
			path: '/news',
			name: '系统公告',
			component: news
		}
		,{
			path: '/zhenduanxinxi',
			name: '诊断信息',
			component: zhenduanxinxi
		}
		,{
			path: '/yuyueguahao',
			name: '预约挂号',
			component: yuyueguahao
		}
		,{
			path: '/quxiaoyuyue',
			name: '取消预约',
			component: quxiaoyuyue
		}
		,{
			path: '/yonghu',
			name: '用户',
			component: yonghu
		}
		,{
			path: '/keshi',
			name: '科室',
			component: keshi
		}
		,{
			path: '/yisheng',
			name: '医生',
			component: yisheng
		}
		,{
			path: '/config',
			name: '轮播图',
			component: config
		}
		,{
			path: '/users',
			name: '管理员',
			component: users
		}
		,{
			path: '/keyuyueshijian',
			name: '可预约时间',
			component: keyuyueshijian
		}
		]
	},
	{
		path: '/yishengRegister',
		name: '医生注册',
		component: yishengRegister
	},
]

const router = createRouter({
	history: createWebHashHistory(process.env.BASE_URL),
	routes
})

export default router
