// components/ba-stock-table.js
fetch('./templates/stock-table.html')
    .then(res => res.text())
    .then(template => {
        Vue.component('ba-stock-table', {
            template: template,
            data() {
                return {
                    selectedUpbjj: '',
                    selectedKategori: '',
                    selectedStatus: '',
                    sortBy: 'judul',
                    newItem: {
                        kode: '',
                        judul: '',
                        kategori: '',
                        upbjj: '',
                        lokasiRak: '',
                        harga: 0,
                        qty: 0,
                        safety: 0,
                        catatanHTML: ''
                    }
                };
            },
            computed: {
                upbjjList() { return this.$root.upbjjList; },
                kategoriList() { return this.$root.kategoriList; },
                stok() { return this.$root.stok; },
                filteredAndSortedStock() {
                    let data = this.stok;
                    if (this.selectedUpbjj) {
                        data = data.filter(i => i.upbjj === this.selectedUpbjj);
                    }
                    if (this.selectedKategori) {
                        data = data.filter(i => i.kategori === this.selectedKategori);
                    }
                    if (this.selectedStatus) {
                        data = data.filter(i => this.getStockStatus(i.qty, i.safety) === this.selectedStatus);
                    }
                    data.sort((a, b) => {
                        if (this.sortBy === 'judul') return a.judul.localeCompare(b.judul);
                        if (this.sortBy === 'qty') return a.qty - b.qty;
                        if (this.sortBy === 'harga') return a.harga - b.harga;
                        return 0;
                    });
                    return data;
                }
            },
            watch: {
                selectedUpbjj(newVal) {
                    if (!newVal) this.selectedKategori = '';
                },
                selectedStatus() {
                    // Watcher kedua: opsional
                }
            },
            methods: {
                getStockStatus(qty, safety) {
                    if (qty === 0) return 'kosong';
                    if (qty < safety) return 'menipis';
                    return 'aman';
                },
                resetFilters() {
                    this.selectedUpbjj = '';
                    this.selectedKategori = '';
                    this.selectedStatus = '';
                    this.sortBy = 'judul';
                },
                addItem() {
                    const exists = this.$root.stok.some(i => i.kode === this.newItem.kode);
                    if (exists) {
                        alert('Kode sudah ada!');
                        return;
                    }
                    this.$root.stok.push({ ...this.newItem });
                    this.newItem = { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 0, catatanHTML: '' };
                    this.$root.saveData();
                },
                deleteItem(kode) {
                    if (confirm(`Hapus bahan ajar ${kode}?`)) {
                        this.$root.stok = this.$root.stok.filter(i => i.kode !== kode);
                        this.$root.saveData();
                    }
                }
            }
        });
    });