document.addEventListener('DOMContentLoaded', function () {
    const orderModal = document.getElementById('orderModal');
    const finalOrderButton = document.getElementById('final-order-button');
    const orderButtons = document.querySelectorAll('.order-btn');
    const liveToast = document.getElementById('liveToast');
    const toastMessage = document.getElementById('toast-message');
    
    const toastBootstrap = bootstrap.Toast.getOrCreateInstance(liveToast);

    // --- 1. QUICK VIEW / MODAL DATA POPULATION ---
    orderModal.addEventListener('show.bs.modal', event => {
        // Button that triggered the modal
        const button = event.relatedTarget;
        
        // Extract info from data-bs-* attributes
        const productName = button.getAttribute('data-product-name');
        const productPrice = button.getAttribute('data-product-price');
        const productCategory = button.getAttribute('data-product-category');
        const productImgSrc = button.getAttribute('data-product-img'); // Get local image path

        // Update the modal's content
        document.getElementById('modal-product-name').textContent = productName;
        document.getElementById('modal-product-price').textContent = `$${parseFloat(productPrice).toFixed(2)}`;
        document.getElementById('modal-product-category').textContent = productCategory;
        document.getElementById('modal-product-img').src = productImgSrc; 
        document.getElementById('modal-product-img').alt = productName;

        // Store current product data for order confirmation
        finalOrderButton.setAttribute('data-current-product', productName);
    });

    // --- 2. ORDER CONFIRMATION / TOAST TRIGGER ---
    finalOrderButton.addEventListener('click', function () {
        const productName = this.getAttribute('data-current-product');
        
        // Update toast message and show it
        toastMessage.textContent = `${productName} added to cart!`;
        toastBootstrap.show();
        
        // Optionally close the modal after confirmation
        const modalInstance = bootstrap.Modal.getInstance(orderModal);
        modalInstance.hide();
    });
});

// --- 3. DOWNLOAD CATALOG FUNCTION (NEWLY ADDED) ---
/**
 * Handles the catalog download button click, simulating a download and showing a confirmation toast.
 */
function downloadCatalog() {
    const liveToast = document.getElementById('liveToast');
    const toastMessage = document.getElementById('toast-message');
    const toastBootstrap = bootstrap.Toast.getOrCreateInstance(liveToast);

    // Simulate the download action (in a real scenario, this would trigger a file download)
    console.log("Simulating catalog download...");

    // Update toast message and show it
    toastMessage.textContent = `Catalog download initiated. Check your downloads!`;
    toastBootstrap.show();
}