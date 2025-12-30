<template>
	<div>
		<div class="home_box">
			<!-- 赛事信息推荐 -->
			<div class="recomList_view">
				<div class="recomList_title">
                    <span>赛事信息推荐</span>
                </div>
				<div class="recommend_list_three">
					<div class="item_left">
						<div class="item_left_top animation_box" v-if="saishixinxiRecomList.length>0" @click="detailClick('saishixinxi',saishixinxiRecomList[0].id)">
							<div class="recommend_img_box">
								<img class="recommend_img" v-if="isHttp(saishixinxiRecomList[0].tupian)" :src="saishixinxiRecomList[0].tupian.split(',')[0]" alt="">
								<img class="recommend_img" v-else :src="saishixinxiRecomList[0].tupian?$config.url + saishixinxiRecomList[0].tupian.split(',')[0]:''" alt="">
							</div>
							<div class="recommend_content">
								<div class='recommend_title'>
									赛事名称：{{saishixinxiRecomList[0].saishimingcheng}}
								</div>
							</div>
						</div>
						<div class="item_left_bottom animation_box" v-if="saishixinxiRecomList.length>1" @click="detailClick('saishixinxi',saishixinxiRecomList[1].id)">
							<div class="recommend_img_box">
								<img class="recommend_img" v-if="isHttp(saishixinxiRecomList[1].tupian)" :src="saishixinxiRecomList[1].tupian.split(',')[0]" alt="">
								<img class="recommend_img" v-else :src="saishixinxiRecomList[1].tupian?$config.url + saishixinxiRecomList[1].tupian.split(',')[0]:''" alt="">
							</div>
							<div class="recommend_content">
								<div class='recommend_title'>
									赛事名称：{{saishixinxiRecomList[1].saishimingcheng}}
								</div>
							</div>
						</div>
					</div>
					<div class="item_center animation_box" v-if="saishixinxiRecomList.length>2" @click="detailClick('saishixinxi',saishixinxiRecomList[2].id)">
						<div class="recommend_img_box">
							<img class="recommend_img" v-if="isHttp(saishixinxiRecomList[2].tupian)" :src="saishixinxiRecomList[2].tupian.split(',')[0]" alt="">
							<img class="recommend_img" v-else :src="saishixinxiRecomList[2].tupian?$config.url + saishixinxiRecomList[2].tupian.split(',')[0]:''" alt="">
						</div>
						<div class="recommend_content">
							<div class='recommend_title'>
								赛事名称：{{saishixinxiRecomList[2].saishimingcheng}}
							</div>
						</div>
					</div>
					<div class="item_right">
						<div class="item_right_top animation_box" v-if="saishixinxiRecomList.length>3" @click="detailClick('saishixinxi',saishixinxiRecomList[3].id)">
							<div class="recommend_img_box">
								<img class="recommend_img" v-if="isHttp(saishixinxiRecomList[3].tupian)" :src="saishixinxiRecomList[3].tupian.split(',')[0]" alt="">
								<img class="recommend_img" v-else :src="saishixinxiRecomList[3].tupian?$config.url + saishixinxiRecomList[3].tupian.split(',')[0]:''" alt="">
							</div>
							<div class="recommend_content">
								<div class='recommend_title'>
									赛事名称：{{saishixinxiRecomList[3].saishimingcheng}}
								</div>
							</div>
						</div>
						<div class="item_right_bottom animation_box" v-if="saishixinxiRecomList.length>4" @click="detailClick('saishixinxi',saishixinxiRecomList[4].id)">
							<div class="recommend_img_box">
								<img class="recommend_img" v-if="isHttp(saishixinxiRecomList[4].tupian)" :src="saishixinxiRecomList[4].tupian.split(',')[0]" alt="">
								<img class="recommend_img" v-else :src="saishixinxiRecomList[4].tupian?$config.url + saishixinxiRecomList[4].tupian.split(',')[0]:''" alt="">
							</div>
							<div class="recommend_content">
								<div class='recommend_title'>
									赛事名称：{{saishixinxiRecomList[4].saishimingcheng}}
								</div>
							</div>
						</div>
					</div>
				</div>
				<div class="recommend_more_view" @click="moreClick('saishixinxi')">
					<span class="recommend_more_text">查看更多</span>
				</div>
			</div>
			<!-- 公告资讯 -->
			<div class="newsList_view">
				<div class="ntitle"> <div class="n1">公告资讯</div> </div>
				
				    <div class="nlist">
				         <ul> 
				        <li v-for="(item,index) in newsList" :key="index" @click="newsDetailClick(item)">
				          
				          <div class="infobox">
				            <div class="nam">{{item.title}}</div>
				            <div class="info">{{item.introduction}}</div>
				            <div class="tim">{{moment(item.addtime).format('YYYY-MM-DD')}}</div>
				          </div>
				          
				          <div class="imgbox">
				                <img :src="item.imgUrl" >
				            </div>
				          
				        </li>
				         </ul> 
				    </div>
				
				<div class="nmore" @click="moreClick('news')" style="cursor: pointer">查看更多</div>
			</div>

			<!--友情链接-->
			<div class="friendLink" v-if="friendLinkList && friendLinkList.length">
				<div class="title-wrapper">
					<div>友情链接</div>
				</div>
				<div class="list">
					<div class="item" v-for="(item,index) in friendLinkList" :key="index" @click="friendlinkClick(item.linkUrl)">
						<img class="img" :src="item.linkImage?($config.url + item.linkImage.split(',')[0]): ''">
						<div class="name">{{item.linkName}}</div>
					</div>
				</div>
			</div>
		</div>
		<formModel ref="newsFormModelRef"></formModel>
	</div>
