<template>
  <div>
    <div class="grid grid-cols-5 gap-2">
      <div class="col-span-12 lg:col-span-5">
        <div class="rounded-lg border-brand-sand border-4 small-revenue-calculator p-2">
          <div v-for="field in inputFields" :key="field.key">
            <p class="text-sm font-semibold" style="margin-top: 6px; margin-bottom:3px;">{{ field.label }}</p>
            <el-input v-model.number="metrics[field.key]" @keydown.enter.prevent.native="project" type="number">
              <template v-if="field.prepend" slot="prepend">
                {{ field.prepend }}
              </template>
              <template slot="append">
                <span class="text-brand-blue">{{ field.append }}</span>
              </template>
            </el-input>
          </div>
          <div class="mt-8 mb-4">
            <el-button type="info" class="w-full">
              <span class="font-semibold">
                Calculate Revenue Potential →
              </span>
            </el-button>
          </div>
        </div>
      </div>
      <div class="col-span-12 lg:col-span-7 bg-brand-sand p-4 rounded-lg">
        <div v-if="validInput">
          <p class="text-4xl font-semibold" style="margin-top: 6px; margin-bottom:3px;">
            {{ dollarFormat(totalRevenueGained) }}
          </p>
          <p class="text-brand-brown font-semibold text-xl" style="margin-top: 6px; margin-bottom:3px;">
            more revenue over {{ numMonthsProjected }} months
            {{ branded ? ' using Churnkey' : ' with a 30% churn reduction' }}.
          </p>
          <div class="mt-4">
            <revenue-projection-chart-wrapper :series="projectionSeries" />
            <div ref="revprojectionchart" id="rev-projection-chart"></div>
            <div class="my-6">
              <el-progress :percentage="100" :stroke-width="12" color="#3C5CCF" :show-text="false"></el-progress>
              <p class="font-semibold mt-2" style="color: #3C5CCF;margin-top: 6px; margin-bottom:3px;">
                MRR growth in {{ numMonthsProjected }} months with
                {{ branded ? ' Churnkey' : ' a 30% churn reduction' }}:
                {{ dollarFormat(endingRevenueWith - baselineRevenue) }}
              </p>
            </div>
            <div class="my-4">
              <el-progress
                class="el-progress-no-background"
                :percentage="((endingRevenueWithout - baselineRevenue) / (endingRevenueWith - baselineRevenue)) * 100"
                :stroke-width="12"
                color="#FF715B"
                :show-text="false"
              ></el-progress>
              <p class="font-semibold mt-2 text-brand-red" style="margin-top: 6px; margin-bottom:3px;">
                MRR growth in {{ numMonthsProjected }} months {{ branded ? ' without Churnkey' : ' at previous pace' }}:
                {{ dollarFormat(endingRevenueWithout - baselineRevenue) }}
              </p>
            </div>
          </div>
        </div>
        <div v-else>
          <p class="text-brand-brown font-semibold text-lg">
            Please enter valid inputs for your revenue projection.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { range, format, sum } from 'd3';
import RevenueProjectionChartWrapper from '@/components/Charts/D3Charts/RevenueProjectionChartWrapper.vue';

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
  },
  props: {
    branded: {
      type: Boolean,
      default: true,
    },
    churn: {
      type: Number,
      default: 10,
    },
    arpu: {
      type: Number,
      default: 50,
    },
    newCustomers: {
      type: Number,
      default: 600,
    },
    numCustomers: {
      type: Number,
      default: 5000,
    },
    numMonthsProjected: {
      type: Number,
      default: 12,
    },
  },
  data() {
    const projectedMonths = this.numMonthsProjected;
    const churnPct = this.churn;
    const monthlyRevenuePerCustomer = this.arpu;
    const newCustomersPerMonth = this.newCustomers;
    const numCustomers = this.numCustomers;
    return {
      revProjectionChart: null,
      projectedMonths,
      metrics: {
        churnPct,
        monthlyRevenuePerCustomer,
        newCustomersPerMonth,
        numCustomers,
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

<style lang="scss">
.small-revenue-calculator input[type='number'] {
  border-radius: 4px 0 0 4px;
  border: 2px solid #bac5ee;
  font-weight: bold;
}

.small-revenue-calculator .el-input-group--prepend input[type='number'] {
  border-radius: 0;
}

.small-revenue-calculator .el-input-group__append,
.small-revenue-calculator .el-input-group__prepend {
  border: 2px solid #bac5ee;
  font-weight: 600;
}

.small-revenue-calculator .el-input-group__append {
  border-left: none;
  border-radius: 0 4px 4px 0;
}

.small-revenue-calculator .el-input-group__prepend {
  border-right: none;
  border-radius: 4px 0 0 4px;
}
</style>
