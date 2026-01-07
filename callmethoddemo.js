//call method
const productInfo = {
  productDetails: function (rating, price) {
    return this.pid + " " + this.pname + " " + price;
  },
};
const product = {
  pid: 34452,
  pname: "Real me",
};
console.log(productInfo.productDetails.call(product, 4, 40000));