</template>

<script setup>
	import {
		ref,
		getCurrentInstance
	} from 'vue';
	import moment from 'moment'
	import {
		useRouter
	} from 'vue-router';
	const context = getCurrentInstance()?.appContext.config.globalProperties;
	const router = useRouter()
	//赛事信息推荐
	const saishixinxiRecomList = ref([])
	const getsaishixinxiRecomList = () => {
		let autoSortUrl = 'saishixinxi/autoSort'
		if(context?.$toolUtil.storageGet('frontToken')){
			autoSortUrl = "saishixinxi/autoSort2"
		}
		let params = {
			page: 1,
			limit: 5
		}
		context?.$http({
			url: autoSortUrl,
			method: 'get',
			params: params
		}).then(res => {
			saishixinxiRecomList.value = res.data.data.list
			saishixinxiRecomList.value.forEach(item=>{
				if(!isHttp(item.tupian)){
					item.imgUrls = item.tupian.split(',').map(item=>context.$config.url+item)
				}
			})
		})
	}
	//公告资讯弹窗
	import formModel from './news/formModel'
	const newsFormModelRef = ref(null)
	//公告资讯
	const newsList = ref([])
	const getNewsList = () => {
		context?.$http({
			url: 'news/list',
			method: 'get',
			params:{
				page:1,
				limit: 3
			}
		}).then(res=>{
			newsList.value = res.data.data.list
			newsList.value.forEach(item=>{
				if(!isHttp(item.picture)){
					item.imgUrl=context.$config.url+item.picture.split(',')[0]
				}
			})
		})
	}
	const newsDetailClick = (item) => {
		if (item && item.id){
			newsFormModelRef.value.init(item.id)
		}
	}
	// 友情链
	const friendLinkList = ref([])
	const getFriendLinkList = ()=>{
		context.$http.get('friendshiplink/list', {
            params:{
                page: 1,
                limit: 8,
                sort:'id',
                order:'desc'
            }
        }).then(res => {
			if(res.data.code == 0) {
				friendLinkList.value = res.data.data.list
			}
		})
	}
	const friendlinkClick = (url)=>{
		if(url){
			window.open(url)
		}
	}
	//判断图片链接是否带http
	const isHttp = (str) => {
        return str && str.substr(0,4)=='http';
    }
	//跳转详情
	const detailClick = (table,id) => {
		router.push(`/index/${table}Detail?id=${id}`)
	}
	const moreClick = (table) => {
		router.push(`/index/${table}List`)
	}
	const init = () => {
		//赛事信息推荐
		getsaishixinxiRecomList()
		//公告资讯
		getNewsList()
		getFriendLinkList()
	}
	init()
</script>

