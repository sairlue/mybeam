<template>
    <div class="beame_blog_detail">
        <div @click="jump" class="container-xl fixed-top discount">
        <h2 id="font_en">be@me clear aligners only $14,980, Invest in yourself</h2>
        <router-link to="/zh-en/about">
          <span id="sencod_en">Go to special offer copy<img src="@/img/jinan1.png" alt="" /></span
      ></router-link>
        </div> 

        <Navigation style="top: 40px"/>
        <div class="container-xl top">
            <h1 class="blog-detail-title">{{post.title_en}}</h1>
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
                <span class="blog-detail-date">  {{ post.month }} {{ post.day }}, {{post.year}}  </span>
                <span class="blog-detail-name">By {{post.dentist_name}}</span>
                <span class="blog-detail-braces">{{post.category_tc}}</span>
            </div>
        </div>

        <div class="container-xl blog-detail-textImg-row" v-html="post.content_en">
        </div>

        <div class="container-xl text-center blog-social-icon-section">
            <p>Dentistry, Dentist, Orthodontic, Smile</p>
            <el-popover
              placement="bottom"
              title="Our phone"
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
              title="Our mailbox"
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
              title="Our phone"
              width="150"
              trigger="hover"
              content="68133348"
            >
              <el-button slot="reference">
                <div class="blogdetail_icon">
                  <img src="@/img/icons_1@2x.png" alt="whatsapp">
                </div>
                  
                
              </el-button>
            </el-popover>

              <el-button slot="reference">
                <div class="blogdetail_icon">
                  <a target="_blank" href="https://www.instagram.com/my_beame/">
                    <img src="@/img/icons_3@2x.png" alt="instagram">
                  </a>
                  
                </div>
              </el-button>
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
              <nuxt-link v-if="post.previous" :to="{ name: 'zh-en-blogdetail-id', params: { id: post.previous }}" class="icon-text-container">
                <i class="el-icon-caret-left"></i>
                    <!-- <p class="page-prev">Prev {{post.previous}}</p> -->
                    <span>
                        <p class="page-prev">Prev</p>
                        {{ post.previous_title_en }}
                    </span>
              </nuxt-link>
              <section v-else class="icon-text-container"></section>
              <nuxt-link v-if="post.next" :to="{ name: 'zh-en-blogdetail-id', params: { id: post.next }}" class="icon-text-container">
                  <span>
                        <p class="page-next">Next</p>
                          {{ post.next_title_en }}
                  </span>
                  <p class="page-next">Next</p>
                  <i class="el-icon-caret-right"></i>
              </nuxt-link>
              <section v-else class="icon-text-container"></section>
            </div>
        </div>
        
      
        <Bottomen/>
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
   fetch() {
    
    var link = `https://p201.visibleone.io/api/blog/${this.$route.params.id}`;
     axios.get(link).then(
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
#font_en{
  font-family: 'Omnium-Bold';
}
#sencod_en{
  font-family: 'Omnium-ExtraBold';
}
.beame_blog_detail .discount > h2 {
  font-size: 15px;
  font-family: 'GenSenMaruGothicTW-Bold';
  margin-top: 12px;
  margin-left: auto;
}
.discount > a {
  margin-top: 8px;
  margin-left: 20%;
}
.discount > a > span {
  font-weight: 700;
  font-family: "Omnium-Bold";
}
.discount > a > span > img {
  width: 25px;
  padding-bottom: 2px;
}
.blog-detail-title,
.beame_blog_detail .icon-text-container > span{
    font-family: 'Omnium-Bold';
}

.blog-detail-text,
.blog-detail-braces,
.blog-social-icon-section p{
    font-family: 'Omnium-Bold';
}
.blog-detail-text .blog-detail-date,.blog-detail-name,.blog-detail-braces{
  font-family: 'Omnium-Bold';
}
.blog-detail-braces{
  font-family: 'Omnium-Bold';
}

.blog-detail-textImg-column > p,
.blog-detail-textImg-row p,
.page-prev,
.page-next{
    font-family: 'Omnium-Bold';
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
  .discount > h2 {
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