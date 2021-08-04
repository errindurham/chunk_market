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
            See if your business is growing, what your revenue ceiling is, and how much you need to adjust churn to grow
            lifetime ARR.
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
      <div class="md:mx-12 md:my-20 grid grid-cols-12 gap-2">
        <div class="px-10 pt-6 col-span-12 xl:col-span-6 xl:col-start-4 bg-brand-sand p-4 rounded-lg" v-if="validInput">
          <p class="text-5xl font-bold">
            <!-- Proper pluralization is important! -->
            <template v-if="monthsUntilWall == 1"> {{ monthsUntilWall }} Month </template>

            <template v-else> {{ monthsUntilWall }} Months </template>
          </p>
          <p class="text-brand-brown font-semibold text-2xl">
            Until you hit your Growth Wall <span class="text-xl">(75% of your maximum monthly revenue)</span>
          </p>
          <div class="mt-8">
            <growth-projection-wrapper :series="growthProjection" />
            <div ref="growthprojectionchart" id="growth-projection-chart"></div>
            <div class="my-8">
              <p class="font-semibold mt-2">
                Average revenue growth every month before the Growth Wall:
              </p>

              <p class="font-semibold mt-2 text-brand-blue text-2xl">
                ${{ averageBeforeWall }} (First {{ monthsUntilWall }} months)
              </p>
            </div>
            <div class="my-8">
              <p class="font-semibold mt-2">
                Average revenue growth after the Growth Wall:
              </p>

              <p class="font-semibold mt-2 text-brand-red text-2xl">
                ${{ averageAfterWall }} (Remaining {{ monthsAfterWall }} months)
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

export default {
  name: 'GrowthProjection',
  components: {
    GrowthProjectionWrapper,
    WaitListSignUp,
  },
  data() {
    return {
      activeCustomers: 0,
      churnedCustomers: 0,
      monthlyRevenue: 0,
      monthlyGrowth: 0,
      history: [],
      averageBeforeWall: 0,
      averageAfterWall: 0,
      monthsUntilWall: 0,
      monthsAfterWall: 0,

      metrics: {
        startingCustomers: 100,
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

    growthProjection() {
      if (!this.validInput) {
        return null;
      } else {
        this.findWallAndCeiling();
      }

      return { values: this.history.map((column) => column.revenue), growthWall: this.monthsUntilWall };
    },
  },

  created() {
    this.findWallAndCeiling();
  },

  methods: {
    dollarFormat,

    calculateRevenue() {
      // initialize starting customer count
      if (this.activeCustomers === 0) {
        this.activeCustomers = this.metrics.startingCustomers;
      }
      this.monthlyRevenue = this.activeCustomers * this.metrics.monthlyRevenuePerCustomer;
    },

    calculateChurn() {
      // Every month we lose percentage of our customers
      this.churnedCustomers = Math.floor(this.activeCustomers * (this.metrics.churnPercent / 100));

      this.activeCustomers -= this.churnedCustomers;

      // But we get more new customers every month!
      this.activeCustomers += this.metrics.newCustomersPerMonth;
    },

    saveHistory() {
      // Calculate growth based on difference in revenue between months
      if (this.history.length) {
        const previous = this.history.slice(-1)[0];
        this.monthlyGrowth = this.monthlyRevenue - previous.revenue;
      }
      this.history.push({ revenue: this.monthlyRevenue, growth: this.monthlyGrowth });
    },

    findCeiling() {
      this.calculateChurn();
      this.calculateRevenue();

      // Once the number of customers we lose is greater than or equal to our new customers, we've hit the wall!
      if (this.churnedCustomers < this.metrics.newCustomersPerMonth) {
        this.saveHistory();
        this.index = this.index + 1;
        this.findCeiling();
      }
    },

    findWallAndCeiling() {
      this.restoreDefaults();
      this.calculateRevenue();
      this.findCeiling();

      const before = { total: 0, count: 0 };
      const after = { total: 0, count: 0 };
      const vueContext = this;

      this.history.forEach(function(row) {
        if (row.revenue < vueContext.monthlyRevenue * 0.75) {
          before.total += row.growth;
          before.count++;
        } else {
          after.total += row.growth;
          after.count++;
        }
      });

      this.averageBeforeWall = Math.round(before.total / before.count);
      this.averageAfterWall = Math.round(after.total / after.count);

      this.monthsUntilWall = before.count;
      this.monthsAfterWall = after.count;
    },

    restoreDefaults() {
      this.activeCustomers = 0;
      this.churnedCustomers = 0;
      this.monthlyRevenue = 0;
      this.monthlyGrowth = 0;
      this.history = [];
      this.averageBeforeWall = 0;
      this.averageAfterWall = 0;
      this.monthsUntilWall = 0;
      this.monthsAfterWall = 0;
    },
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
