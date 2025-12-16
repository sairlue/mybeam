<template>
    <div class="beame_blog_detail">
        <div @click="jump" class="container-xl fixed-top discount">
        <h2>be@me 隱形牙套限時優惠: $14,980 送 $4,385 美白牙齒套裝 (限量 50 套)</h2>
        <router-link to="/about">
            <span>立即體驗限時優惠<img src="@/img/jinan1.png" alt="" /></span
        ></router-link>
        </div> 

        <Navigation style="top: 40px"/>
        <div class="container-xl top">
            <h1 class="blog-detail-title">{{post.title_tc}}</h1>
            <img src="@/img/blogdetail.jpg" alt="dentistdetail" style="width: 100%;">
        </div>
        <div class="container-xl blog-detail-textImg-column">
            <img :src="post.blog_detail_image" alt="blogdetail">
            <div class="blog-asset-4">
                <img src="@/img/Asset 4.png" alt="asset">
            </div>
            <div class="blog-asset-3">
                <img src="@/img/Asset 3.png" alt="asset">
            </div>
            <div class="blog-detail-text">
                <span class="blog-detail-date">  {{post.year}}年 {{ post.month }}月 {{ post.day }}日       </span>
                <span class="blog-detail-name">By {{post.dentist_name}}</span>
                <span class="blog-detail-braces">{{post.category_tc}}</span>
            </div>
        </div>

        <div class="container-xl blog-detail-textImg-row" v-html="post.content_tc">
        </div>

        <div class="container-xl text-center blog-social-icon-section">
            <p>牙科, 牙醫, 正畸, 微笑</p>
            <el-popover
              placement="bottom"
              title="我們的電話號碼"
              width="150"
              trigger="hover"
              content="68133348"
            >
              <el-button slot="reference">
                <div class="blogdetail_icon">
                  <img src="@/img/icons@2x.png" alt="phone">
                </div>
                  
                
              </el-button
            ></el-popover>
            <el-popover
              placement="bottom"
              title="我們的電郵"
              width="150"
              trigger="hover"
              content="hello@mybe@me.com"
            >
              <el-button slot="reference">
                <div class="blogdetail_icon">
            <img src="@/img/icons_2@2x.png" alt="email">
                </div>
                  
                
              </el-button
            ></el-popover>
            <el-popover
              placement="bottom"
              title="我們的電話號碼"
              width="150"
              trigger="hover"
              content="68133348"
            >
              <el-button slot="reference">
                <div class="blogdetail_icon">
                  <img src="@/img/icons_1@2x.png" alt="whatsapp">
                </div>
                  
                
              </el-button
            ></el-popover>

              <el-button slot="reference">
                <div class="blogdetail_icon">
                  <a target="_blank" href="https://www.instagram.com/my_beame/">
                    <img src="@/img/icons_3@2x.png" alt="instagram">
                  </a>
                  
                </div>
                  
              </el-button
            >
            <el-button slot="reference">
                <div class="blogdetail_icon">
                <a target="_blank" href="https://www.facebook.com/mybeame">
                  <img src="@/img/facebook.png" alt="facebook" style="width:35px !important;height:35px !important;">
                </a>
              </div>
            </el-button>
        </div>
        
        <div class="container-xl">
            <div class="route-link-wrapper">
              <nuxt-link v-if="post.previous" :to="{ name: 'blogdetail-id', params: { id: post.previous }}" class="icon-text-container">
                <i class="el-icon-caret-left"></i>
                    <!-- <p class="page-prev">Prev {{post.previous}}</p> -->
                    <span>
                        <p class="page-prev">上一頁</p>
                        {{ post.previous_title_tc }}
                    </span>
              </nuxt-link>
              <section v-else class="icon-text-container"></section>
              <nuxt-link v-if="post.next" :to="{ name: 'blogdetail-id', params: { id: post.next }}" class="icon-text-container">
                  <span>
                        <p class="page-next">下一頁</p>
                        {{ post.next_title_tc }}
                  </span>
                  <!-- <p class="page-next">Next</p> -->
                  <i class="el-icon-caret-right"></i>
              </nuxt-link>
              <section v-else class="icon-text-container"></section>
            </div>
        </div>
        <Bottom/>
    </div>
</template>
<script>
import axios from "axios";

export default {
  data () {
    return {
      post: {}
    }
  },
  async fetch() {
    
    var link = `https://p201.visibleone.io/api/blog/${this.$route.params.id}`;
    await axios.get(link).then(
        response=>{
          
          this.post = response.data.data
        })
  },
  methods: {
    jump() {
      this.$router.push("/zh-en/about");
    },
  }
}
</script>

<style>
@import '~assets/blogdetail.css';
.discount {
  height: 40px;
  display: flex;
  text-align: center;
  background-color: #00e467;
}
.beame_blog_detail .discount > h2 {
  font-size: 15px;
  font-family: 'GenSenMaruGothicTW-Bold';
  margin-top: 12px;
  margin-left: auto;
}
.discount > a {
  margin-top: 8px;
  margin-left: auto;
  padding-right: 2rem;
}
.beame_blog_detail .discount > a > span {
  font-weight: 700;
  font-family: "GenSenMaruGothicTW-Heavy";
}
.discount > a > span > img {
  width: 25px;
  padding-bottom: 2px;
}
.blog-detail-title,
.beame_blog_detail .icon-text-container > span{
    font-family: 'GenSenMaruGothicTW-Heavy';
}

.blog-detail-text,
.blog-detail-braces,
.blog-social-icon-section p{
    font-family: 'GenSenMaruGothicTW-SemiBold';
}

.blog-detail-textImg-column > p,
.blog-detail-textImg-row p,
.page-prev,
.page-next{
    font-family: 'GenSenMaruGothicTW-Medium';
}
.blogdetail_icon > img{
  width:50px;
  height:50px;
}
.blog-social-icon-section  button{
  border:none;
  padding:0px
}

@media all and (max-width: 1400px) {
  .discount > a {
    display: none;
  }
  .discount > a > span {
    display: none;
  }
  .discount > a > span > img {
    display: none;
  }
  .beame_blog_detail .discount > h2 {
    font-size: 16px;
    margin-top: 12px;
    margin-left: 0;
    margin: auto;
  }
}

@media (max-width: 992px){
  .discount > a {
    display: none;
  }
  .discount > a > span {
    display: none;
  }
  .discount > a > span > img {
    display: none;
  }
  .discount > h2 {
    font-size: 16px;
    margin-top: 12px;
    margin-left: 0;
    margin: auto;
  }
}

@media (max-width: 570px){
  .discount > h2 {
    font-size: 14px;
    margin-top: 12px;
    margin: auto;
    padding: 0 5px;
  }
  .discount > a {
    display: none;
  }
  .discount > a > span {
    display: none;
  }
  .discount > a > span > img {
    display: none;
  }
}
</style> 