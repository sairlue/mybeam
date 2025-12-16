<template>
  <div class="beame_blog">
    <div @click="jump" class="container-xl fixed-top discount">
      <h2>be@me clear aligners only $14,980, Invest in yourself</h2>
      <router-link to="/zh-en/about">
        <span>Go to special offer copy<img src="@/img/arrow.png" alt="" /></span></router-link>
    </div>

    <Navigationen style="top: 40px" />
    <div class="container-xl top">
      <div class="computer">
        <img :src="page.banner_image" alt="blog-desktop">
      </div>
      <div class="move">
        <img :src="page.mob_banner_image" alt="blog-mb">
      </div>
      <div class="blog-banner">
        <h1>{{ page.banner_title_en }}</h1>
        <p v-html="page.banner_description_en"></p>
      </div>
    </div>

    <div class="container-xl dentist-office">
      <div class="row">
        <div class="col-lg-6 dentist-img">
          <img :src="feature.featured_image" alt="dentist">
        </div>
        <div class="col-lg-2 dentist-date">
          <span>{{ feature.date_en }}</span>
          {{ feature.month }} {{ feature.year }}
        </div>
        <div class="col-lg-4">
          <div class="dentist-name">
            <span>{{ feature.category_en }}</span> By
            {{ feature.dentist_name }}
          </div>
          <div class="dentist-title">{{ feature.title_en }}</div>
          <div class="dentist-description" v-html="feature.short_content_en"></div>
          <nuxt-link :to="{ name: 'blogdetail-zh-en-id', params: { id: feature.id } }"
            class="read-more-btn">閱讀更多</nuxt-link>
        </div>
      </div>
    </div>

    <div class="container-xl row dentist-office">

      <div class="col-lg-4 col-md-6 col-sm-12" v-for="item in items.data" :key="item.id">
        <div class="blog-date-img-wrapper">
          <div class="dentist-img">
            <img :src="item.image" alt="dentist">
          </div>
          <div class="dentist-date">
            <span>{{ item.date_en }}</span>
            {{ item.month }} {{ item.year }}
          </div>
        </div>
        <div class="dentist-name">
          <span>{{ item.category.name_en }}</span> By
          {{ item.dentist_name }}
        </div>
        <div class="dentist-title">{{ item.title_en }}</div>
        <div class="dentist-description" v-html="item.short_content_en"></div>
        <nuxt-link :to="{ name: 'blogdetail-zh-en-id', params: { id: item.id } }" class="read-more-btn">Read
          more</nuxt-link>
      </div>

      <pagination align="center" :data="items" @pagination-change-page="getResults">
        <!-- <span slot="prev-nav"><<</span>
          <span slot="next-nav">>></span> -->
      </pagination>

      <div class="block text-center pagination-wrapper">
        <!-- <el-pagination
            layout="prev, pager, next"
            prev-text="prev"
            next-text="next"
            :total="100">
        </el-pagination> -->
      </div>
    </div>
    <Bottomen />
    <ClientIp></ClientIp>
  </div>
</template>

<script>
import Navigationen from "@/components/Navigationen.vue";
import NavigationDetailen from "@/components/NavigationDetailen.vue";
import Bottomen from "@/components/Bottomen.vue";
import axios from "axios";
import ClientIp from "@/components/ClientIp.vue";
import pagination from 'laravel-vue-pagination';

export default {
  async asyncData({ params }) {
    const fetchdata = await fetch('https://p201.visibleone.io/api/blog-page?page=' + 1)
      .then(res => res.json())

    return { fetchdata }
  },
  head() {
    console.log(this.fetchdata.data.page, "res")
    return {
      meta: [
        {
          name: "title",
          content: this.fetchdata.data.page.meta_title_en,
        },
        {
          name: "description",
          content: this.fetchdata.data.page.meta_description_en,

        },
      ],
      title: 'Beame Clear Aligners | Our Blog',
    }
  },
  // head: {
  //   meta: [
  //     {
  //       name: "title",
  //       content: `this.page`,
  //     },
  //     {
  //       name: "description",
  //       content:
  //         "Check out our latest news here. ",
  //     },
  //   ],
  //   title: 'Beame Clear Aligners | Our Blog',
  // },
  components: {
    Navigationen,
    NavigationDetailen,
    Bottomen,
    ClientIp,
    pagination
  },
  data() {
    return {
      activeName: "1", //默认打开第一个折叠面板
      data: [],
      items: [],
      page: [],
      feature: [],
    };
  },
  created() {
    this.getResults();

  },

  methods: {
    jump() {
      this.$router.push("/zh-en/about");
    },

    getResults(page) {
      if (typeof page === 'undefined') {
        page = 1;
      }
      // this.$root.$refs.loading.start();
      axios.get('https://p201.visibleone.io/api/blog-page?page=' + page).then(
        // axios.get('http://localhost:8000/api/blog-page?page='+page).then(
        response => {
          //  this.$root.$refs.loading.finish();
          this.data = response.data.data;
          this.items = response.data.data.items;
          this.page = response.data.data.page;
          this.feature = response.data.data.feature;
        }
      )
    }
  }
}
</script>

<style>
@import '~assets/blog.css';

.page-link .sr-only {
  display: none;
}

.discount {
  height: 40px;
  display: flex;
  text-align: center;
  background-color: #00e467;
}

.beame_blog .discount>h2 {
  font-size: 15px;
  font-family: 'Omnium-Bold';
  margin-top: 12px;
  margin-left: 35%;
}

.discount>a {
  margin-top: 8px;
  margin-left: 19%;
}

.discount>a>span {
  font-weight: 700;
  font-family: "Omnium-ExtraBold";
}

.discount>a>span>img {
  width: auto;
  padding-bottom: 2px;
}

h1,
.dentist-date span,
.dentist-title,
.read-more-btn {
  font-family: 'Omnium-ExtraBold', 'GenSenMaruGothicTW-Heavy';
}

.blog-banner h1 {
  font-family: 'Omnium-ExtraBold';
}

.blog-banner p {
  font-family: 'Omnium-Medium';
}

p,
.dentist-description {
  font-family: 'GenSenMaruGothicTW-Medium';
}

.dentist-date {
  font-family: 'Omnium-ExtraBold';
}

.dentist-name {
  font-family: 'Omnium-SemiBold';
}

.dentist-name span {
  font-family: 'Omnium-SemiBold';
}

@media (max-width: 1400px) {
  .beame_blog .col-lg-4 .dentist-date {
    width: 50%;
  }

  .discount>a {
    display: none;
  }

  .discount>a>span {
    display: none;
  }

  .discount>a>span>img {
    display: none;
  }

  .discount>h2 {
    font-size: 16px;
    margin-top: 12px;
    margin-left: 0;
    margin: auto;
  }
}

@media (max-width: 992px) {
  .discount>a {
    display: none;
  }

  .discount>a>span {
    display: none;
  }

  .discount>a>span>img {
    display: none;
  }

  .beame_blog .discount>h2 {
    font-size: 16px;
    margin-top: 12px;
    margin-left: 0;
    margin: auto;
  }
}

@media (max-width: 641px) {
  .beame_blog .col-lg-4 .dentist-date {
    width: 35%;
  }
}

@media (max-width: 570px) {
  .discount>h2 {
    font-size: 14px;
    margin-top: 12px;
    margin: auto;
    padding: 0 5px;
  }

  .discount>a {
    display: none;
  }

  .discount>a>span {
    display: none;
  }

  .discount>a>span>img {
    display: none;
  }
}

@media (max-width: 345px) {
  .beame_blog .col-lg-4 .dentist-date {
    width: 45%;
  }
}
</style>