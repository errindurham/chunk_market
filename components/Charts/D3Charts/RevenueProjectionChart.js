import * as d3 from 'd3';

// const dollarFormat = d3.format('$,.4r');

export default class RevenueProjectionChart {
  constructor(config) {
    this.target = config.target;
    this.now = d3.timeDay.floor(new Date());
    this.series = config.series;

    // set sizing
    const domWidth = Math.floor(parseInt(d3.select(this.target).style('width'), 10));
    this.size = {
      width: config.width ? config.width : domWidth,
      height: config.height ? config.height : 300,
    };
    this.axisFontSize = 12;
    this.margin = { top: 20, bottom: 40, left: 10, right: 110 };
    this.chartSize = {
      width: this.size.width - this.margin.left - this.margin.right,
      height: this.size.height - this.margin.top - this.margin.bottom,
    };
    this.pointRadius = Math.min(8, Math.max(3, (this.size.width * this.size.height) / 5e4));

    // for axes
    this.xTicks = this.chartSize.width / 80;
    this.yTicks = this.chartSize.height / 50;

    this.setScales();
    this.draw();
  }

  setScales() {
    this.projectionLength = d3.max(this.series, (s) => s.values.length);
    this.dates = d3.range(this.projectionLength).map((i) => d3.timeMonth.offset(this.now, i));
    this.allPoints = this.series
      .reduce((allPoints, s) => {
        const seriesPoints = s.values.map((p, i) => {
          return {
            i,
            series: s,
            value: p,
            date: this.dates[i],
          };
        });
        return allPoints.concat(seriesPoints);
      }, [])
      .reverse();
    this.xScale = d3
      .scaleUtc()
      .domain(d3.extent(this.dates))
      .range([0, this.chartSize.width]);

    const valueMin = d3.min(this.series.map((s) => d3.min(s.values)));
    const valueMax = d3.max(this.series.map((s) => d3.max(s.values)));
    this.yScale = d3
      .scaleLinear()
      .domain([valueMin * 1, valueMax + (valueMax - valueMin) * 0.2])
      .range([this.chartSize.height, 0]);
  }

  draw() {
    const css = `
    text { fill: #6d6156dd; font-family: Inter, sans-serif; font-weight: 600; font-size: 12px; }
    .tick line { stroke: none }
    .point { fill-opacity: 1; transition: fill-opacity 0.3s }
    .hovered .point { fill-opacity: 0.2 }
    .hovered .point.hovered { fill-opacity: 1 }
    .connecting-line { stroke: rgb(239 227 199)}
    .grid line { stroke: #6d615622 }
    `;
    if (!this.svg) {
      d3.select(this.target).html('');
      this.svg = d3
        .select(this.target)
        .append('svg')
        .classed('revenue-projection-chart', true)
        .attr('height', this.size.height)
        .attr('width', this.size.width);
      this.svg.append('style').text(css);
      this.gridSelection = this.svg.append('g').attr('class', 'grid');
      this.gridSelection.append('g').attr('class', 'x-grid');
      this.gridSelection.append('g').attr('class', 'y-grid');
      this.xAxisSelection = this.svg.append('g').attr('class', 'x-axis');
      this.yAxisSelection = this.svg.append('g').attr('class', 'y-axis');
      this.connectingLineSelection = this.svg.append('g').attr('class', 'connecting-line');
      this.lineMarkSelection = this.svg.append('g').attr('class', 'line-mark');
      this.pointMarkSelection = this.svg.append('g').attr('class', 'point-mark');
      this.tooltip = d3
        .select('body')
        .append('div')
        .style('visibility', 'hidden')
        .style('font-size', '0.9em')
        .style('position', 'absolute')
        .style('pointer-events', 'none')
        .style('z-index', 999);
    }
    this.drawXAxis();
    this.drawYAxis();
    this.drawGrid();
    this.drawPointMarks();
    this.drawConnectingLines();
    this.drawLineMarks();
  }

  drawPointMarks() {
    // const self = this;
    const x = (d, i) => this.xScale(d.date);
    const y = (d) => this.yScale(d.value);

    this.pointMarkSelection
      .attr('transform', `translate(${this.margin.left}, ${this.margin.top})`)
      .selectAll('g.point')
      .data(this.allPoints, (d) => `${d.series.label} - ${d.i}`)
      .join((enter) =>
        enter
          .append('g')
          .attr('class', 'point')
          .attr('transform', (d) => `translate(${x(d)}, ${this.yScale.range()[0]})`)
          .call((g) =>
            g
              .append('circle')
              .attr('r', this.pointRadius)
              .attr('fill', (d) => (d.series.label === 'ChurnKey' ? d.series.color : '#f8efe6'))
              .attr('stroke', (d) => d.series.color)
              .attr('stroke-width', 2)
          )
      )
      .transition()
      .duration(500)
      .attr('transform', (d) => `translate(${x(d)}, ${y(d)})`);
  }

