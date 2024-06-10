<template>
  <div class="root ">
    <div>
      <section
        class="relative pb-24 lg:pt-10 bg-no-repeat bg-cover bg-center lg:bg-stretch grid grid-cols-12 gap-2"
        :style="{ backgroundImage: 'url(' + require('~/assets/images/brand/bg-flow.png') + ')' }"
      >
        <div class=" col-span-10 col-start-2 lg:col-span-4 lg:col-start-3 mb-20">
          <h3 class="text-brand-red font-semibold text-xl">Free SaaS Metrics & Benchmarks</h3>

          <h1 class="text-4xl md:text-5xl tracking-tight font-semibold text-brand-black my-5 leading-tight">
            SaaS Churn Calculator
          </h1>
          <p
            class="tracking-tight mt-4 pb-8 text-2xl leading-snug font-medium text-brand-brown max-w-screen-lg mx-auto"
          >
            See if your business is growing, what your revenue ceiling is, and how much you need to adjust churn to grow
            lifetime ARR.
          </p>
          <WaitListSignUp />
        </div>

        <div class="xl:mr-40 col-span-10 col-start-2 lg:col-start-8 lg:col-span-4">
          <div class="rounded-lg bg-white revenue-calculator p-4 has-border-radius-10 shadow-md">
            <div v-for="field in inputFields" :key="field.key" class="has-margin-vertical">
              <p class="font-semibold mb-2">{{ field.label }}</p>
              <el-input v-model.number="metrics[field.key]" @keydown.enter.prevent.native="project" type="number">
                <template v-if="field.prepend" slot="prepend">
                  {{ field.prepend }}
                </template>
                <template slot="append">
                  <span class="text-brand-blue">{{ field.append }}</span>
                </template>
              </el-input>
            </div>
            <!-- <div class="mt-8">
            <el-button type="info" class="w-full">
              <span class="text-lg font-semibold">
                Calculate Revenue Potential →
              </span>
            </el-button>
          </div> -->
          </div>
        </div>
      </section>

      <div class="mx-12 grid grid-cols-12 gap-2">
        <div class="col-span-12 xl:col-span-6 xl:col-start-4 bg-brand-sand p-4 rounded-lg" v-if="validInput">
          <p class="text-5xl font-semibold">
            {{ dollarFormat(totalRevenueWith) }}
          </p>
          <p class="text-brand-brown font-semibold text-2xl">
            more revenue over twelve months using Churnkey.
          </p>
          <div class="mt-8 ">
            <revenue-projection-chart-wrapper :series="projectionSeries" />
            <div ref="revprojectionchart" id="rev-projection-chart"></div>
            <div class="my-8">
              <el-progress :percentage="100" :stroke-width="12" color="#3C5CCF" :show-text="false"></el-progress>
              <p class="font-semibold mt-2" style="color: #3C5CCF">
                MRR growth in 12 months with Churnkey:
                {{ dollarFormat(endingRevenueWith - baselineRevenue) }}
              </p>
            </div>
            <div class="my-8">
              <el-progress
                class="el-progress-no-background"
                :percentage="((endingRevenueWithout - baselineRevenue) / (endingRevenueWith - baselineRevenue)) * 100"
                :stroke-width="12"
                color="#FF715B"
                :show-text="false"
              ></el-progress>
              <p class="font-semibold mt-2 text-brand-red">
                MRR growth in 12 months without Churnkey:
                {{ dollarFormat(endingRevenueWithout - baselineRevenue) }}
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
import RevenueProjectionChartWrapper from '@/components/Charts/D3Charts/RevenueProjectionChartWrapper.vue';
import WaitListSignUp from '@/components/UI/WaitlistSignUp.vue';

const dollarFormat = format('$,.4r');

const getCustomerForecast = ({ numCustomers, monthlyRevenuePerCustomer, churnPct, newCustomersPerMonth }, months) => {
  let currentCustomers = numCustomers;
  return range(months + 1).reduce((acc, month) => {
    acc.push(currentCustomers);
    currentCustomers = (currentCustomers + newCustomersPerMonth) * (1 - churnPct / 100);
    return acc;
  }, []);
};

export default {
  name: 'RevenueProjection',
  components: {
    RevenueProjectionChartWrapper,
    WaitListSignUp,
  },
  data() {
    return {
      revProjectionChart: null,
      projectedMonths: 12,
      metrics: {
        churnPct: 10,
        monthlyRevenuePerCustomer: 50,
        newCustomersPerMonth: 600,
        numCustomers: 5000,
      },
      inputFields: [
        { label: 'Current Customer Count', key: 'numCustomers', append: 'customers' },
        { label: 'New Customers Per Month', key: 'newCustomersPerMonth', append: 'per month' },
        { label: 'Monthly Revenue Per User', key: 'monthlyRevenuePerCustomer', append: 'per user', prepend: '$' },
        { label: 'Current Churn', key: 'churnPct', append: 'per month', prepend: '%' },
      ],
    };
  },
  computed: {
    validInput() {
      return (
        !isNaN(this.metrics.churnPct) &&
        this.metrics.churnPct > 0 &&
        this.metrics.churnPct < 100 &&
        !isNaN(this.metrics.newCustomersPerMonth) &&
        this.metrics.newCustomersPerMonth > 0 &&
        !isNaN(this.metrics.monthlyRevenuePerCustomer) &&
        this.metrics.monthlyRevenuePerCustomer > 0 &&
        !isNaN(this.metrics.numCustomers) &&
        this.metrics.numCustomers > 0
      );
    },

    customerForecastWithout() {
      return getCustomerForecast(this.metrics, this.projectedMonths);
    },
    revenueForecastWithout() {
      return this.customerForecastWithout.map((c) => c * this.metrics.monthlyRevenuePerCustomer);
    },
    customerForecastWith() {
      return getCustomerForecast({ ...this.metrics, churnPct: this.metrics.churnPct * 0.7 }, this.projectedMonths);
    },
    revenueForecastWith() {
      return this.customerForecastWith.map((c) => c * this.metrics.monthlyRevenuePerCustomer);
    },
    baselineRevenue() {
      return this.metrics.monthlyRevenuePerCustomer * this.metrics.numCustomers;
    },
    totalRevenueWithout() {
      return sum(this.revenueForecastWithout);
    },
    totalRevenueWith() {
      return sum(this.revenueForecastWith);
    },
    totalRevenueGained() {
      return this.totalRevenueWith - this.totalRevenueWithout;
    },
    endingRevenueWith() {
      return this.revenueForecastWith[this.revenueForecastWith.length - 1];
    },
    endingRevenueWithout() {
      return this.revenueForecastWithout[this.revenueForecastWithout.length - 1];
    },
    increaseInRevenue() {
      return this.endingRevenueWith - this.endingRevenueWithout;
    },
    projectionSeries() {
      if (!this.validInput) {
        return null;
      }
      return [
        { label: 'Original', values: [...this.revenueForecastWithout], color: '#FF715B' },
        { label: 'Churnkey', values: [...this.revenueForecastWith], color: '#3C5CCF' },
      ];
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
