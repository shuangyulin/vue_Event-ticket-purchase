	import {
		createRouter,
		createWebHashHistory
	} from 'vue-router'
	import news from '@/views/news/list'
	import discussforum from '@/views/discussforum/list'
	import syslog from '@/views/syslog/list'
	import discusssaishixinxi from '@/views/discusssaishixinxi/list'
	import storeup from '@/views/storeup/list'
	import users from '@/views/users/list'
	import forum from '@/views/forum/list'
	import yonghu from '@/views/yonghu/list'
	import saishifenlei from '@/views/saishifenlei/list'
	import chat from '@/views/chat/list'
	import friendshipLink from '@/views/friendshipLink/list'
	import messages from '@/views/messages/list'
	import orders from '@/views/orders/list'
	import config from '@/views/config/list'
	import saishixinxi from '@/views/saishixinxi/list'
	import usersCenter from '@/views/users/center'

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
			path: '/usersCenter',
			name: '管理员个人中心',
			component: usersCenter
		}
		,{
			path: '/news',
			name: '公告资讯',
			component: news
		}
		,{
			path: '/discussforum',
			name: '论坛交流-评论',
			component: discussforum
		}
		,{
			path: '/syslog',
			name: '操作日志',
			component: syslog
		}
		,{
			path: '/discusssaishixinxi',
			name: '赛事信息评论-评论',
			component: discusssaishixinxi
		}
		,{
			path: '/storeup',
			name: '我的收藏',
			component: storeup
		}
		,{
			path: '/users',
			name: '管理员',
			component: users
		}
		,{
			path: '/forum',
			name: '我的发布',
			component: forum
		}
		,{
			path: '/yonghu',
			name: '用户',
			component: yonghu
		}
		,{
			path: '/saishifenlei',
			name: '赛事分类',
			component: saishifenlei
		}
		,{
			path: '/chat',
			name: '客服聊天',
			component: chat
		}
		,{
			path: '/friendshipLink',
			name: '友情链接',
			component: friendshipLink
		}
		,{
			path: '/messages',
			name: '反馈建议',
			component: messages
		}
		,{
			path: '/orders',
			name: '订单管理',
			component: orders
		}
		,{
			path: '/config',
			name: '轮播图',
			component: config
		}
		,{
			path: '/saishixinxi',
			name: '赛事信息',
			component: saishixinxi
		}
		]
	},
]

const router = createRouter({
	history: createWebHashHistory(process.env.BASE_URL),
	routes
})

export default router
