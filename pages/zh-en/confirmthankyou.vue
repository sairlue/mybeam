<template>
<div class="beame_thankyou">
    <div @click="jump" class="container-xl fixed-top discount">
      <h2>be@me clear aligners only $14,980, Invest in yourself</h2>
      <router-link to="/zh-en/about">
        <span
          >Go to special offer copy<img src="@/img/arrow.png" alt="" /></span
      ></router-link>
    </div>

    <Navigationen style="top: 40px"/>
    <div class="container-xl top confirmation-thankyou-container">
        <div class="confirm-img-wrapper">
            <img src="../../img/star_big.png" alt="star big">
            <img src="../../img/star_small.png" alt="star small" class="left-star-small">
            <img src="../../img/check_true.png" alt="true">
            <img src="../../img/star_medium.png" alt="star medium" class="right-star-medium">
            <img src="../../img/star_small.png" alt="star small">
            <img src="../../img/star_xs.png" alt="star xs" class="right-star-xs">
        </div>
        <h2>Thank you for confirming.</h2>
        <p>We will begin to  manufacture your customised aligners immediately. </p>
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
  margin-top: 12px;
  margin-left: 35%;
  font-family: 'Omnium-Bold';
}
.discount > a {
  margin-top: 8px;
  margin-left: 19%;
}
.discount > a > span {
  font-weight: 700;
  font-family: "Omnium-ExtraBold";
}
.discount > a > span > img {
  width: auto;
  padding-bottom: 2px;
}

.confirmation-thankyou-container h2{
  font-family: 'Omnium-ExtraBold';
}

.confirmation-thankyou-container p{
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