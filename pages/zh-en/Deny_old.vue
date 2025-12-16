<template>
<div class="beame_deny">
    <div @click="jump" class="container-xl fixed-top discount">
      <h2>be@me clear aligners only $14,980, Invest in yourself</h2>
      <router-link to="/zh-en/about">
        <span
          >Go to special offer copy<img src="@/img/arrow.png" alt="" /></span
      ></router-link>
    </div>

    <Navigationen style="top: 40px"/>
    <div class="container-xl top rejected-container">
        <h2>Oppps...You’ve rejected this plan..</h2>
        <p>Let us know your concern regarding this plan. How can we help you with better solution?</p>
        <el-input
        type="textarea"
        :rows="2"
        placeholder="Write your concern...">
        </el-input>
        <button class="btn submit_btn" @click="clickSubmit">Submit</button>
    </div>
    <Bottomen/>
</div>
</template>

<script>
import Navigationen from "@/components/Navigationen.vue";
import Bottomen from "@/components/Bottomen.vue";

export default{
  components: {
    Navigationen,
    Bottomen
  },
  
  methods: {
    jump() {
      this.$router.push("/zh-en/about");
    },

    clickSubmit () {
        this.$router.push("/zh-en/");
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

.beame-deny .rejected-container h2,
.beame-deny .rejected-container .submit_btn{
    font-family: 'Omnium-ExtraBold';
}

.rejected-container p{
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