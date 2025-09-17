
   

  
  
 
  const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchBtn');
const productList = Array.from(document.querySelectorAll('.product'));
const noResultMessage = document.getElementById('searchInput');

console.log(productList)

function searchProduct(){
  const searchValue = searchInput.value.toLowerCase().trim()

  const filteredProduct = productList.filter(product => {
    const productName = product.getAttribute('data-name').toLowerCase().trim();
    return productName.includes(searchValue);
  })

  productList.map(product => product.style.display = 'none');
  filteredProduct.map(product => product.style.display = 'block');
}

searchInput.addEventListener('change', searchProduct)