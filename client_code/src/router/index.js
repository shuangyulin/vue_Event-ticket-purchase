import { createRouter, createWebHashHistory } from 'vue-router'
import index from '../views'
import home from '../views/pages/home.vue'
import login from '../views/pages/login.vue'
import newsList from '@/views/pages/news/list'
import messagesList from '@/views/pages/messages/list'
import forumList from '@/views/pages/forum/list'
import syslogList from '@/views/pages/syslog/list'
import syslogDetail from '@/views/pages/syslog/formModel'
import syslogAdd from '@/views/pages/syslog/formAdd'
import friendshipLinkList from '@/views/pages/friendshipLink/list'
import friendshipLinkDetail from '@/views/pages/friendshipLink/formModel'
import friendshipLinkAdd from '@/views/pages/friendshipLink/formAdd'
import yonghuList from '@/views/pages/yonghu/list'
import yonghuDetail from '@/views/pages/yonghu/formModel'
import yonghuAdd from '@/views/pages/yonghu/formAdd'
import yonghuRegister from '@/views/pages/yonghu/register'
import yonghuCenter from '@/views/pages/yonghu/center'
import saishifenleiList from '@/views/pages/saishifenlei/list'
import saishifenleiDetail from '@/views/pages/saishifenlei/formModel'
import saishifenleiAdd from '@/views/pages/saishifenlei/formAdd'
import saishixinxiList from '@/views/pages/saishixinxi/list'
import saishixinxiDetail from '@/views/pages/saishixinxi/formModel'
import saishixinxiAdd from '@/views/pages/saishixinxi/formAdd'
import storeupList from '@/views/pages/storeup/list'
import order_confirm from '@/views/pages/shop_order/confirm'
import ordersList from '@/views/pages/shop_order/list'

const routes = [{
		path: '/',
		redirect: '/index/home'
	},
	{
		path: '/index',
		component: index,
		children: [{
			path: 'home',
			component: home
		}
		, {
			path: 'newsList',
			component: newsList
		}
		, {
			path: 'messagesList',
			component: messagesList
		}
		, {
			path: 'forumList',
			component: forumList
		}
		, {
			path: 'syslogList',
			component: syslogList
		}, {
			path: 'syslogDetail',
			component: syslogDetail
		}, {
			path: 'syslogAdd',
			component: syslogAdd
		}
		, {
			path: 'friendshipLinkList',
			component: friendshipLinkList
		}, {
			path: 'friendshipLinkDetail',
			component: friendshipLinkDetail
		}, {
			path: 'friendshipLinkAdd',
			component: friendshipLinkAdd
		}
		, {
			path: 'yonghuList',
			component: yonghuList
		}, {
			path: 'yonghuDetail',
			component: yonghuDetail
		}, {
			path: 'yonghuAdd',
			component: yonghuAdd
		}
		, {
			path: 'yonghuCenter',
			component: yonghuCenter
		}
		, {
			path: 'saishifenleiList',
			component: saishifenleiList
		}, {
			path: 'saishifenleiDetail',
			component: saishifenleiDetail
		}, {
			path: 'saishifenleiAdd',
			component: saishifenleiAdd
		}
		, {
			path: 'saishixinxiList',
			component: saishixinxiList
		}, {
			path: 'saishixinxiDetail',
			component: saishixinxiDetail
		}, {
			path: 'saishixinxiAdd',
			component: saishixinxiAdd
		}
        , {
            path: 'storeupList',
            component: storeupList
        }
		, {
			path: 'order_confirm',
			component: order_confirm
		}
		, {
			path: 'ordersList',
			component: ordersList
		}
		]
	},
	{
		path: '/login',
		component: login
	}
	,{
		path: '/yonghuRegister',
		component: yonghuRegister
	}
]

const router = createRouter({
  history: createWebHashHistory(process.env.BASE_URL),
  routes
})

export default router
