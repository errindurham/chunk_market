<template>
  <div id="rev-projection-wrapper"></div>
</template>

<script>
import RevenueProjectionChart from '@/components/Charts/D3Charts/RevenueProjectionChart';

export default {
  name: 'RevenueProjectionWrapper',
  props: {
    series: { type: Array, required: true },
    width: { type: Number, required: false, default: 400 },
    height: { type: Number, required: false, default: 300 },
  },
  data() {
    return {
      chartInstance: null,
    };
  },
  watch: {
    series(newSeries) {
      if (this.chartInstance && newSeries) {
        this.chartInstance.updateData(newSeries);
      }
    },
  },
  mounted() {
    window.addEventListener('resize', this.onResize);
    this.chartInstance = new RevenueProjectionChart({
      // target: this.$refs.revprojectionchart,
      target: '#rev-projection-wrapper',
      series: this.series,
    });
  },
  methods: {
    onResize() {
      this.chartInstance = new RevenueProjectionChart({
        target: '#rev-projection-wrapper',
        series: this.series,
      });
    },
  },
};
</script>