  drawConnectingLines() {
    const connectingLineData = this.dates.map((d, i) => {
      const originalPoint = this.series[0].values[i];
      const churnKeyPoint = this.series[1].values[i];
      return {
        date: d,
        churnKey: churnKeyPoint,
        original: originalPoint,
      };
    });
    // const self = this;
    const x = (d, i) => this.xScale(d.date);
    const y1 = (d) => this.yScale(d.original) - this.pointRadius;
    const y2 = (d) => this.yScale(d.churnKey) + this.pointRadius;

    this.connectingLineSelection
      .attr('transform', `translate(${this.margin.left}, ${this.margin.top})`)
      .selectAll('line.connecting-line')
      .data(connectingLineData, (d) => d.date)
      .join((enter) =>
        enter
          .append('line')
          .attr('class', 'connecting-line')
          .style('stroke', this.series[1].color)
          .style('stroke-width', 3.5)
          .attr('x1', x)
          .attr('x2', x)
          .attr('y1', this.chartSize.height)
          .attr('y2', this.chartSize.height)
      )
      .transition()
      .duration(500)
      .attr('x1', x)
      .attr('x2', x)
      .attr('y1', y1)
      .attr('y2', y2);
  }

  drawLineMarks() {
    // const line = d3
    //   .line()
    //   .curve(d3.curveBasis)
    //   .defined((d) => !isNaN(d))
    //   .x((d, i) => this.xScale(this.dates[i]))
    //   .y((d) => this.yScale(d));

    const baseArea = d3
      .area()
      .curve(d3.curveBasis)
      .x((d, i) => this.xScale(this.dates[i]))
      .y0((d) => this.chartSize.height)
      .y1((d) => this.yScale(d));

    const growthArea = d3
      .area()
      .curve(d3.curveBasis)
      .x((d, i) => this.xScale(this.dates[i]))
      .y0((d, i) => this.yScale(this.series[0].values[i]))
      .y1((d) => this.yScale(d));

    this.lineMarkSelection
      .attr('transform', `translate(${this.margin.left}, ${this.margin.top})`)
      .selectAll('path.series-line')
      .data([this.series[1], this.series[0]], (d) => d.label)
      .join((enter) =>
        enter
          .append('path')
          .attr('class', 'series-line')
          // .attr('fill', 'none')
          .attr('fill', (d) => d.color)
          .style('fill-opacity', 0.7)
          .attr('stroke', (d) => d.color)
          .attr('stroke-width', 2.5)
          .attr('stroke-linejoin', 'round')
          .attr('stroke-linecap', 'round')
      )
      .transition()
      .duration(500)
      .attr('d', (d) => (d.label === 'ChurnKey' ? growthArea(d.values) : baseArea(d.values)));
  }

  drawGrid() {
    this.gridSelection.attr('transform', `translate(${this.margin.left}, ${this.margin.top})`);
    // this.gridSelection
    //   .select('.x-grid')
    //   .selectAll('line')
    //   .data(this.xScale.ticks(this.xTicks))
    //   .join('line')
    //   .style('stroke', 'rgba(0,0,0,0.05')
    //   .transition()
    //   .duration(500)
    //   .attr('x1', this.xScale)
    //   .attr('x2', this.xScale)
    //   .attr('y1', 0)
    //   .attr('y2', this.chartSize.height);
    this.gridSelection
      .select('.y-grid')
      .selectAll('line')
      .data(this.yScale.ticks(this.yTicks))
      .join('line')
      .transition()
      .duration(500)
      .attr('x1', 0)
      .attr('x2', this.chartSize.width)
      .attr('y1', this.yScale)
      .attr('y2', this.yScale);
  }

  drawXAxis() {
    const xAxis = d3
      .axisBottom(this.xScale)
      .ticks(this.chartSize.width / 80)
      .tickFormat(d3.timeFormat(`%b '%y`));
    // .tickFormat((d) => (this.xFeature.axisFormatter ? this.xFeature.axisFormatter(d) : d.toString()));
    this.xAxisSelection
      .attr('transform', `translate(${this.margin.left}, ${this.chartSize.height + this.margin.top})`)
      .call(xAxis);
    this.xAxisSelection.select('.domain').remove();
  }

  drawYAxis() {
    const yAxis = d3
      .axisRight(this.yScale)
      .ticks(this.yTicks)
      .tickFormat(d3.format('$.2s'));
    this.yAxisSelection
      .attr('transform', `translate(${this.chartSize.width + this.margin.left + 20},${this.margin.top})`)
      .transition()
      .duration(500)
      .call(yAxis);
    this.yAxisSelection.select('.domain').remove();
    this.yAxisSelection.select('g.axis-title').remove();
    this.yAxisSelection
      .append('g')
      .attr('class', 'axis-title')
      .attr('transform', `translate(${-20}, ${0})`)
      .append('text')
      .attr('transform', 'rotate(90)')
      .attr('text-anchor', 'middle')
      .attr('x', this.chartSize.height / 2)
      .attr('y', -this.margin.right - this.axisFontSize + 24)
      .text('Monthly Recurring Revenue');
  }

  updateData(newSeries) {
    this.series = newSeries;
    this.setScales();
    this.draw();
  }
}
