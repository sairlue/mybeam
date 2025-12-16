<template>
<div class="beame_thankyou">
    <div @click="jump" class="container-xl fixed-top discount">
      <h2>be@me 隱形牙套限時優惠: $14,980 送 $4,385 美白牙齒套裝 (限量 50 套)</h2>
      <router-link to="/zh-mo/about">
        <span>立即體驗限時優惠<img src="@/img/arrow.png" alt="" /></span
      ></router-link>
    </div> 

    <Navigationmo style="top: 40px"/>
    <div class="container-xl top confirmation-thankyou-container">
        <div class="confirm-img-wrapper">
            <img src="../img/star_big.png" alt="star big">
            <img src="../img/star_small.png" alt="star small" class="left-star-small">
            <img src="../img/check_true.png" alt="true">
            <img src="../img/star_medium.png" alt="star medium" class="right-star-medium">
            <img src="../img/star_small.png" alt="star small">
            <img src="../img/star_xs.png" alt="star xs" class="right-star-xs">
        </div>
        <h2>感謝您的確認。</h2>
        <p>我們將立即開始製造您定制的矯治器。</p>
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
    Bottommo
  },
  
  methods: {
    jump() {
      this.$router.push("/zh-mo/about");
    }
  }
}
</script>

<style>
@import '~assets/confirmthankyou.css';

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
  margin-left: 35%;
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

.confirmation-thankyou-container h2{
  font-family: 'GenSenMaruGothicTW-Heavy';
}

.confirmation-thankyou-container p{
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