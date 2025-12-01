// components/do-tracking.js
fetch('./templates/do-tracking.html')
    .then(res => res.text())
    .then(template => {
        Vue.component('do-tracking', {
            template: template,
            data() {
                return {
                    searchQuery: '',
                    searchResult: null,
                    newOrder: {
                        nim: '',
                        nama: '',
                        ekspedisi: '',
                        paket: '',
                        tanggalKirim: '',
                        perjalanan: []
                    },
                    newProgress: { keterangan: '' },
                    selectedPaket: null
                };
            },
            computed: {
                pengirimanList() { return this.$root.pengirimanList; },
                paketList() { return this.$root.paketList; },
                tracking() { return this.$root.tracking; }
            },
            watch: {
                'newOrder.paket'(newVal) {
                    if (newVal) {
                        this.selectedPaket = this.paketList.find(p => p.kode === newVal);
                        const now = new Date();
                        this.newOrder.tanggalKirim = now.toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                        });
                    } else {
                        this.selectedPaket = null;
                        this.newOrder.tanggalKirim = '';
                    }
                },
                searchQuery(newVal) {
                    // Opsional watcher kedua
                }
            },
            methods: {
                searchTracking() {
                    this.searchResult = null;
                    for (let doNum in this.tracking) {
                        const o = this.tracking[doNum];
                        if (doNum.includes(this.searchQuery) || o.nim.includes(this.searchQuery)) {
                            this.searchResult = { doNumber: doNum, ...o };
                            return;
                        }
                    }
                    alert('Data tidak ditemukan.');
                },
                clearSearch() {
                    this.searchQuery = '';
                    this.searchResult = null;
                },
                addProgress() {
                    if (!this.newProgress.keterangan.trim()) return;
                    const now = new Date();
                    this.newOrder.perjalanan.push({
                        waktu: now.toISOString().replace('T', ' ').substring(0, 19),
                        keterangan: this.newProgress.keterangan
                    });
                    this.newProgress.keterangan = '';
                },
                addOrder() {
                    if (!this.newOrder.nim || !this.newOrder.nama || !this.newOrder.ekspedisi || !this.newOrder.paket) {
                        alert('Lengkapi semua field!');
                        return;
                    }

                    const year = new Date().getFullYear();
                    const existing = Object.keys(this.tracking).filter(k => k.startsWith(`DO${year}`));
                    const nextSeq = existing.length + 1;
                    const doNumber = `DO${year}-${String(nextSeq).padStart(3, '0')}`;

                    this.$root.tracking[doNumber] = {
                        nim: this.newOrder.nim,
                        nama: this.newOrder.nama,
                        status: 'Dalam Perjalanan',
                        ekspedisi: this.newOrder.ekspedisi,
                        paket: this.newOrder.paket,
                        tanggalKirim: this.newOrder.tanggalKirim,
                        total: this.selectedPaket.harga,
                        perjalanan: [...this.newOrder.perjalanan]
                    };

                    this.newOrder = { nim: '', nama: '', ekspedisi: '', paket: '', tanggalKirim: '', perjalanan: [] };
                    this.selectedPaket = null;
                    this.$root.saveData();
                    alert(`DO ${doNumber} berhasil dibuat!`);
                }
            }
        });
    });