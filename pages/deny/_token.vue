<template>
<div class="beame_deny">
    <div @click="jump" class="container-xl fixed-top discount">
      <h2>be@me 隱形牙套限時優惠: $14,980 送 $4,385 美白牙齒套裝 (限量 50 套)</h2>
      <router-link to="/zh-mo/about">
        <span>立即體驗限時優惠<img src="@/img/arrow.png" alt="" /></span
      ></router-link>
    </div> 

    <Navigation style="top: 40px"/>
    <div class="container-xl top rejected-container">
        <h2>您已拒絕了這套方案...</h2>
        <p>讓我們知道您的顧慮以便爲您製作更好的治療方案。</p>
        <form @submit="formSubmit">
          <el-input  v-model="remark"
          type="textarea"
          :rows="2"
          placeholder="您的顧慮是......">
          </el-input>
          <button class="btn submit_btn">提交</button>
        </form>
    </div>
    <Bottommo/>
</div>
</template>

<script>
import Navigation from "@/components/Navigation.vue";
import Bottommo from "@/components/Bottommo.vue";
import axios from "axios";
export default{
  components: {
    Navigation,
    Bottommo
  },
  data() {  
    return {
              remark: '',
            }; 
  },
  methods: {
    jump() {
      this.$router.push("/zh-mo/about");
    },
    formSubmit (e) {
        var link = `https://p201.visibleone.io/api/proposal-deny-submit/${this.$route.params.token}`
        //var link = `http://127.0.0.1:8000/api/proposal-deny-submit/${this.$route.params.token}`
        e.preventDefault()
        axios.post(link, {  
            remark: this.remark, 
        })
         .then((response) => {
          this.$router.push("/")
        })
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