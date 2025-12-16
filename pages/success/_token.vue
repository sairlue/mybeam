<template>
    <div class="beame_payment">
        <div class="container-xl fixed-top discount">
          <h2>be@me clear aligners only $14,980, Invest in yourself</h2>
          <router-link to="/about">
            <span
              >Go to special offer copy<img src="@/img/jinan1.png" alt="" /></span
          ></router-link>
        </div>
    
        <Navigation style="top: 40px"/>
        <div class="container-xl top payment-container hide" v-if="this.data.is_paid ==  0">
            <h2>404. That is an error.</h2>
            <p>The requested URl was not found on this server. </p>
        </div>

        <div class="container-xl top payment-container hide" v-if="this.data.is_paid ==  1">
        <div class="payment-img-wrapper">
            <img src="@/img/star_big.png" alt="star big">
            <img src="@/img/star_small.png" alt="star small" class="left-star-small">
            <img src="@/img/success.svg" alt="success">
            <img src="@/img/star_medium.png" alt="star medium" class="right-star-medium">
            <img src="@/img/star_small.png" alt="star small">
            <img src="@/img/star_xs.png" alt="star xs" class="right-star-xs">
        </div>
            <h2>您的付款已成功</h2>
            <p>感謝您的付款。</p>
            <div class="bill">
                <span>發票編號:</span>
                <span>{{ this.data.invoice_no }}</span>
            </div>
            <div class="bill">
                <span>總量:</span>
                <span>{{ this.data.currency }} {{this.data.price}}</span>
            </div>
            <div class="bill">
                <span>付款類型:</span>
                <span>{{this.data.version}}</span>
            </div>
        </div>
        
        <Bottom/>
    </div>
</template>
    
<script>
    console.log('Created');
    import Navigation from "@/components/Navigation.vue";
    import Bottom from "@/components/Bottom.vue";
    import axios from "axios";
   
export default {
  data () {
        return {
            data: {
                'is_paid' : 0,
            }
        }
    },
    // async fetch() { 
    //   var link = `https://p201vue.visibleone.io/api/check-success/${this.$route.params.token}`;
    //   await axios.get(link).then(
    //       response=>{
    //         this.data = response.data.data
    //       })
    // },
    mounted(){
        var link = `https://p201.visibleone.io/api/check-success/${this.$route.params.token}`;
        axios.get(link).then(
            response=>{
            this.data = response.data.data
            })
    },
   components: {
        Navigation,
        Bottom
    },
  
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
  font-family: 'GenSenMaruGothicTW-Bold';
  margin-top: 12px;
  margin-left: 35%;
}
.discount > a {
  margin-top: 8px;
  margin-left: 20%;
}
.discount > a > span {
  font-weight: 700;
  font-family: "GenSenMaruGothicTW-Heavy";
}
.discount > a > span > img {
  width: 25px;
  padding-bottom: 2px;
}

.beame_payment .payment-container h2{
    font-family: 'GenSenMaruGothicTW-Heavy';
}

.beame_payment .payment-container p,
.beame_payment .payment-container > .bill span:first-of-type{
    font-family: 'GenSenMaruGothicTW-Medium';
}

.beame_payment .payment-container > .bill span:last-of-type{
    font-family: 'GenSenMaruGothicTW-Bold';
}

.beame_payment .payment-container p{
    padding-bottom: 1rem;
    border-bottom: dotted #00E467;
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