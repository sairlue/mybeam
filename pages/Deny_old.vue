<template>
<div class="beame_deny">
    <div @click="jump" class="container-xl fixed-top discount">
      <h2>be@me 隱形牙套限時優惠: $14,980 送 $4,385 美白牙齒套裝 (限量 50 套)</h2>
      <router-link to="/zh-mo/about">
        <span>立即體驗限時優惠<img src="@/img/arrow.png" alt="" /></span
      ></router-link>
    </div> 

    <Navigationmo style="top: 40px"/>
    <div class="container-xl top rejected-container">
        <h2>哎呀……你拒絕了這個計劃……</h2>
        <p>讓我們知道您對此計劃的擔憂。我們如何為您提供更好的解決方案？</p>
        <el-input
        type="textarea"
        :rows="2"
        placeholder="Write your concern...">
        </el-input>
        <button class="btn submit_btn" @click="clickSubmit">提交</button>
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
    },

    clickSubmit () {
        this.$router.push("/zh-mo/");
    }
  }
}
</script>

<style>
@import '~assets/Deny.css';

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

.rejected-container h2,
.rejected-container .submit_btn{
    font-family: 'GenSenMaruGothicTW-Heavy';
}

.rejected-container p{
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