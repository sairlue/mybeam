<template>
  <div class="advantage-page">

    <!-- 导航组件封装 -->
    <Navigationen></Navigationen>
    <div class="container-xl top">
      <div class="computer">
        <img :src="`${pageData.banner_image_en}?x-oss-process=style/style`" alt="">
      </div>
      <div class="move">
        <img :src="`${pageData.mob_banner_image_en}?x-oss-process=style/style`" alt="">
      </div>
    </div>
    <div class="container-xl our-advantage">
      <div class="row advantage" v-html="pageData.advantage_content_en"></div>
    </div>
    <div class="container-xl">
      <div class="row prove">
        <div class="col-lg-6">
          <div class="prove1">
            <img src="@/img/Mask Group.png" alt="" />
            <h3>TÜV NORD</h3>
            <h3>certification from Germany</h3>
            <p>
              be@me invisible aligners use German-imported materials that have
              successfully passed international product safety tests recognized
              by interdisciplinary experts.
            </p>
          </div>
        </div>
        <div class="col-lg-6 prove2">
          <img src="@/img/Group 6534.png" alt="" />
        </div>
      </div>
    </div>
    <div class="container-xl live">
      <h2>Let your light shine bright</h2>
      <div class="row Yours">
        <div class="col-lg-3 lasting">
          <img src="@/img/Frame 6796@2x.png" alt="" />
          <h4>
            Ultimate <br />
            Comfort
          </h4>
          <p>
            Made with the latest technology and materials, the aligners are able
            to correct dental positions with strength, flexibility and comfort.
          </p>
        </div>
        <div class="col-lg-3 lasting">
          <img src="@/img/Frame 6796_1@2x.png" alt="" />
          <h4>
            Superior <br />
            Durability
          </h4>
          <p>
            Throughout the treatment, the aligners will apply precise and
            continuous force to every single tooth. You can be sure to get the
            smile you want within the expected timeframe.
          </p>
        </div>
        <div class="col-lg-3 lasting">
          <img src="@/img/Frame 6796_2@2x.png" alt="" />
          <h4>
            Tear <br />
            Strength
          </h4>
          <p>
            With an overall rip resistance that is 30% higher than ordinary
            brace materials, be@me aligners promise enhanced durability and
            strength to wear and tear.
          </p>
        </div>
        <div class="col-lg-3 lasting">
          <img src="@/img/Frame 6795@2x.png" alt="" />
          <h4>
            Stain <br />
            Resistance
          </h4>
          <p>
            The innovative materials from Germany increase stain resistance by
            30%. You won’t have to worry about staining be@me aligners.
          </p>
        </div>
      </div>
    </div>
    <div class="container-xl shine">
      <div class="row">
        <div class="col-lg-6 Blooming">
          <h2>
            Be You, <br />
            be the Light
          </h2>
          <p>
            With a local team of dental professionals and top-notch equipment,
            medical innovation and personal growth have never been easier.
          </p>
          <router-link to="/zh-en/about">
            <h4>Learn more</h4>
          </router-link>
        </div>
        <div class="col-lg-6 form">
          <img src="@/img/Grou870541.png" alt="" />
        </div>
      </div>
    </div>
    <!-- 底部组件封装 -->
    <Bottomen></Bottomen>
    <ClientIp></ClientIp>
  </div>
</template>
<script>
import Navigationen from "@/components/Navigationen.vue";
import Bottomen from "@/components/Bottomen.vue";
import ClientIp from "@/components/ClientIp.vue";
import { getPage } from "@/api/outpatient";

export default {
  async asyncData({ params }) {
    const fetchdata = await fetch(`https://p201.visibleone.io/api/advantage-page`)
      .then(res => res.json())
    return { fetchdata }
  },
  head() {
    const title = this.fetchdata;
    console.log(title);
    return {
      title: "Beame Clear Aligners | Our Advantages",
      link: [{
        rel: 'canonical',
        href: 'https://beamealigners.com/zh-en/advantage'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/advantage',
        hreflang: 'zh-hk'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/zh-en/advantage',
        hreflang: 'zh-en'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/zh-mo/advantage',
        hreflang: 'zh-mo'
      }, {
        rel: 'alternate',
        href: 'https://beamealigners.com/advantage',
        hreflang: 'x-default'
      }
      ],
      meta: [
        {
          // hid: 'title',
          name: 'title',
          content: title.data.meta_title_en,
        },
        {
          name: "description",
          content: title.data.meta_description_en,
        },
      ],
    }
  },

  components: {
    Navigationen,
    Bottomen,
    ClientIp
  },
  data() {
    return {
      pageData: {},
    };
  },

  mounted() {
    this.$root.$refs.loading.start();
    this.pageData = this.fetchdata.data
    this.$root.$refs.loading.finish();
  },
};
</script>
<style>
@import '~assets/advantage.css';

.lasting>p {
  padding: 0 10%;
}

.Blooming>p {
  padding: 0 20%;
}

.Blooming>a>h4 {
  cursor: pointer;
}

h2,
h3,
h4,
h5,
button,
a {
  font-family: "Omnium-ExtraBold";
}

p,
span,
div {
  font-family: "Comfortaa-Bold";
}

@media all and (max-width: 570px) {
  .Blooming>p {
    padding: 0 10%;
  }
}
</style>