// components/order-form.js
fetch('./templates/order-form.html')
    .then(res => res.text())
    .then(template => {
        Vue.component('order-form', {
            template: template
        });
    });