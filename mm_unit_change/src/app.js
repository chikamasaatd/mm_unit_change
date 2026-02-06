import { UNIT_DATA } from './data/units.js';

class Converter {
    constructor() {
        this.currentCategory = 'mass';
        this.mmInput = document.getElementById('mmInput');
        this.metricOutput = document.getElementById('metricOutput');
        this.mmUnitSelect = document.getElementById('mmUnitSelect');
        this.metricUnitSelect = document.getElementById('metricUnitSelect');
        this.categoryButtons = document.querySelectorAll('#categorySelector button');
        this.unitInfo = document.getElementById('unitInfo');

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderUnits();
        this.updateConversion();
    }

    setupEventListeners() {
        this.categoryButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.categoryButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentCategory = btn.dataset.category;
                this.renderUnits();
                this.updateConversion();
            });
        });

        this.mmInput.addEventListener('input', () => this.updateConversion());
        this.mmUnitSelect.addEventListener('change', () => this.updateConversion());
        this.metricUnitSelect.addEventListener('change', () => this.updateConversion());
    }

    renderUnits() {
        const data = UNIT_DATA[this.currentCategory];

        // Render MM Units
        this.mmUnitSelect.innerHTML = data.units.map(u =>
            `<option value="${u.id}">${u.name}</option>`
        ).join('');

        // Render Metric Units
        this.metricUnitSelect.innerHTML = data.metric.map(u =>
            `<option value="${u.id}">${u.name}</option>`
        ).join('');

        // Update Info
        this.updateInfo();
    }

    updateConversion() {
        const value = parseFloat(this.mmInput.value) || 0;
        const data = UNIT_DATA[this.currentCategory];

        const mmUnit = data.units.find(u => u.id === this.mmUnitSelect.value);
        const metricUnit = data.metric.find(u => u.id === this.metricUnitSelect.value);

        if (!mmUnit || !metricUnit) return;

        // Convert MM to base metric (e.g., g, cm, L)
        const baseValue = value * mmUnit.factor;

        // Convert base metric to selected metric unit
        const result = baseValue / metricUnit.factor;

        this.metricOutput.value = result.toLocaleString('en-US', {
            maximumFractionDigits: 4,
            useGrouping: false
        });
    }

    updateInfo() {
        const data = UNIT_DATA[this.currentCategory];
        this.unitInfo.innerHTML = data.units.map(u =>
            `<div>1 ${u.name} ≈ ${u.factor} ${u.target}</div>`
        ).join('');
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new Converter();
});
