const config = {
    get() {
        return {
            url : process.env.VUE_APP_BASE_API_URL + process.env.VUE_APP_BASE_API + '/',
            name: process.env.VUE_APP_BASE_API,
			menuList:[
				{
					name: '赛事信息',
					icon: '',
					child:[

						{
							name:'赛事信息',
							url:'/index/saishixinxiList'
						},
					]
				},
				{
					name: '反馈建议',
					icon: '',
					child:[

						{
							name:'反馈建议',
							url:'/index/messagesList'
						},
					]
				},
				{
					name: '论坛交流',
					icon: 'icon-common17',
					child:[

						{
							name:'论坛交流',
							url:'/index/forumList'
						},
					]
				},
				{
					name: '公告资讯',
					icon: '',
					child:[

						{
							name:'公告资讯',
							url:'/index/newsList'
						},
					]
				},
				{
					name: '客服聊天',
					icon: '',
					child:[
						{
							name:'客服聊天',
							url:'chat'
						},
					]
				},
			]
        }
    },
    getProjectName(){
        return {
            projectName: "基于B/S架构的球类赛事发布和在线购票系统"
        } 
    }
}
export default config
