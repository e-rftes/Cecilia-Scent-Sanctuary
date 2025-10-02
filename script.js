// Product filtering for products.html (with search and price)
document.addEventListener('DOMContentLoaded', function() {
	const brandSelect = document.getElementById('brand');
	const scentSelect = document.getElementById('scent');
	const genderSelect = document.getElementById('gender');
	const priceInput = document.getElementById('price');
	const searchInput = document.getElementById('search');
	const productCards = document.querySelectorAll('.product-card');

	function filterProducts() {
		const brand = brandSelect.value;
		const scent = scentSelect.value;
		const gender = genderSelect.value;
		const maxPrice = priceInput.value ? parseFloat(priceInput.value) : Infinity;
		const search = searchInput.value.trim().toLowerCase();
		productCards.forEach(card => {
			const matchesBrand = (brand === 'all' || card.dataset.brand === brand);
			const matchesScent = (scent === 'all' || card.dataset.scent === scent);
			const matchesGender = (gender === 'all' || card.dataset.gender === gender);
			const price = parseFloat(card.querySelector('.price').textContent.replace('$',''));
			const matchesPrice = price <= maxPrice;
			const name = card.querySelector('h3').textContent.toLowerCase();
			const matchesSearch = name.includes(search);
			if (matchesBrand && matchesScent && matchesGender && matchesPrice && matchesSearch) {
				card.style.display = '';
			} else {
				card.style.display = 'none';
			}
		});
	}
	if (brandSelect && scentSelect && genderSelect && priceInput && searchInput) {
		brandSelect.addEventListener('change', filterProducts);
		scentSelect.addEventListener('change', filterProducts);
		genderSelect.addEventListener('change', filterProducts);
		priceInput.addEventListener('input', filterProducts);
		searchInput.addEventListener('input', filterProducts);
	}
});
