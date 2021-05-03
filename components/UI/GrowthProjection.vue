<template>
  <div class="root">
    <div>
      <section
        class="relative pb-24 lg:pt-10 bg-no-repeat bg-cover bg-center lg:bg-stretch grid grid-cols-12 gap-2"
        :style="{ backgroundImage: 'url(' + require('~/assets/images/brand/bg-flow.png') + ')' }"
      >
        <div class=" col-span-10 col-start-2 lg:col-span-4 lg:col-start-3 mb-20">
          <h3 class="text-brand-red font-semibold text-xl">Free SaaS Metrics & Benchmarks</h3>

          <h1 class="text-4xl md:text-5xl tracking-tight font-semibold text-brand-black my-5 leading-tight">
            SaaS Growth Ceiling Calculator
          </h1>
          <p
            class="tracking-tight mt-4 pb-8 text-2xl leading-snug font-medium text-brand-brown max-w-screen-lg mx-auto"
          >
            See if your business is growing, what your revenue ceiling is, and how much you need to adjust churn to grow lifetime ARR.
          </p>
          <WaitListSignUp />
        </div>

        <div class="xl:mr-40 col-span-10 col-start-2 lg:col-start-8 lg:col-span-4">
          <div class="rounded-lg bg-white revenue-calculator p-4 has-border-radius-10 shadow-md">
            <div v-for="field in inputFields" :key="field.key" class="has-margin-vertical">
              <p class="font-bold mb-2">{{ field.label }}</p>
              <el-input v-model.number="metrics[field.key]" @keydown.enter.prevent.native="" type="number">
                <template v-if="field.prepend" slot="prepend">
                  {{ field.prepend }}
                </template>
                <template slot="append">
                  <span class="text-brand-blue">{{ field.append }}</span>
                </template>
              </el-input>
            </div>
          </div>
        </div>
      </section>
      <div class="mx-12 my-20 grid grid-cols-12 gap-2">
        <div class="px-10 pt-6 col-span-12 xl:col-span-6 xl:col-start-4 bg-brand-sand p-4 rounded-lg" v-if="validInput">
          <p class="text-5xl font-bold">
            12 Months
          </p>
          <p class="text-brand-brown font-semibold text-2xl">
            Until you hit your Growth Wall <span class="text-xl">(75% of your maximum monthly revenue)</span>
          </p>
          <div class="mt-8">
            <growth-projection-wrapper :series="projectionSeries" />
            <div ref="growthprojectionchart" id="growth-projection-chart"></div>
            <div class="my-8">

              <p class="font-semibold mt-2">
                Average revenue growth every month before the Growth Wall:
              </p>

              <p class="font-semibold mt-2 text-brand-blue text-2xl">
                {{ dollarFormat(growthWall) }}
                (First 12 months)
              </p>
            </div>
            <div class="my-8">
              <p class="font-semibold mt-2">
                Average revenue growth after the Growth Wall:
              </p>

              <p class="font-semibold mt-2 text-brand-red text-2xl">
                {{dollarFormat(totalRevenueWithout) }}
                (Remaining 39 months)
              </p>
            </div>
          </div>
        </div>
        <div class="col-span-12 xl:col-span-6 xl:col-start-4 bg-brand-sand p-4 rounded-lg" v-else>
          <p class="text-brand-brown font-semibold text-xl">
            Please enter valid inputs for your revenue projection.
          </p>
        </div>
      </div>
      <!--end of ssomething-->
    </div>
  </div>
</template>

<script>
import { range, format, sum } from 'd3';
import GrowthProjectionWrapper from '@/components/Charts/D3Charts/GrowthProjectionChartWrapper.vue';
import WaitListSignUp from '@/components/UI/WaitlistSignUp.vue';

const dollarFormat = format('$,.4r');

const getCustomerForecast = ({ startingCustomers, monthlyRevenuePerCustomer, churnPercent, newCustomersPerMonth }, months) => {
  let currentCustomers = startingCustomers;
  return range(months).reduce((acc, month) => {
    acc.push(currentCustomers);
    currentCustomers = (currentCustomers + newCustomersPerMonth) * (1 - churnPercent / 100)
    return acc;
  }, []);
};


export default {
  name: 'GrowthProjection',
  components: {
    GrowthProjectionWrapper,
    WaitListSignUp,
  },
  data() {
    return {
      metrics: {
        startingCustomers: 50,
        newCustomersPerMonth: 100,
        monthlyRevenuePerCustomer: 100,
        churnPercent: 10,
      },
      inputFields: [
        { label: 'Current Customer Count', key: 'startingCustomers', append: 'customers' },
        { label: 'New Customers Per Month', key: 'newCustomersPerMonth', append: 'per month' },
        { label: 'Monthly Revenue Per User', key: 'monthlyRevenuePerCustomer', append: 'per user', prepend: '$' },
        { label: 'Current Churn', key: 'churnPercent', append: 'per month', prepend: '%' },
      ],
    };
  },
  computed: {
    validInput() {
      return (
        !isNaN(this.metrics.churnPercent) &&
        this.metrics.churnPercent > 0 &&
        this.metrics.churnPercent < 100 &&
        !isNaN(this.metrics.newCustomersPerMonth) &&
        this.metrics.newCustomersPerMonth > 0 &&
        !isNaN(this.metrics.monthlyRevenuePerCustomer) &&
        this.metrics.monthlyRevenuePerCustomer > 0 &&
        !isNaN(this.metrics.startingCustomers) &&
        this.metrics.startingCustomers > 0
      );
    },

    projectionSeries() {
      if (!this.validInput) {
        return null;
      }

      //return {values: [...this.revenueForecastWithout], growthWall: 21};

      return {"values":[5000,13500,21150,28035.000000000004,34231.50000000001,39808.350000000006,44827.51500000001,49344.76350000001,53410.28715,57069.258435,60362.33259150001,63326.09933235001,65993.48939911502,68394.14045920351,70554.72641328316,72499.25377195486,74249.32839475937,75824.39555528344,77241.95599975508,78517.76039977958,79665.98435980162,80699.38592382145,81629.44733143931,82466.50259829538,83219.85233846585,83897.86710461926,84508.08039415734,85057.27235474161,85551.54511926745,85996.39060734071,86396.75154660664,86757.07639194597,87081.36875275138,87373.23187747624,87635.90868972863,87872.31782075576,88085.0860386802,88276.57743481218,88448.91969133097,88604.02772219788,88743.62494997808,88869.26245498027,88982.33620948225,89084.10258853404,89175.69232968062,89258.12309671256,89332.31078704131,89399.07970833719,89459.17173750346,89513.25456375313,89561.92910737781,89605.73619664005,89645.16257697604,89680.64631927843,89712.5816873506,89741.32351861554,89767.19116675398,89790.47205007859,89811.42484507072,89830.28236056365,89847.2541245073,89862.52871205656,89876.27584085091,89888.64825676581,89899.78343108924,89909.80508798032,89918.82457918228,89926.94212126406,89934.24790913766,89940.8231182239],"growthWall":21};
    },
  },
  methods: {
    dollarFormat,
  },
};
</script>

<style lang="scss">
.el-progress-no-background {
  .el-progress-bar__outer {
    background-color: #00000000 !important;
  }
}
</style>
