/* Kiraan yuran. Kalau kadar berubah, tukar juga dalam server/Code.gs. */
(function (g) {
  function kadarDewasa(n) { return n >= 3 ? 115 : n === 2 ? 120 : 125; }
  function kadarKanak(n) { return n >= 2 ? 65 : 69; }
  function kiraYuran(dewasa, kanak) {
    return dewasa * kadarDewasa(dewasa) + kanak * kadarKanak(kanak);
  }
  function kiraDeposit(jumlah) { return Math.round(jumlah * 50) / 100; }
  var api = { kadarDewasa: kadarDewasa, kadarKanak: kadarKanak, kiraYuran: kiraYuran, kiraDeposit: kiraDeposit };
  if (typeof module !== 'undefined') module.exports = api; else g.YURAN = api;
})(this);
