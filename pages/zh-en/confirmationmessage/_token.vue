<template>
<div class="beame_confirmmessage">
    <div @click="jump" class="container-xl fixed-top discount">
      <h2>be@me clear aligners only $14,980, Invest in yourself</h2>
      <router-link to="/zh-en/about">
        <span
          >Go to special offer copy<img src="@/img/arrow.png" alt="" /></span
      ></router-link>
    </div>

    <Navigationen style="top: 40px"/>
    <div class="container-xl top confirmation-message-container">
        <h2>Please confirm your treatment plan.</h2>
        <p>Once we receive your confirmation we will begin to  manufacture your customised aligners immediately. </p>
        <button class="btn bg-white" @click="confirm">Yes, I accept this treatment plan.</button>
        <button class="btn bg-white" @click="reject">No, I reject this plan.</button>
    </div>
    <Bottomen/>
</div>
</template>

<script>
import Navigationen from "@/components/Navigationen.vue";
import Bottomen from "@/components/Bottomen.vue";
import axios from "axios";
export default{
  components: {
    Navigationen,
    Bottomen
  },
  
  methods: {
    jump() {
      this.$router.push("/zh-en/about");
    },
    confirm(){
      var link = `https://p201.visibleone.io/api/proposal-confirm/${this.$route.params.token}`;
      //var link = `http://127.0.0.1:8000/api/proposal-confirm/${this.$route.params.token}`;
      axios.get(link).then(
          response=>{
          this.$router.push("/zh-en/confirmthankyou");
          })
    
    },
    reject(){
      var link = `https://p201.visibleone.io/api/proposal-deny/${this.$route.params.token}`;
      //var link = `http://127.0.0.1:8000/api/proposal-deny/${this.$route.params.token}`;
      axios.get(link).then(
          response=>{
          this.$router.push(`/zh-en/deny/${this.$route.params.token}`);
          })
    }
  }
}
</script>

<style>
@import '~assets/confirmationmessage.css';

.discount {
  height: 40px;
  display: flex;
  text-align: center;
  background-color: #00e467;
}
.discount > h2 {
  font-size: 15px;
  margin-top: 12px;
  margin-left: 36%;
  font-family: 'Omnium-Bold';
}
.discount > a {
  margin-top: 8px;
  margin-left: 20%;
}
.discount > a > span {
  font-weight: 700;
  font-family: "Omnium-ExtraBold";
}
.discount > a > span > img {
  width: auto;
  padding-bottom: 2px;
}

.beame_confirmmessage .confirmation-message-container h2,
.beame_confirmmessage .confirmation-message-container button{
    font-family: 'Omnium-ExtraBold';
}

.beame_confirmmessage .confirmation-message-container p{
    font-family: 'Omnium-Medium';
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