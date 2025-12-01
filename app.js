// js/app.js
new Vue({
  el: '#app',
  data: {
      activeTab: 'stok', // default tab
      upbjjList: [],
      kategoriList: [],
      pengirimanList: [],
      paketList: [],
      stok: [],
      tracking: {}
  },
  methods: {
      setActiveTab(tabName) {
          this.activeTab = tabName;
      }
  },
  async created() {
      const data = await fetchData();
      this.upbjjList = data.upbjjList;
      this.kategoriList = data.kategoriList;
      this.pengirimanList = data.pengirimanList;
      this.paketList = data.paket;
      this.stok = data.stok;
      this.tracking = data.tracking;
  },
  filters: {
      currency(val) {
          return 'Rp ' + (val || 0).toLocaleString('id-ID');
      },
      unit(val) {
          return (val || 0) + ' buah';
      }
  }
});