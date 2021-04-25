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
            SaaS Growth Cieling Calculator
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
              <span class="text-lg font-bold">
                Calculate Revenue Potential →
              </span>
            </el-button>
          </div> -->
          </div>
        </div>
      </section>

      <div class="mx-12 grid grid-cols-12 gap-2">
        <div class="col-span-12 xl:col-span-6 xl:col-start-4 bg-brand-sand p-4 rounded-lg" v-if="validInput">
          <p class="text-5xl font-bold">
            {{dollarFormat(growthCieling) }} 
          </p>
          <p class="text-brand-brown font-semibold text-2xl">
            Your Growth Cieling ($/month)
          </p>
          <div class="mt-8 ">
            <growth-projection-wrapper :series="projectionSeries" />
            <div ref="growthprojectionchart" id="growth-projection-chart"></div>
            <div class="my-8">
              
              <p class="font-semibold mt-2" style="color: #3C5CCF">
                Growth Wall:
                {{ dollarFormat(growthWall) }} per month
              </p>
            </div>
            <div class="my-8">
      
              <p class="font-semibold mt-2 text-brand-red">
                Total earnings for this period:
                {{dollarFormat(totalRevenueWithout) }}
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

const getCustomerForecast = ({ numCustomers, monthlyRevenuePerCustomer, churnPct, newCustomersPerMonth }, months) => {
  let currentCustomers = numCustomers;
  return range(months).reduce((acc, month) => {
    acc.push(currentCustomers);
    currentCustomers = (currentCustomers + newCustomersPerMonth) * (1 - churnPct / 100)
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
      growthProjectionChart: null,
      projectedMonths: 70,
      metrics: {
        churnPct: 10,
        monthlyRevenuePerCustomer: 50,
        newCustomersPerMonth: 20,
        numCustomers: 50,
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
    growthWall() {
      const last = this.revenueForecastWithout[this.revenueForecastWithout.length-1]
      return last - (last - last * .75);
    },
    growthCieling() {
        return this.growthCielingForecast[this.growthCielingForecast.length - 1];
    },
    growthCielingForecast(){        
        return this.revenueForecastWithout.map((month,index) => {
          if (month >= this.growthWall) {
            return month;
          }
          else return 0;
        });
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
        { label:'growthCieling', values:[...this.growthCielingForecast], color:'orange'},
        { label: 'Churnkey', values: [...this.revenueForecastWithout], color: '#3C11CF'},  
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
