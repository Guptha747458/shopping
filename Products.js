class Products {
  constructor(id, name, price, imageUrl) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.imageUrl = imageUrl;
  }

  getInfo() {
    return `${this.name} - $${this.price}`;
  }
}

// Example usage (class name was previously mismatched as 'Product'):
const sampleProduct = new Products(1, "Sample Product", 19.99, "https://via.placeholder.com/150");
console.log(sampleProduct.getInfo());