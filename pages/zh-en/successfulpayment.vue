<template>
    <div class="beame_payment">
        <div @click="jump" class="container-xl fixed-top discount">
          <h2>be@me clear aligners only $14,980, Invest in yourself</h2>
          <router-link to="/zh-en/about">
            <span
              >Go to special offer copy<img src="@/img/arrow.png" alt="" /></span
          ></router-link>
        </div>
    
        <Navigationen style="top: 40px"/>
        <div class="container-xl top payment-container">
        <div class="payment-img-wrapper">
            <img src="../../img/star_big.png" alt="star big">
            <img src="../../img/star_small.png" alt="star small" class="left-star-small">
            <img src="../../img/success.svg" alt="success">
            <img src="../../img/star_medium.png" alt="star medium" class="right-star-medium">
            <img src="../../img/star_small.png" alt="star small">
            <img src="../../img/star_xs.png" alt="star xs" class="right-star-xs">
        </div>
            <h2>Your payment was successful</h2>
            <p>Thank you for your payment. </p>
            <div class="bill">
                <span>Invoice Number:</span>
                <span>INV10012</span>
            </div>
            <div class="bill">
                <span>Total amount:</span>
                <span>HKD 169.95</span>
            </div>
            <div class="bill">
                <span>payment type:</span>
                <span>Installment</span>
            </div>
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
@import '~assets/payment.css';
    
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

.beame_payment .payment-container h2{
    font-family: 'Omnium-ExtraBold';
}

.beame_payment .payment-container p,
.beame_payment .payment-container > .bill span:first-of-type{
    font-family: 'Omnium-Medium';
}

.beame_payment .payment-container p{
    padding-bottom: 1rem;
    border-bottom: dotted #00E467;
}

.beame_payment .payment-container > .bill span:last-of-type{
    font-family: 'Omnium-Bold';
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