// components/app-modal.js
fetch('./templates/app-modal.html')
    .then(res => res.text())
    .then(template => {
        Vue.component('app-modal', {
            template: template,
            data() {
                return { isVisible: false };
            },
            methods: {
                show() { this.isVisible = true; },
                hide() { this.isVisible = false; }
            }
        });
    });