<style lang="scss">
	.home_box {
	}

	// 推荐
	.recomList_view {
		.recomList_title {
		}
		// list
		.recommend_list_three {
			display: flex;
			justify-content: space-between;
			// 左边盒子
			.item_left {
				margin: 0 0px 0 0;
				width: calc(30% - 20px);
				// 左上
				.item_left_top {
					cursor: pointer;
					margin: 0 0 20px;
					width: 100%;
					position: relative;
					.recommend_img_box {
						.recommend_img {
							border-radius: 10px;
							object-fit: cover;
							width: 100%;
							height: 300px;
						}
					}
					.recommend_content {
						border-radius: 10px;
						z-index: 1002;
						color: #fff;
						left: 0;
						bottom: 0;
						background: rgba(0,0,0,.3);
						width: 100%;
						line-height: 3;
						position: absolute;
						text-align: center;
						.recommend_title {
						}
					}
				}
				// 左下
				.item_left_bottom {
					cursor: pointer;
					width: 100%;
					position: relative;
					.recommend_img_box {
						.recommend_img {
							border-radius: 10px;
							object-fit: cover;
							width: 100%;
							height: 300px;
						}
					}
					.recommend_content {
						border-radius: 10px;
						z-index: 1002;
						color: #fff;
						left: 0;
						bottom: 0;
						background: rgba(0,0,0,.3);
						width: 100%;
						line-height: 3;
						position: absolute;
						text-align: center;
						.recommend_title {
						}
					}
				}
			}
			// 中间
			.item_center {
				cursor: pointer;
				width: 40%;
				position: relative;
				.recommend_img_box {
					.recommend_img {
						border-radius: 10px;
						object-fit: cover;
						width: 100%;
						height: 620px;
					}
				}
				.recommend_content {
					border-radius: 10px;
					z-index: 1002;
					color: #fff;
					left: 0;
					bottom: 0;
					background: rgba(0,0,0,.3);
					width: 100%;
					line-height: 3;
					position: absolute;
					text-align: center;
					.recommend_title {
					}
				}
			}
			// 右边盒子
			.item_right {
				// 右上
				.item_right_top {
					cursor: pointer;
					margin: 0 0 20px;
					width: 100%;
					position: relative;
					.recommend_img_box {
						.recommend_img {
							border-radius: 10px;
							object-fit: cover;
							width: 100%;
							height: 300px;
						}
					}
					.recommend_content {
						border-radius: 10px;
						z-index: 1002;
						color: #fff;
						left: 0;
						bottom: 0;
						background: rgba(0,0,0,.3);
						width: 100%;
						line-height: 3;
						position: absolute;
						text-align: center;
						.recommend_title {
						}
					}
				}
				// 右下
				.item_right_bottom {
					cursor: pointer;
					width: 100%;
					position: relative;
					.recommend_img_box {
						font-size: 0;
						.recommend_img {
							border-radius: 10px;
							object-fit: cover;
							width: 100%;
							height: 300px;
						}
					}
					.recommend_content {
						border-radius: 10px;
						z-index: 1002;
						color: #fff;
						left: 0;
						bottom: 0;
						background: rgba(0,0,0,.3);
						width: 100%;
						line-height: 3;
						position: absolute;
						text-align: center;
						.recommend_title {
						}
					}
				}
			}
		}
		// list
		// animation
		.animation_box {
			transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
			z-index: initial;
		}
		.animation_box:hover {
			transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
			-webkit-perspective: 1000px;
			perspective: 1000px;
			transition: 0.3s;
		}
		.animation_box img {
			transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
			z-index: initial;
		}
		.animation_box img:hover {
			transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
			-webkit-perspective: 1000px;
			perspective: 1000px;
			transition: 0.3s;
		}
		// animation
		// 更多
		.recommend_more_view {
			.recommend_more_text {
			}
		}
	}
	// 推荐
	// 新闻资讯
	.newsList_view {

		.newsList_title {
		}
		// list
		.news_list_one {
			display: flex;
			flex-wrap: wrap;
			.news_item {
				box-shadow: 0 4px 6px rgba(0,0,0,.3);
				margin: 0 10px 10px;
				background: #fff;
				display: flex;
				width: calc(33% - 20px);
				align-items: center;
				.news_img_box {
					width: 40%;
					font-size: 0;
					.news_img {
						object-fit: cover;
						width: 100%;
						height: 200px;
					}
				}
				.news_content {
					margin: 0 0 0 20px;
					width: calc(60% - 20px);
					.news_title {
						font-weight: bold;
						font-size: 20px;
					}
					.news_text {
						font-size: 14px;
						line-height: 1.5;
					}
					.news_time {
						color: #999;
						width: 100%;
						text-align: right;
					}
				}
			}
		}
		// list
		// animation
		.animation_box {
			transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
			z-index: initial;
		}
		.animation_box:hover {
			transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
			-webkit-perspective: 1000px;
			perspective: 1000px;
			transition: 0.3s;
		}
		.animation_box img {
			transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
			z-index: initial;
		}
		.animation_box img:hover {
			transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
			-webkit-perspective: 1000px;
			perspective: 1000px;
			transition: 0.3s;
		}
		// animation
		// 更多
		.news_more_view {
			.news_more_text {
			}
			.el-icon {
			}
		}
	}
	// 新闻资讯
	// 首页展示
	.homeList_view {

		.homeList_title {
		}
		// list
		// list
		// animation
		.animation_box {
			transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
			z-index: initial;
		}
		.animation_box:hover {
			transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
			-webkit-perspective: 1000px;
			perspective: 1000px;
			transition: 0.3s;
		}
		.animation_box img {
			transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
			z-index: initial;
		}
		.animation_box img:hover {
			transform: rotate(0deg) scale(1) skew(0deg, 0deg) translate3d(0px, 0px, 0px);
			-webkit-perspective: 1000px;
			perspective: 1000px;
			transition: 0.3s;
		}
		// animation
		// 更多
		.homeList_more_view {
			cursor: pointer;
			.homeList_more_text {
			}
		}
	}
	// 首页展示
