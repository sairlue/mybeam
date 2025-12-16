<template>
    <div class="beame_blog_detail">
        <div @click="jump" class="container-xl fixed-top discount">
        <h2>be@me 隱形牙套限時優惠: $14,980 送 $4,385 美白牙齒套裝 (限量 50 套)</h2>
        <router-link to="/zh-mo/about">
            <span>立即體驗限時優惠<img src="@/img/arrow.png" alt="" /></span
        ></router-link>
        </div> 

        <Navigationmo style="top: 40px"/>
        <div class="container-xl top">
            <h1 class="blog-detail-title">牙醫辦公室裡的那些東西是什麼</h1>
            <img src="../img/blogdetail.jpg" alt="dentistdetail" style="width: 100%;">
        </div>
        <div class="container-xl blog-detail-textImg-column">
            <img src="../img/blogdetail1.jpg" alt="blogdetail">
            <div class="blog-asset-4">
                <img src="../img/Asset 4.png" alt="asset">
            </div>
            <div class="blog-asset-3">
                <img src="../img/Asset 3.png" alt="asset">
            </div>
            <div class="blog-detail-text">
                <span class="blog-detail-date">2022 年 7 月 14 日</span>
                <span class="blog-detail-name">By Debbie Walker</span>
                <span class="blog-detail-braces">牙套牙醫</span>
            </div>
            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and</p>

        </div>

        <div class="container-xl blog-detail-textImg-row">
            <div class="row">
                <div class="col-lg-6">
                    <img src="../img/tooth.jpg" alt="tooth">
                </div>
                <div class="col-lg-6">
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and</p>
                </div>
            </div>
            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and Lorem Ipsum is simply dummy text </p>
        </div>

        <div class="container-xl text-center blog-social-icon-section">
            <p>牙科, 牙醫, 正畸, 微笑</p>
            <img src="../img/icons@2x.png" alt="phone">
            <img src="../img/icons_2@2x.png" alt="email">
            <img src="../img/icons_1@2x.png" alt="whatsapp">
            <img src="../img/icons_3@2x.png" alt="instagram">
            <img src="../img/facebook.png" alt="facebook">
        </div>
        
        <div class="container-xl">
            <div class="route-link-wrapper">
                <router-link to="#" class="icon-text-container">
                    <i class="el-icon-caret-left"></i>
                    <p class="page-prev">Prev</p>
                    <span>
                        <p class="page-prev">Prev</p>
                        A must during pregnancy
                    </span>
                </router-link>
                <router-link to="#" class="icon-text-container">
                    <span>
                        <p class="page-next">Next</p>
                        RCT Prevention is better than cure
                    </span>
                    <p class="page-next">Next</p>
                    <i class="el-icon-caret-right"></i>
                </router-link>
            </div>
        </div>
        <Bottommo/>
    </div>
</template>

<script>
import Navigationmo from "@/components/Navigationmo.vue";
import Bottommo from "@/components/Bottommo.vue";

export default{
  components: {
    Navigationmo,
    Bottommo,
  },
  methods: {
    jump() {
      this.$router.push("/zh-mo/about");
    }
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
.discount > h2 {
  font-size: 15px;
  font-family: 'GenSenMaruGothicTW-Bold';
  margin-top: 12px;
  margin-left: 36%;
}
.discount > a {
  margin-top: 8px;
  margin-left: auto;
  padding-right: 2rem;
}
.discount > a > span {
  font-weight: 700;
  font-family: "GenSenMaruGothicTW-Heavy";
}
.discount > a > span > img {
  width: auto;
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