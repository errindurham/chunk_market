<template>
  <div id="growth-projection-wrapper"></div>
</template>

<script>
import GrowthProjectionChart from '@/components/Charts/D3Charts/GrowthProjectionChart';

export default {
  name: 'GrowthProjectionWrapper',
  props: {
    series: { type: Object, required: true },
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
    this.chartInstance = new GrowthProjectionChart({
      // target: this.$refs.revprojectionchart,
      target: '#growth-projection-wrapper',
      series: this.series,
    });
  },
  methods: {
    onResize() {
      this.chartInstance = new GrowthProjectionChart({
        target: '#growth-projection-wrapper',
        series: this.series,
      });
    },
  },
};
</script>