</style>
<style>
.home_box{
    width: 100%;
    margin: 0px auto;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    background: #eee;
}
/* 总盒子 */
.recomList_view {
    width: 100%;
    margin:20px auto;
    padding: 0px calc((100% - 1200px)/2) 0px;
    background: url() center top / cover no-repeat;
    text-align: center;
    position:relative;
    order:0;
}
/* 标题 */
.recomList_view .recomList_title{
    width: 100%;
    text-align: left;
    margin: 0px 0px 20px;
    font-size: 22px;
    color: #3092ac;
    min-height:50px;
    line-height:50px;
    background:url(http://clfile.zggen.cn/20241210/9b678cb2c28a49ec85a69af0b58e0c38.png) no-repeat left bottom;
    padding:0 0 0px 80px;
}
/* 样式一 总盒子 */
.recomList_view .recommend_list_one{
    width: 1200px;
    display: flex;
    flex-wrap: wrap;
    margin: 0px auto;
}
/* item */
.recomList_view .recommend_list_one .recommend_item{
    width: calc(32% - 0px);
    margin: 0px 2% 20px 0;
    background: rgb(255, 255, 255);
    cursor: pointer;
}
.recomList_view .recommend_list_one .recommend_item:nth-child(3n){
    margin-right:0px; 
}

/* 图片 盒子 */
.recomList_view .recommend_list_one .recommend_item .recommend_img_box{
    width: 100%;
    height: 280px;
    overflow: hidden;
    margin: 0px 0px 5px;
}
/* 图片 */
.recomList_view .recommend_list_one .recommend_item .recommend_img_box .recommend_img{
    width: 100%;
    height: 100%;
    object-fit: cover;
}

/* 内容区 盒子 */
.recomList_view .recommend_list_one .recommend_item .recommend_content{
    width: 100%;
}
/* 标题 */
.recomList_view .recommend_list_one .recommend_item .recommend_content .recommend_title{
    font-size: 16px;
    text-align: left;
    font-weight: 600;
    color: rgb(0, 0, 0);
    width: 100%;
    line-height: 1.5;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
}
/* 价格 */
.recomList_view .recommend_list_one .recommend_item .recommend_content .recommend_price{
    width: 100%;
    padding: 0 10px;
    color: rgb(255, 0, 0);
    text-align: right;
    font-size: 16px;
}

/* 底部 小元素 总盒子 */
.recomList_view .recommend_list_one .recommend_item .recommend_content .recommend_bottom{
    width: 100%;
    display: flex;
    align-items: center;
    padding: 0 10px;
}
/* 点赞 盒子 */
.recomList_view .recommend_list_one .recommend_item .recommend_content .recommend_bottom .recommend_like{
    display: flex;
    align-items: center;
    color: rgb(153, 153, 153);
    font-size: 16px;
    margin: 0px 10px 0px 0px;
}
/* 图标 */
.recomList_view .recommend_list_one .recommend_item .recommend_content .recommend_bottom .like_icon{
    color: inherit;
    margin: 0px 4px 0px 0px;
}
/* 关注 盒子 */
.recomList_view .recommend_list_one .recommend_item .recommend_content .recommend_bottom .recommend_collect{
    display: flex;
    align-items: center;
    color: rgb(153, 153, 153);
    font-size: 16px;
    margin: 0px 10px 0px 0px;
}
/* 图标 */
.recomList_view .recommend_list_one .recommend_item .recommend_content .recommend_bottom .recommend_collect .el-icon-star-on{
    color: inherit;
    margin: 0px 4px 0px 0px;
}
/* 数量 */
.recomList_view .recommend_list_one .recommend_item .recommend_content .recommend_bottom .recommend_collect .num{
    color: inherit;
}

/* 更多 */
.recomList_view .recommend_more_view{
    position: absolute;
    top: 6px;
    right: calc((100% - 1200px) / 2);
    background: url(http://clfile.zggen.cn/20241210/48b0aff854e54b1fa53b3745de5b79cd.png) no-repeat 10px center,var(--theme);
    padding:0 10px 0 25px;
    height:32px;
    line-height:32px;
    border-radius:20px;
    min-width:90px;
}
.recomList_view .recommend_more_view .recommend_more_text{
    cursor: pointer;
    font-size: 14px;
    color:#fff;
    text-align: center;
}

/* 总盒子 */
.newsList_view {
    width: 1200px;
    margin:20px auto;
    padding: 0px 20px;
    background: #fff;
    overflow: hidden;
    position:relative;
    order: 2;
    display:block;
    border-radius:10px;
}
/* 自定义 start*/
.newsList_view .ntitle{
    width: 100%;
    margin: 20px auto 20px;
    font-size: 22px;
    color: #3092ac;
    min-height:50px;
    line-height:50px;
    background:url(http://clfile.zggen.cn/20241210/9b678cb2c28a49ec85a69af0b58e0c38.png) no-repeat left bottom;
    padding:0 0 0px 80px;
}
.newsList_view .ntitle .n1{
    display:block;
    text-align: left;
    font-size: 22px;
    color: #333;
}
.newsList_view .ntitle .n2{
    display:block;
    font-size: 18px;
    line-height:30px;
    color:#ccc;
    margin-left:5px;
}
.newsList_view .nlist{
    width: 100%;
    margin:30px auto 0;
}
.newsList_view .nlist ul{
    margin:0;
    padding:0;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    align-content: flex-start;
}
.newsList_view .nlist ul li{
    width: calc(100% - 0px);
    text-align: left;
    background: none;
    border-bottom: 1px dashed #aaa;
    cursor:pointer;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom:10px;
    margin:0 0 10px 0;
}
.newsList_view .nlist ul li:last-child{
    border-bottom:none;
}
.newsList_view .nlist ul li .imgbox{
    width: 160px;
    height: 160px;
    margin-bottom:5px; 
}
.newsList_view .nlist ul li .imgbox img{
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.newsList_view .nlist ul li .infobox {
    width: calc(100% - 180px);
    padding:0;
}
.newsList_view .nlist ul li .infobox .nam {
    color: #333;
    font-size: 15px;
    font-weight: 600;
    line-height: 24px;
    width:100%; 
    white-space:nowrap;
    overflow:hidden;
    text-overflow:ellipsis;
}
.newsList_view .nlist ul li .infobox .info {
    color: #888;
    font-size: 15px;
    line-height: 24px;
    height:48px;
    overflow:hidden;
    margin-top: 5px;
}
.newsList_view .nlist ul li .infobox .tim {
    width: 100%;
    text-align:right;
    color: #888;
    font-size: 15px;
}

/* 更多 */
.newsList_view .nmore{
    position: absolute;
    top: 26px;
    right: calc((100% - 1160px) / 2);
    color: #fff;
    background: url(http://clfile.zggen.cn/20241210/48b0aff854e54b1fa53b3745de5b79cd.png) no-repeat 10px center,var(--theme);
    padding:0 10px 0 25px;
    height:32px;
    line-height:32px;
    border-radius:20px;
    min-width:90px;
}
/* 自定义 end*/

.friendLink {
    width: 1200px;
    margin:20px auto;
    padding: 20px 20px 0;
    background: #fff;
    overflow: hidden;
    position:relative;
    border-radius:10px;
    order: 12;
}
.friendLink .title-wrapper {
    width: calc(100% - 10px);
    text-align: left;
    margin: 0px 0px 30px;
    font-size: 22px;
    color: #3092ac;
    min-height:50px;
    line-height:50px;
    background:url(http://clfile.zggen.cn/20241210/9b678cb2c28a49ec85a69af0b58e0c38.png) no-repeat left bottom;
    padding:0 0 0px 80px;
}
.friendLink .list {
    display: block;
    column-gap: 20px;
    text-align: left;
    margin:10px 0 0;
}
.friendLink .list .item{
    width: calc(25% - 20px);
    display: inline-block;
    cursor:pointer;
    margin:0 10px 20px;
}
.friendLink .list .item img {
    width: 100%;
    height:160px;
    object-fit:contain;
    border:1px solid var(--theme);
    display: block;
    border-radius:10px;
    padding:10px;
}
.friendLink .list .item .name{
    font-size: 14px;
    line-height: 30px;
    width: 100%;
    text-align: center;
}

</style>