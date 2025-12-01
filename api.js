// services/api.js
async function fetchData() {
    const response = await fetch('./data/dataBahanAjar.json');
    return await response.json();
}