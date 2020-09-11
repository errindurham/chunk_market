<template>
  <div class="root">
    <div class="columns is-vcentered">
      <div class="column is-5">
        <div class="has-border-sand has-padding-horizontal has-padding-vertical has-border-radius-4">
          <div v-for="field in inputFields" :key="field.key" class="has-margin-vertical">
            <p class="has-text-weight-bold is-size-6-7 has-small-margin-bottom">{{ field.label }}</p>
            <el-input v-model.number="metrics[field.key]" @keydown.enter.prevent.native="project" type="number">
              <template v-if="field.prepend" slot="prepend">
                {{ field.prepend }}
              </template>
              <template slot="append">
                <span class="has-text-info">{{ field.append }}</span>
              </template>
            </el-input>
          </div>
          <div class="has-large-margin-top">
            <el-button type="info">
              <span class="is-size-5-6 has-font-weight-semibold">
                Calculate Revenue Potential
              </span>
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="has-small-margin-left"></font-awesome-icon>
            </el-button>
          </div>
        </div>
      </div>
      <div
        class="column is-7 has-background-sand has-large-padding-horizontal has-large-padding-vertical has-border-radius-4"
      >
        <div v-if="validInput">
          <p class="is-size-1 has-text-weight-bold">
            {{ dollarFormat(totalRevenueGained) }}
          </p>
          <p class="has-text-brown has-text-weight-semibold is-size-5-6">
            more in revenue over twelve months using ChurnKey
          </p>
          <div class="has-large-margin-top">
            <revenue-projection-chart-wrapper :series="projectionSeries" />
            <div ref="revprojectionchart" id="rev-projection-chart"></div>
            <div class="has-large-margin-vertical">
              <el-progress :percentage="100" :stroke-width="12" color="#3C5CCF" :show-text="false"></el-progress>
              <p class="is-size-6-7 has-text-weight-semibold has-small-margin-top" style="color: #3C5CCF">
                Monthly revenue growth in 12 months with ChurnKey:
                {{ dollarFormat(endingRevenueWith - baselineRevenue) }}
              </p>
            </div>
            <div class="has-large-margin-vertical">
              <el-progress
                class="el-progress-no-background"
                :percentage="((endingRevenueWithout - baselineRevenue) / (endingRevenueWith - baselineRevenue)) * 100"
                :stroke-width="12"
                color="#FF715B"
                :show-text="false"
              ></el-progress>
              <p class="is-size-6-7 has-text-weight-semibold has-small-margin-top has-text-danger">
                Monthly revenue growth in 12 months without ChurnKey:
                {{ dollarFormat(endingRevenueWithout - baselineRevenue) }}
              </p>
            </div>
          </div>
        </div>
        <div v-else>
          <p class="has-text-brown has-text-weight-semibold is-size-5-6">
            Please enter valid inputs for your revenue projection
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
  return range(months).reduce((acc, month) => {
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
        { label: 'ChurnKey', values: [...this.revenueForecastWith], color: '#3C5CCF' },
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
