// components/status-badge.js
fetch('./templates/status-badge.html')
    .then(res => res.text())
    .then(template => {
        Vue.component('status-badge', {
            template: template,
            props: ['status', 'catatan'],
            data() {
                return { showTooltip: false };
            },
            computed: {
                statusClass() {
                    return this.status;
                }
            }
        });
    });