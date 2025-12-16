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
        <form @submit="formSubmit">
          <el-input  v-model="remark"
          type="textarea"
          :rows="2"
          placeholder="Write your concern...">
          </el-input>
          <button class="btn submit_btn">Submit</button>
        </form>
    </div>
    <Bottomen/>
</div>
</template>

<script>
import Navigation from "@/components/Navigation.vue";
import Bottomen from "@/components/Bottomen.vue";
import axios from "axios";
export default{
  components: {
    Navigation,
    Bottomen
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
  font-family: 'Omnium-Bold';
  margin-top: 12px;
  margin-left: 36%;
}

.discount > p {
  font-family: 'Omnium-Bold';
}
.discount > a {
  margin-top: 8px;
  margin-left: auto;
  padding-right: 2rem;
}
.discount > a > span {
  font-weight: 700;
  font-family: "Omnium-ExtraBold";
}
.discount > a > span > img {
  width: auto;
  padding-bottom: 2px;
}

.rejected-container h2,
.rejected-container .submit_btn{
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